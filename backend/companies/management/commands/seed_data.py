from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from companies.models import Company
from clients.models import Client
from service_orders.models import ServiceOrder
from expenses.models import Expense
from django.utils import timezone
import datetime

User = get_user_model()

class Command(BaseCommand):
    help = 'Seeds the database with test data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')

        # 1. Create Companies
        comp1, _ = Company.objects.get_or_create(name='ElectroFlow Solutions', email='info@electroflow.com')
        comp2, _ = Company.objects.get_or_create(name='AquaTech Mantenimiento', email='servicios@aquatech.com')

        # 2. Create Users (Admin and Technicians)
        # Company 1
        admin1, created = User.objects.get_or_create(
            username='admin1', 
            company=comp1,
            defaults={'email': 'admin1@electroflow.com', 'role': 'ADMIN', 'first_name': 'Carlos', 'last_name': 'Gomez'}
        )
        if created: admin1.set_password('admin123'); admin1.save()

        tech1, created = User.objects.get_or_create(
            username='tech1', 
            company=comp1,
            defaults={'email': 'tech1@electroflow.com', 'role': 'TECHNICIAN', 'first_name': 'Juan', 'last_name': 'Perez'}
        )
        if created: tech1.set_password('tech123'); tech1.save()

        # Company 2
        admin2, created = User.objects.get_or_create(
            username='admin2', 
            company=comp2,
            defaults={'email': 'admin2@aquatech.com', 'role': 'ADMIN', 'first_name': 'Ana', 'last_name': 'Lopez'}
        )
        if created: admin2.set_password('admin123'); admin2.save()

        # 3. Create Clients
        client1, _ = Client.objects.get_or_create(company=comp1, name='Edificio Sky Tower', address='Av. Siempre Viva 123')
        client2, _ = Client.objects.get_or_create(company=comp1, name='Residencia Los Álamos', address='Calle Falsa 456')
        client3, _ = Client.objects.get_or_create(company=comp2, name='Hotel Central', address='Centro 789')

        # 4. Create Service Orders
        so1 = ServiceOrder.objects.create(
            company=comp1,
            client=client1,
            technician=tech1,
            service_type='Mantenimiento Eléctrico',
            description='Revisión de tableros principales',
            scheduled_date=timezone.now() + datetime.timedelta(days=1),
            status='PENDING',
            estimated_cost=150.00
        )

        so2 = ServiceOrder.objects.create(
            company=comp1,
            client=client2,
            technician=tech1,
            service_type='Reparación AA',
            description='Fuga de gas en unidad exterior',
            scheduled_date=timezone.now(),
            status='IN_PROGRESS',
            estimated_cost=200.00
        )

        # 5. Create Expenses
        Expense.objects.create(
            company=comp1,
            service_order=so2,
            expense_type='FUEL',
            amount=25.50,
            date=datetime.date.today(),
            observations='Traslado a domicilio cliente'
        )

        self.stdout.write(self.style.SUCCESS('Successfully seeded database!'))

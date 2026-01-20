from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.utils import timezone
from companies.models import Company
from clients.models import Client
from service_orders.models import ServiceOrder
from expenses.models import Expense
from invoices.models import Invoice
from datetime import timedelta
from decimal import Decimal

User = get_user_model()


class Command(BaseCommand):
    help = 'Crea datos de prueba para ServiFlow'

    def handle(self, *args, **options):
        self.stdout.write('🚀 Iniciando seed de datos...')
        
        # Crear Empresa
        company, created = Company.objects.get_or_create(
            name='TecniServicios S.A.',
            defaults={
                'tax_id': '30-12345678-9',
                'address': 'Av. Corrientes 1234, CABA',
                'phone': '+54 11 4567-8901',
                'email': 'contacto@tecniservicios.com'
            }
        )
        self.stdout.write(f'✅ Empresa: {company.name}')

        # Crear Usuario Admin
        admin_user, created = User.objects.get_or_create(
            username='admin',
            defaults={
                'email': 'admin@tecniservicios.com',
                'first_name': 'Carlos',
                'last_name': 'González',
                'role': 'ADMIN',
                'company': company,
                'phone': '+54 11 1234-5678'
            }
        )
        if created:
            admin_user.set_password('admin123')
            admin_user.save()
        self.stdout.write(f'✅ Admin: {admin_user.username}')

        # Crear Técnicos
        technicians_data = [
            {'username': 'tecnico1', 'first_name': 'Juan', 'last_name': 'Pérez', 'email': 'juan@tecniservicios.com'},
            {'username': 'tecnico2', 'first_name': 'María', 'last_name': 'López', 'email': 'maria@tecniservicios.com'},
            {'username': 'tecnico3', 'first_name': 'Pedro', 'last_name': 'Ramírez', 'email': 'pedro@tecniservicios.com'},
        ]
        
        technicians = []
        for tech_data in technicians_data:
            tech, created = User.objects.get_or_create(
                username=tech_data['username'],
                defaults={
                    'email': tech_data['email'],
                    'first_name': tech_data['first_name'],
                    'last_name': tech_data['last_name'],
                    'role': 'TECHNICIAN',
                    'company': company,
                    'phone': '+54 11 9999-0000'
                }
            )
            if created:
                tech.set_password('tech123')
                tech.save()
            technicians.append(tech)
            self.stdout.write(f'✅ Técnico: {tech.get_full_name()}')

        # Crear Clientes
        clients_data = [
            {'name': 'Edificio Torres del Sol', 'phone': '+54 11 5555-1111', 'email': 'admin@torressol.com', 'address': 'Av. Libertador 5000, CABA'},
            {'name': 'Supermercado La Esquina', 'phone': '+54 11 5555-2222', 'email': 'contacto@laesquina.com', 'address': 'Calle Florida 100, CABA'},
            {'name': 'Restaurant Don Carlos', 'phone': '+54 11 5555-3333', 'email': 'reservas@doncarlos.com', 'address': 'Av. Santa Fe 2500, CABA'},
            {'name': 'Consultorio Dr. Martínez', 'phone': '+54 11 5555-4444', 'email': 'turnos@drmartinez.com', 'address': 'Av. Callao 800, CABA'},
            {'name': 'Oficinas Corporativas ABC', 'phone': '+54 11 5555-5555', 'email': 'mantenimiento@abc-corp.com', 'address': 'Av. 9 de Julio 1500, CABA'},
        ]
        
        clients = []
        for client_data in clients_data:
            client, _ = Client.objects.get_or_create(
                company=company,
                name=client_data['name'],
                defaults={
                    'phone': client_data['phone'],
                    'email': client_data['email'],
                    'address': client_data['address'],
                    'notes': 'Cliente regular'
                }
            )
            clients.append(client)
            self.stdout.write(f'✅ Cliente: {client.name}')

        # Crear Órdenes de Servicio
        service_types = ['Electricidad', 'Plomería', 'Aire Acondicionado', 'Redes', 'Mantenimiento General']
        statuses = ['PENDING', 'IN_PROGRESS', 'FINISHED', 'INVOICED']
        
        orders = []
        for i, client in enumerate(clients):
            for j in range(2):  # 2 órdenes por cliente
                order, _ = ServiceOrder.objects.get_or_create(
                    company=company,
                    client=client,
                    service_type=service_types[(i + j) % len(service_types)],
                    defaults={
                        'technician': technicians[i % len(technicians)],
                        'description': f'Servicio de {service_types[(i + j) % len(service_types)].lower()} programado',
                        'scheduled_date': timezone.now() + timedelta(days=i - 2),
                        'status': statuses[(i + j) % len(statuses)],
                        'estimated_cost': Decimal('5000.00') + (i * 1000),
                        'final_cost': Decimal('5500.00') + (i * 1000) if j == 0 else Decimal('0'),
                        'notes': 'Orden de prueba generada por seed'
                    }
                )
                orders.append(order)
        self.stdout.write(f'✅ Órdenes de servicio creadas: {len(orders)}')

        # Crear Gastos
        expense_types = ['FUEL', 'SPARE_PARTS', 'TRAVEL', 'OTHER']
        for i, order in enumerate(orders[:5]):
            Expense.objects.get_or_create(
                company=company,
                service_order=order,
                expense_type=expense_types[i % len(expense_types)],
                defaults={
                    'amount': Decimal('500.00') + (i * 100),
                    'date': datetime.now().date() - timedelta(days=i),
                    'observations': f'Gasto asociado a orden #{order.id}'
                }
            )
        self.stdout.write('✅ Gastos creados')

        # Crear Facturas para órdenes finalizadas/facturadas
        invoiced_orders = ServiceOrder.objects.filter(status__in=['FINISHED', 'INVOICED'])
        for order in invoiced_orders:
            Invoice.objects.get_or_create(
                company=company,
                service_order=order,
                defaults={
                    'total': order.final_cost if order.final_cost > 0 else order.estimated_cost,
                    'status': 'PAID' if order.status == 'INVOICED' else 'PENDING'
                }
            )
        self.stdout.write('✅ Facturas creadas')

        self.stdout.write(self.style.SUCCESS('\n🎉 ¡Seed completado exitosamente!'))
        self.stdout.write(self.style.SUCCESS('📌 Credenciales de prueba:'))
        self.stdout.write('   Admin: admin / admin123')
        self.stdout.write('   Técnico: tecnico1 / tech123')

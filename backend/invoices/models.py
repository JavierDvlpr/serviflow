from django.db import models
from companies.models import Company
from service_orders.models import ServiceOrder

class Invoice(models.Model):
    STATUS_CHOICES = (
        ('PENDING', 'Pendiente'),
        ('PAID', 'Pagado'),
        ('CANCELLED', 'Cancelado'),
    )

    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name='invoices')
    service_order = models.OneToOneField(
        ServiceOrder, 
        on_delete=models.CASCADE, 
        related_name='invoice'
    )
    
    total = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    issue_date = models.DateField(auto_now_add=True)
    
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Factura #{self.id} - {self.service_order.client.name}"

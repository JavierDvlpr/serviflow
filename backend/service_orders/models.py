from django.db import models
from django.conf import settings
from companies.models import Company
from clients.models import Client

class ServiceOrder(models.Model):
    STATUS_CHOICES = (
        ('PENDING', 'Pendiente'),
        ('IN_PROGRESS', 'En Proceso'),
        ('FINISHED', 'Finalizado'),
        ('INVOICED', 'Facturado'),
        ('CANCELLED', 'Cancelado'),
    )

    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name='service_orders')
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='service_orders')
    technician = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True, 
        related_name='assigned_orders'
    )
    
    service_type = models.CharField(max_length=100)
    description = models.TextField()
    scheduled_date = models.DateTimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    
    estimated_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    final_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    
    notes = models.TextField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"OS #{self.id} - {self.client.name}"

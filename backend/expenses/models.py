from django.db import models
from companies.models import Company
from service_orders.models import ServiceOrder

class Expense(models.Model):
    TYPE_CHOICES = (
        ('FUEL', 'Combustible'),
        ('SPARE_PARTS', 'Repuestos'),
        ('TRAVEL', 'Viáticos'),
        ('OTHER', 'Otros'),
    )

    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name='expenses')
    service_order = models.ForeignKey(
        ServiceOrder, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True, 
        related_name='expenses'
    )
    
    expense_type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    date = models.DateField()
    observations = models.TextField(blank=True, null=True)
    
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.expense_type} - {self.amount} ({self.company.name})"

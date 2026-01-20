from django.contrib import admin
from .models import ServiceOrder

@admin.register(ServiceOrder)
class ServiceOrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'client', 'technician', 'service_type', 'status', 'scheduled_date', 'estimated_cost')
    list_filter = ('status', 'company', 'service_type')
    search_fields = ('client__name', 'description')
    date_hierarchy = 'scheduled_date'

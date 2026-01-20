from django.contrib import admin
from .models import Invoice

@admin.register(Invoice)
class InvoiceAdmin(admin.ModelAdmin):
    list_display = ('id', 'service_order', 'total', 'status', 'issue_date')
    list_filter = ('status', 'company')
    date_hierarchy = 'issue_date'

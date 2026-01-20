from django.contrib import admin
from .models import Expense

@admin.register(Expense)
class ExpenseAdmin(admin.ModelAdmin):
    list_display = ('id', 'expense_type', 'amount', 'date', 'company', 'service_order')
    list_filter = ('expense_type', 'company')
    date_hierarchy = 'date'

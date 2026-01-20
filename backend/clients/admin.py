from django.contrib import admin
from .models import Client

@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = ('name', 'company', 'phone', 'email', 'is_active', 'created_at')
    list_filter = ('company', 'is_active')
    search_fields = ('name', 'email', 'phone')

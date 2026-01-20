from rest_framework import serializers
from .models import ServiceOrder
from clients.serializers import ClientSerializer
from users.serializers import UserSerializer

class ServiceOrderSerializer(serializers.ModelSerializer):
    client_detail = ClientSerializer(source='client', read_only=True)
    technician_detail = UserSerializer(source='technician', read_only=True)

    class Meta:
        model = ServiceOrder
        fields = '__all__'
        read_only_fields = ('company',)

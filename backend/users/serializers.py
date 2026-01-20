from rest_framework import serializers
from .models import User
from companies.serializers import CompanySerializer

class UserSerializer(serializers.ModelSerializer):
    company_detail = CompanySerializer(source='company', read_only=True)

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'role', 'company', 'company_detail', 'phone')
        extra_kwargs = {'password': {'write_only': True}}

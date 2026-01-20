from core.utils import CompanyFilteredViewSet
from .models import Client
from .serializers import ClientSerializer

class ClientViewSet(CompanyFilteredViewSet):
    queryset = Client.objects.all()
    serializer_class = ClientSerializer

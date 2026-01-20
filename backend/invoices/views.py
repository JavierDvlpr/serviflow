from core.utils import CompanyFilteredViewSet
from .models import Invoice
from .serializers import InvoiceSerializer

class InvoiceViewSet(CompanyFilteredViewSet):
    queryset = Invoice.objects.all()
    serializer_class = InvoiceSerializer

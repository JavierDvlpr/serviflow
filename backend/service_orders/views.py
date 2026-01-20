from core.utils import CompanyFilteredViewSet
from .models import ServiceOrder
from .serializers import ServiceOrderSerializer

class ServiceOrderViewSet(CompanyFilteredViewSet):
    queryset = ServiceOrder.objects.all()
    serializer_class = ServiceOrderSerializer
    
    def get_queryset(self):
        queryset = super().get_queryset()
        user = self.request.user
        
        # Si es técnico, solo ve las asignadas a él
        if not user.is_anonymous and user.role == 'TECHNICIAN':
            return queryset.filter(technician=user)
        
        return queryset

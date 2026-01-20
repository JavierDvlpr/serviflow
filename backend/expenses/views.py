from core.utils import CompanyFilteredViewSet
from .models import Expense
from .serializers import ExpenseSerializer

class ExpenseViewSet(CompanyFilteredViewSet):
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer

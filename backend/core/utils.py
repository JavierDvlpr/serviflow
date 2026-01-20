from rest_framework import viewsets

class CompanyFilteredViewSet(viewsets.ModelViewSet):
    """
    Base ViewSet que filtra automáticamente los resultados por la empresa del usuario autenticado
    y asigna la empresa automáticamente al crear un objeto.
    """
    def get_queryset(self):
        user = self.request.user
        if user.is_anonymous:
            return self.queryset.none()
        if user.is_superuser:
            return self.queryset.all()
        return self.queryset.filter(company=user.company)

    def perform_create(self, serializer):
        serializer.save(company=self.request.user.company)

from django.shortcuts import render
from rest_framework import viewsets,permissions,filters,status
from accounts.models import CustomUser
from accounts.serializers import UserProfileSerializer



class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_superuser
    

class AdminUserViewSet(viewsets.ModelViewSet):
    queryset =CustomUser.objects.filter(is_superuser=False)
    serializer_class =UserProfileSerializer
    permission_classes=[IsAdminUser]
    filter_backends = [filters.SearchFilter]
    search_fields =['username','email','phone_number']

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        if instance.is_superuser:
            return Response(
                {"error": "Cannot delete another admin user"},
                status=status.HTTP_400_BAD_REQUEST
            )
        self.perform_destroy(instance)
        return Response(status=status.HTTP_204_NO_CONTENT)

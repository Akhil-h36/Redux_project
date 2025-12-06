from rest_framework import serializers
from accounts.models import CustomUser

class AdminSerializer(serializers.ModelSerializer):
    class Meta:
        model =CustomUser
        fields = ['id', 'email', 'username', 'phone_number', 'is_active', 'is_superuser']
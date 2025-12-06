from rest_framework import serializers
from django.contrib.auth import get_user_model
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import authenticate
User=get_user_model()


class UserRegisterSerializer(serializers.ModelSerializer):
    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'password2', 'phone_number', 'profile_picture']
        extra_kwargs = {
            'password': {'write_only': True},
        }

    def validate(self, data):
      
        if data['password'] != data['password2']:
            raise serializers.ValidationError({"password2": "Passwords must match"})

       
        if User.objects.filter(email=data['email']).exists():
            raise serializers.ValidationError({"email": "Email already exists"})

      
        if len(data['password']) < 8:
            raise serializers.ValidationError({"password": "Password must be at least 8 characters long"})

        return data

    def create(self, validated_data):
       
        validated_data.pop('password2')

       
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            phone_number=validated_data.get('phone_number', ''),
            profile_picture=validated_data.get('profile_picture', None),
        )
        return user


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field ='email'
     
    def validate(self, attrs):
        data=super().validate(attrs)
        user=self.user
        data['user']={
            'id': user.id,
            'email': user.email,
            'username': user.username,
            'phone_number': user.phone_number,
            'is_admin': user.is_superuser,
        }
        return data
    

class UserProfileSerializer(serializers.ModelSerializer):

    email = serializers.EmailField(read_only=True)
    class Meta:
        model = User
        fields = ['id', 'email', 'username', 'phone_number', 'profile_picture']



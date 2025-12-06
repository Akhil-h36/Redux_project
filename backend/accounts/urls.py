from django.urls import path
from .views import(
    AdminTokenObtainPairView,
    CustomTokenObtainPairView,
    RegisterView,
    ProfileView,
    ProfilePictureView,
    HelloWorldView,
    
)

urlpatterns=[
    path('login/',CustomTokenObtainPairView.as_view(),name='token_obtain_pair'),
    path('admin/login/', AdminTokenObtainPairView.as_view(), name='admin-login'), 
    path('register/', RegisterView.as_view(), name='register'),
    path('profile/', ProfileView.as_view(), name='profile'),
    path('profile/upload/', ProfilePictureView.as_view(), name='profile_upload'),
    path('hello/', HelloWorldView.as_view(), name='hello'),
]
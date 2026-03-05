from django.urls import path
from . import views
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('register/', views.RegisterView.as_view(), name='register'),
    path('auth/google/', views.GoogleAuthView.as_view(), name='auth-google'),
    path('auth/logout/', views.LogoutView.as_view(), name='auth-logout'),
    path('auth/me/', views.CurrentUserView.as_view(), name='auth-me'),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('properties/', views.PropertyList.as_view(), name='property-list'),
    path('properties/<int:pk>/', views.PropertyDetail.as_view(), name='property-detail'),
]

from django.urls import path
from . import views

urlpatterns = [
    path('signup/', views.faculty_signup, name='faculty-signup'),
    path('verify-otp/', views.verify_otp, name='verify-otp'),
    path('create-password/', views.create_password, name='create-password'),
    path('login/', views.faculty_login, name='faculty-login'),
    path('profile/', views.faculty_profile, name='faculty-profile'),
    path('update/', views.update_faculty, name='update-faculty'),
    path('logout/', views.faculty_logout, name='faculty-logout'),
]
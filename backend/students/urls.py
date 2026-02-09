from django.urls import path
from . import views

urlpatterns = [
    path('add/', views.add_student, name='add-student'),
    path('list/', views.list_students, name='list-students'),
    path('<str:student_id>/', views.get_student, name='get-student'),
    path('<str:student_id>/update/', views.update_student, name='update-student'),
    path('<str:student_id>/delete/', views.delete_student, name='delete-student'),
    path('meta/sections/', views.get_sections, name='get-sections'),
    path('meta/branches/', views.get_branches, name='get-branches'),
]

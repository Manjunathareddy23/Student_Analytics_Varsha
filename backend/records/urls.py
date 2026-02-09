from django.urls import path
from . import views

urlpatterns = [
    # Lab Records
    path('lab/add/', views.add_lab_record, name='add-lab-record'),
    path('lab/<str:student_id>/', views.get_lab_records, name='get-lab-records'),
    
    # Attendance Records
    path('attendance/add/', views.add_attendance_record, name='add-attendance-record'),
    path('attendance/<str:student_id>/', views.get_attendance_records, name='get-attendance-records'),
    
    # Mid Exams
    path('mid/add/', views.add_mid_exam, name='add-mid-exam'),
    path('mid/<str:student_id>/', views.get_mid_exams, name='get-mid-exams'),
    
    # Assignments
    path('assignment/add/', views.add_assignment, name='add-assignment'),
    path('assignment/<str:student_id>/', views.get_assignments, name='get-assignments'),
    
    # Semester
    path('semester/add/', views.add_semester_record, name='add-semester-record'),
    path('semester/<str:student_id>/', views.get_semester_records, name='get-semester-records'),
]
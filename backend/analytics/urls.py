from django.urls import path
from . import views

urlpatterns = [
    path('dashboard/sections/', views.section_performance_dashboard, name='section-performance-dashboard'),
    path('dashboard/filtered/', views.filtered_dashboard, name='filtered-dashboard'),
    path('toppers/', views.toppers_list, name='toppers-list'),
    path('student/<str:student_id>/analysis/', views.student_complete_analysis, name='student-complete-analysis'),
    path('risk-assessment/', views.risk_assessment_filtered, name='risk-assessment-filtered'),
]
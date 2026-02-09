from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Avg, Count, Q
from students.models import Student
from records.models import LabRecord, AttendanceRecord, MidExam, Assignment, SemesterRecord
from .risk_assessment import get_risk_assessment, analyze_student_performance, calculate_performance_level


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def section_performance_dashboard(request):
    """
    Get performance dashboard data for all sections
    Returns low, medium, high level students for each section
    """
    sections = Student.objects.filter(faculty=request.user).values_list('section', flat=True).distinct()
    
    dashboard_data = []
    
    for section in sections:
        students = Student.objects.filter(faculty=request.user, section=section)
        
        performance_data = {
            'section': section,
            'total_students': students.count(),
            'low_performers': 0,
            'medium_performers': 0,
            'high_performers': 0,
            'students': []
        }
        
        for student in students:
            # Get all records for the student
            mid_exams = MidExam.objects.filter(student=student)
            
            if mid_exams.exists():
                avg_marks = mid_exams.aggregate(Avg('marks'))['marks__avg']
                avg_percentage = (avg_marks / 20) * 100 if avg_marks else 0
                
                level = calculate_performance_level(avg_percentage)
                
                if level == 'high':
                    performance_data['high_performers'] += 1
                elif level == 'medium':
                    performance_data['medium_performers'] += 1
                else:
                    performance_data['low_performers'] += 1
                
                performance_data['students'].append({
                    'student_id': student.student_id,
                    'name': student.name,
                    'performance_level': level,
                    'avg_percentage': round(avg_percentage, 2)
                })
        
        dashboard_data.append(performance_data)
    
    return Response(dashboard_data, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def filtered_dashboard(request):
    """
    Get dashboard data based on filters
    Filters: section, metric (attendance/labs/mid/semester/assignments)
    """
    section = request.query_params.get('section')
    metric = request.query_params.get('metric')  # attendance, labs, mid, semester, assignments
    
    if not section or not metric:
        return Response({
            'error': 'Please provide both section and metric parameters'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    students = Student.objects.filter(faculty=request.user, section=section)
    
    result_data = []
    
    if metric == 'attendance':
        for student in students:
            records = AttendanceRecord.objects.filter(student=student)
            if records.exists():
                avg_attendance = records.aggregate(Avg('percentage'))['percentage__avg']
                result_data.append({
                    'student_id': student.student_id,
                    'name': student.name,
                    'avg_attendance': round(avg_attendance, 2),
                    'performance_level': calculate_performance_level(avg_attendance)
                })
    
    elif metric == 'labs':
        for student in students:
            records = LabRecord.objects.filter(student=student)
            if records.exists():
                total_marks = sum([float(r.marks / r.max_marks * 100) for r in records])
                avg_lab = total_marks / records.count()
                result_data.append({
                    'student_id': student.student_id,
                    'name': student.name,
                    'avg_lab': round(avg_lab, 2),
                    'performance_level': calculate_performance_level(avg_lab)
                })
    
    elif metric == 'mid':
        for student in students:
            records = MidExam.objects.filter(student=student)
            if records.exists():
                total_marks = sum([float(r.marks / r.max_marks * 100) for r in records])
                avg_mid = total_marks / records.count()
                result_data.append({
                    'student_id': student.student_id,
                    'name': student.name,
                    'avg_mid': round(avg_mid, 2),
                    'performance_level': calculate_performance_level(avg_mid)
                })
    
    elif metric == 'semester':
        for student in students:
            records = SemesterRecord.objects.filter(student=student)
            if records.exists():
                avg_cgpa = records.aggregate(Avg('cgpa'))['cgpa__avg']
                cgpa_percentage = (avg_cgpa / 10) * 100
                result_data.append({
                    'student_id': student.student_id,
                    'name': student.name,
                    'avg_cgpa': round(avg_cgpa, 2),
                    'performance_level': calculate_performance_level(cgpa_percentage)
                })
    
    elif metric == 'assignments':
        for student in students:
            records = Assignment.objects.filter(student=student)
            if records.exists():
                total_marks = sum([float(r.marks / r.max_marks * 100) for r in records])
                avg_assignment = total_marks / records.count()
                result_data.append({
                    'student_id': student.student_id,
                    'name': student.name,
                    'avg_assignment': round(avg_assignment, 2),
                    'performance_level': calculate_performance_level(avg_assignment)
                })
    
    return Response({
        'section': section,
        'metric': metric,
        'data': result_data
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def toppers_list(request):
    """
    Get toppers based on metric (mid/semester)
    """
    section = request.query_params.get('section')
    metric = request.query_params.get('metric', 'mid')  # mid or semester
    limit = int(request.query_params.get('limit', 10))
    
    students_query = Student.objects.filter(faculty=request.user)
    if section:
        students_query = students_query.filter(section=section)
    
    toppers = []
    
    if metric == 'mid':
        for student in students_query:
            mid_exams = MidExam.objects.filter(student=student)
            if mid_exams.exists():
                avg_marks = mid_exams.aggregate(Avg('marks'))['marks__avg']
                avg_percentage = (avg_marks / 20) * 100
                toppers.append({
                    'student_id': student.student_id,
                    'name': student.name,
                    'section': student.section,
                    'score': round(avg_percentage, 2)
                })
    
    elif metric == 'semester':
        for student in students_query:
            sem_records = SemesterRecord.objects.filter(student=student)
            if sem_records.exists():
                avg_cgpa = sem_records.aggregate(Avg('cgpa'))['cgpa__avg']
                toppers.append({
                    'student_id': student.student_id,
                    'name': student.name,
                    'section': student.section,
                    'cgpa': round(avg_cgpa, 2)
                })
    
    # Sort and limit
    toppers.sort(key=lambda x: x.get('score', x.get('cgpa', 0)), reverse=True)
    toppers = toppers[:limit]
    
    return Response({
        'metric': metric,
        'toppers': toppers
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def student_complete_analysis(request, student_id):
    """Get complete performance analysis for a specific student"""
    try:
        student = Student.objects.get(student_id=student_id, faculty=request.user)
        
        # Gather all records
        records = {
            'lab_records': list(LabRecord.objects.filter(student=student)),
            'attendance_records': list(AttendanceRecord.objects.filter(student=student)),
            'mid_exams': list(MidExam.objects.filter(student=student)),
            'assignments': list(Assignment.objects.filter(student=student)),
            'semester_records': list(SemesterRecord.objects.filter(student=student))
        }
        
        # Analyze performance
        student_data = analyze_student_performance(student, records)
        
        # Get risk assessment
        risk_data = get_risk_assessment(student_data)
        
        return Response({
            'student': {
                'id': student.student_id,
                'name': student.name,
                'section': student.section,
                'year': student.year,
                'branch': student.branch
            },
            'performance_metrics': student_data,
            'risk_assessment': risk_data
        }, status=status.HTTP_200_OK)
        
    except Student.DoesNotExist:
        return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def risk_assessment_filtered(request):
    """
    Get risk assessment with filters
    Filters: section, metric, risk_level
    """
    section = request.query_params.get('section')
    metric = request.query_params.get('metric')
    
    students_query = Student.objects.filter(faculty=request.user)
    if section:
        students_query = students_query.filter(section=section)
    
    assessments = []
    
    for student in students_query:
        records = {
            'lab_records': list(LabRecord.objects.filter(student=student)),
            'attendance_records': list(AttendanceRecord.objects.filter(student=student)),
            'mid_exams': list(MidExam.objects.filter(student=student)),
            'assignments': list(Assignment.objects.filter(student=student)),
            'semester_records': list(SemesterRecord.objects.filter(student=student))
        }
        
        student_data = analyze_student_performance(student, records)
        risk_data = get_risk_assessment(student_data)
        
        # Filter by metric if specified
        if metric:
            relevant_recommendations = [
                rec for rec in risk_data['recommendations'] 
                if metric.lower() in rec['category'].lower()
            ]
            if relevant_recommendations:
                assessments.append({
                    'student_id': student.student_id,
                    'name': student.name,
                    'section': student.section,
                    'risk_level': risk_data['risk_level'],
                    'recommendations': relevant_recommendations
                })
        else:
            assessments.append({
                'student_id': student.student_id,
                'name': student.name,
                'section': student.section,
                'risk_level': risk_data['risk_level'],
                'recommendations': risk_data['recommendations']
            })
    
    return Response({
        'total_students': len(assessments),
        'assessments': assessments
    }, status=status.HTTP_200_OK)
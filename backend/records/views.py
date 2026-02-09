from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from students.models import Student
from .models import LabRecord, AttendanceRecord, MidExam, Assignment, SemesterRecord
from .serializers import (
    LabRecordSerializer, AttendanceRecordSerializer, 
    MidExamSerializer, AssignmentSerializer, SemesterRecordSerializer
)


# Lab Records Views
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_lab_record(request):
    """Add or update lab record"""
    serializer = LabRecordSerializer(data=request.data)
    
    if serializer.is_valid():
        student_id = serializer.validated_data['student'].student_id
        lab_type = serializer.validated_data['lab_type']
        
        # Check if student belongs to faculty
        try:
            student = Student.objects.get(student_id=student_id, faculty=request.user)
        except Student.DoesNotExist:
            return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)
        
        # Update or create
        lab_record, created = LabRecord.objects.update_or_create(
            student=student,
            lab_type=lab_type,
            defaults={'marks': serializer.validated_data['marks']}
        )
        
        return Response({
            'message': 'Lab record saved successfully',
            'record': LabRecordSerializer(lab_record).data
        }, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_lab_records(request, student_id):
    """Get lab records for a student"""
    try:
        student = Student.objects.get(student_id=student_id, faculty=request.user)
        records = LabRecord.objects.filter(student=student)
        serializer = LabRecordSerializer(records, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)


# Attendance Records Views
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_attendance_record(request):
    """Add or update attendance record"""
    serializer = AttendanceRecordSerializer(data=request.data)
    
    if serializer.is_valid():
        student_id = serializer.validated_data['student'].student_id
        month = serializer.validated_data['month']
        year = serializer.validated_data['year']
        
        try:
            student = Student.objects.get(student_id=student_id, faculty=request.user)
        except Student.DoesNotExist:
            return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)
        
        attendance_record, created = AttendanceRecord.objects.update_or_create(
            student=student,
            month=month,
            year=year,
            defaults={'percentage': serializer.validated_data['percentage']}
        )
        
        return Response({
            'message': 'Attendance record saved successfully',
            'record': AttendanceRecordSerializer(attendance_record).data
        }, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_attendance_records(request, student_id):
    """Get attendance records for a student"""
    try:
        student = Student.objects.get(student_id=student_id, faculty=request.user)
        records = AttendanceRecord.objects.filter(student=student)
        serializer = AttendanceRecordSerializer(records, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)


# Mid Exam Views
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_mid_exam(request):
    """Add or update mid exam marks"""
    serializer = MidExamSerializer(data=request.data)
    
    if serializer.is_valid():
        student_id = serializer.validated_data['student'].student_id
        mid_type = serializer.validated_data['mid_type']
        subject = serializer.validated_data['subject']
        
        try:
            student = Student.objects.get(student_id=student_id, faculty=request.user)
        except Student.DoesNotExist:
            return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)
        
        mid_exam, created = MidExam.objects.update_or_create(
            student=student,
            mid_type=mid_type,
            subject=subject,
            defaults={'marks': serializer.validated_data['marks']}
        )
        
        return Response({
            'message': 'Mid exam record saved successfully',
            'record': MidExamSerializer(mid_exam).data
        }, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_mid_exams(request, student_id):
    """Get mid exam records for a student"""
    try:
        student = Student.objects.get(student_id=student_id, faculty=request.user)
        records = MidExam.objects.filter(student=student)
        serializer = MidExamSerializer(records, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)


# Assignment Views
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_assignment(request):
    """Add or update assignment marks"""
    serializer = AssignmentSerializer(data=request.data)
    
    if serializer.is_valid():
        student_id = serializer.validated_data['student'].student_id
        assignment_number = serializer.validated_data['assignment_number']
        
        try:
            student = Student.objects.get(student_id=student_id, faculty=request.user)
        except Student.DoesNotExist:
            return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)
        
        assignment, created = Assignment.objects.update_or_create(
            student=student,
            assignment_number=assignment_number,
            defaults={'marks': serializer.validated_data['marks']}
        )
        
        return Response({
            'message': 'Assignment record saved successfully',
            'record': AssignmentSerializer(assignment).data
        }, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_assignments(request, student_id):
    """Get assignment records for a student"""
    try:
        student = Student.objects.get(student_id=student_id, faculty=request.user)
        records = Assignment.objects.filter(student=student)
        serializer = AssignmentSerializer(records, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)


# Semester Views
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_semester_record(request):
    """Add or update semester record"""
    serializer = SemesterRecordSerializer(data=request.data)
    
    if serializer.is_valid():
        student_id = serializer.validated_data['student'].student_id
        semester = serializer.validated_data['semester']
        
        try:
            student = Student.objects.get(student_id=student_id, faculty=request.user)
        except Student.DoesNotExist:
            return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)
        
        semester_record, created = SemesterRecord.objects.update_or_create(
            student=student,
            semester=semester,
            defaults={'cgpa': serializer.validated_data['cgpa']}
        )
        
        return Response({
            'message': 'Semester record saved successfully',
            'record': SemesterRecordSerializer(semester_record).data
        }, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_semester_records(request, student_id):
    """Get semester records for a student"""
    try:
        student = Student.objects.get(student_id=student_id, faculty=request.user)
        records = SemesterRecord.objects.filter(student=student)
        serializer = SemesterRecordSerializer(records, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)
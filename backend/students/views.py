from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Student
from .serializers import StudentSerializer, StudentListSerializer

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_student(request):
    """Add a new student"""
    serializer = StudentSerializer(data=request.data)
    
    if serializer.is_valid():
        # Set the faculty to the logged-in user
        serializer.save(faculty=request.user)
        return Response({
            'message': 'Student added successfully',
            'student': serializer.data
        }, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_students(request):
    """List all students added by the logged-in faculty"""
    students = Student.objects.filter(faculty=request.user)
    
    # Filter by section if provided
    section = request.query_params.get('section')
    if section:
        students = students.filter(section=section)
    
    # Filter by year if provided
    year = request.query_params.get('year')
    if year:
        students = students.filter(year=year)
    
    # Filter by branch if provided
    branch = request.query_params.get('branch')
    if branch:
        students = students.filter(branch=branch)
    
    serializer = StudentListSerializer(students, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_student(request, student_id):
    """Get details of a specific student"""
    try:
        student = Student.objects.get(student_id=student_id, faculty=request.user)
        serializer = StudentSerializer(student)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Student.DoesNotExist:
        return Response({
            'error': 'Student not found'
        }, status=status.HTTP_404_NOT_FOUND)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_student(request, student_id):
    """Update student details"""
    try:
        student = Student.objects.get(student_id=student_id, faculty=request.user)
        serializer = StudentSerializer(student, data=request.data, partial=True)
        
        if serializer.is_valid():
            serializer.save()
            return Response({
                'message': 'Student updated successfully',
                'student': serializer.data
            }, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Student.DoesNotExist:
        return Response({
            'error': 'Student not found'
        }, status=status.HTTP_404_NOT_FOUND)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_student(request, student_id):
    """Delete a student"""
    try:
        student = Student.objects.get(student_id=student_id, faculty=request.user)
        student.delete()
        return Response({
            'message': 'Student deleted successfully'
        }, status=status.HTTP_200_OK)
    except Student.DoesNotExist:
        return Response({
            'error': 'Student not found'
        }, status=status.HTTP_404_NOT_FOUND)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_sections(request):
    """Get unique sections for the faculty's students"""
    sections = Student.objects.filter(faculty=request.user).values_list('section', flat=True).distinct()
    return Response(list(sections), status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_branches(request):
    """Get unique branches for the faculty's students"""
    branches = Student.objects.filter(faculty=request.user).values_list('branch', flat=True).distinct()
    return Response(list(branches), status=status.HTTP_200_OK)
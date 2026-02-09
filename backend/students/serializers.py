from rest_framework import serializers
from .models import Student

class StudentSerializer(serializers.ModelSerializer):
    faculty_name = serializers.CharField(source='faculty.name', read_only=True)
    
    class Meta:
        model = Student
        fields = [
            'student_id', 'name', 'email', 'year', 'branch', 
            'department', 'section', 'gender', 'faculty', 
            'faculty_name', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at', 'faculty']
    
    def create(self, validated_data):
        # Faculty is set from the request context
        return Student.objects.create(**validated_data)


class StudentListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = ['student_id', 'name', 'year', 'branch', 'section', 'gender']
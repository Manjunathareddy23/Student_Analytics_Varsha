from rest_framework import serializers
from .models import LabRecord, AttendanceRecord, MidExam, Assignment, SemesterRecord

class LabRecordSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.name', read_only=True)
    
    class Meta:
        model = LabRecord
        fields = ['id', 'student', 'student_name', 'lab_type', 'marks', 'max_marks', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']


class AttendanceRecordSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.name', read_only=True)
    
    class Meta:
        model = AttendanceRecord
        fields = ['id', 'student', 'student_name', 'month', 'year', 'percentage', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']


class MidExamSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.name', read_only=True)
    
    class Meta:
        model = MidExam
        fields = ['id', 'student', 'student_name', 'mid_type', 'subject', 'marks', 'max_marks', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']


class AssignmentSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.name', read_only=True)
    
    class Meta:
        model = Assignment
        fields = ['id', 'student', 'student_name', 'assignment_number', 'marks', 'max_marks', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']
    
    def validate_assignment_number(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError("Assignment number must be between 1 and 5")
        return value


class SemesterRecordSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.name', read_only=True)
    
    class Meta:
        model = SemesterRecord
        fields = ['id', 'student', 'student_name', 'semester', 'cgpa', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']
    
    def validate_cgpa(self, value):
        if value < 0 or value > 10:
            raise serializers.ValidationError("CGPA must be between 0 and 10")
        return value
from django.db import models
from students.models import Student

class LabRecord(models.Model):
    LAB_TYPE_CHOICES = [
        ('internal', 'Internal'),
        ('external', 'External'),
    ]
    
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='lab_records')
    lab_type = models.CharField(max_length=10, choices=LAB_TYPE_CHOICES)
    marks = models.DecimalField(max_digits=5, decimal_places=2)
    max_marks = models.DecimalField(max_digits=5, decimal_places=2, default=100)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'lab_records'
        unique_together = ['student', 'lab_type']
    
    def __str__(self):
        return f"{self.student.student_id} - {self.lab_type}"


class AttendanceRecord(models.Model):
    MONTHS = [
        ('January', 'January'), ('February', 'February'), ('March', 'March'),
        ('April', 'April'), ('May', 'May'), ('June', 'June'),
        ('July', 'July'), ('August', 'August'), ('September', 'September'),
        ('October', 'October'), ('November', 'November'), ('December', 'December'),
    ]
    
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='attendance_records')
    month = models.CharField(max_length=20, choices=MONTHS)
    year = models.IntegerField()
    percentage = models.DecimalField(max_digits=5, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'attendance_records'
        unique_together = ['student', 'month', 'year']
    
    def __str__(self):
        return f"{self.student.student_id} - {self.month} {self.year}"


class MidExam(models.Model):
    SUBJECTS = [
        ('AI', 'Artificial Intelligence'),
        ('ML', 'Machine Learning'),
        ('DL', 'Deep Learning'),
        ('NLP', 'Natural Language Processing'),
        ('Data Science', 'Data Science'),
        ('CBML', 'CBML'),
    ]
    
    MID_CHOICES = [
        ('mid1', 'Mid 1'),
        ('mid2', 'Mid 2'),
    ]
    
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='mid_exams')
    mid_type = models.CharField(max_length=10, choices=MID_CHOICES)
    subject = models.CharField(max_length=50, choices=SUBJECTS)
    marks = models.DecimalField(max_digits=5, decimal_places=2)
    max_marks = models.DecimalField(max_digits=5, decimal_places=2, default=20)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'mid_exams'
        unique_together = ['student', 'mid_type', 'subject']
    
    def __str__(self):
        return f"{self.student.student_id} - {self.mid_type} - {self.subject}"


class Assignment(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='assignments')
    assignment_number = models.IntegerField()  # 1 to 5
    marks = models.DecimalField(max_digits=5, decimal_places=2)
    max_marks = models.DecimalField(max_digits=5, decimal_places=2, default=10)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'assignments'
        unique_together = ['student', 'assignment_number']
    
    def __str__(self):
        return f"{self.student.student_id} - Assignment {self.assignment_number}"


class SemesterRecord(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='semester_records')
    semester = models.IntegerField()
    cgpa = models.DecimalField(max_digits=4, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'semester_records'
        unique_together = ['student', 'semester']
    
    def __str__(self):
        return f"{self.student.student_id} - Semester {self.semester}"
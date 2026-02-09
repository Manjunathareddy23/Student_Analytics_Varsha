import numpy as np
from decimal import Decimal

def calculate_performance_level(avg_score):
    """Calculate performance level based on average score"""
    if avg_score >= 80:
        return 'high'
    elif avg_score >= 60:
        return 'medium'
    else:
        return 'low'


def get_risk_assessment(student_data):
    """
    Assess student risk based on various performance metrics
    Returns recommendations and risk level
    """
    recommendations = []
    risk_level = 'low'
    risk_factors = []
    
    # Attendance Risk Assessment
    avg_attendance = student_data.get('avg_attendance', 0)
    if avg_attendance < 75:
        risk_factors.append('attendance')
        recommendations.append({
            'category': 'Attendance',
            'issue': f'Low attendance: {avg_attendance:.1f}%',
            'recommendation': 'Immediate attention required. Schedule counseling session to understand reasons for absence.',
            'action_items': [
                'Meet with student to discuss attendance issues',
                'Set up attendance improvement plan',
                'Consider peer mentoring or study groups'
            ]
        })
    elif avg_attendance < 85:
        recommendations.append({
            'category': 'Attendance',
            'issue': f'Moderate attendance: {avg_attendance:.1f}%',
            'recommendation': 'Monitor closely. Encourage regular attendance.',
            'action_items': [
                'Send reminder notifications',
                'Track weekly attendance progress'
            ]
        })
    
    # Lab Performance Risk Assessment
    lab_avg = student_data.get('lab_avg', 0)
    if lab_avg < 50:
        risk_factors.append('lab')
        recommendations.append({
            'category': 'Lab Performance',
            'issue': f'Poor lab performance: {lab_avg:.1f}%',
            'recommendation': 'Provide additional lab sessions and hands-on practice.',
            'action_items': [
                'Arrange extra lab hours',
                'Assign a lab mentor',
                'Provide step-by-step lab guides'
            ]
        })
    
    # Mid Exam Performance Risk Assessment
    mid_avg = student_data.get('mid_avg', 0)
    if mid_avg < 50:
        risk_factors.append('mid_exam')
        recommendations.append({
            'category': 'Mid Exam Performance',
            'issue': f'Low mid exam scores: {mid_avg:.1f}%',
            'recommendation': 'Intensive tutoring and concept clarification needed.',
            'action_items': [
                'Schedule one-on-one tutoring sessions',
                'Provide practice problems and previous papers',
                'Focus on weak subjects identified'
            ]
        })
    
    # Assignment Performance Risk Assessment
    assignment_avg = student_data.get('assignment_avg', 0)
    if assignment_avg < 60:
        risk_factors.append('assignments')
        recommendations.append({
            'category': 'Assignment Completion',
            'issue': f'Low assignment scores: {assignment_avg:.1f}%',
            'recommendation': 'Improve assignment submission quality and timeliness.',
            'action_items': [
                'Set clear assignment deadlines with reminders',
                'Provide assignment guidelines and rubrics',
                'Offer feedback sessions on assignments'
            ]
        })
    
    # Overall Academic Performance
    overall_avg = student_data.get('overall_avg', 0)
    if overall_avg < 50:
        risk_factors.append('overall')
        recommendations.append({
            'category': 'Overall Performance',
            'issue': f'Critical: Overall performance at {overall_avg:.1f}%',
            'recommendation': 'Comprehensive intervention required immediately.',
            'action_items': [
                'Create personalized learning plan',
                'Involve parents/guardians in discussion',
                'Consider academic probation support services',
                'Weekly progress monitoring meetings'
            ]
        })
    
    # CGPA Risk Assessment
    cgpa = student_data.get('cgpa', 0)
    if cgpa > 0 and cgpa < 6.0:
        risk_factors.append('cgpa')
        recommendations.append({
            'category': 'CGPA',
            'issue': f'Low CGPA: {cgpa:.2f}/10',
            'recommendation': 'Academic improvement plan needed to raise CGPA.',
            'action_items': [
                'Focus on improving grades in remaining courses',
                'Consider course retake options if available',
                'Utilize academic resources and office hours'
            ]
        })
    
    # Determine Overall Risk Level
    if len(risk_factors) >= 3:
        risk_level = 'high'
    elif len(risk_factors) >= 1:
        risk_level = 'medium'
    else:
        risk_level = 'low'
        recommendations.append({
            'category': 'Overall',
            'issue': 'Student performing well',
            'recommendation': 'Continue current efforts and maintain consistency.',
            'action_items': [
                'Encourage participation in advanced projects',
                'Consider leadership opportunities',
                'Maintain regular progress check-ins'
            ]
        })
    
    # Subject-specific recommendations
    weak_subjects = student_data.get('weak_subjects', [])
    if weak_subjects:
        recommendations.append({
            'category': 'Subject-Specific',
            'issue': f'Weak performance in: {", ".join(weak_subjects)}',
            'recommendation': 'Focus on strengthening concepts in weak subjects.',
            'action_items': [
                f'Arrange subject-specific tutoring for {", ".join(weak_subjects)}',
                'Provide additional study materials',
                'Form study groups for peer learning'
            ]
        })
    
    return {
        'risk_level': risk_level,
        'risk_factors': risk_factors,
        'recommendations': recommendations,
        'overall_score': overall_avg
    }


def analyze_student_performance(student, records):
    """Analyze complete student performance data"""
    
    # Extract all performance data
    lab_records = records.get('lab_records', [])
    attendance_records = records.get('attendance_records', [])
    mid_exams = records.get('mid_exams', [])
    assignments = records.get('assignments', [])
    semester_records = records.get('semester_records', [])
    
    # Calculate averages
    lab_avg = 0
    if lab_records:
        lab_scores = [float(r.marks / r.max_marks * 100) for r in lab_records]
        lab_avg = sum(lab_scores) / len(lab_scores)
    
    attendance_avg = 0
    if attendance_records:
        attendance_percentages = [float(r.percentage) for r in attendance_records]
        attendance_avg = sum(attendance_percentages) / len(attendance_percentages)
    
    mid_avg = 0
    subject_scores = {}
    if mid_exams:
        mid_scores = []
        for exam in mid_exams:
            score = float(exam.marks / exam.max_marks * 100)
            mid_scores.append(score)
            if exam.subject not in subject_scores:
                subject_scores[exam.subject] = []
            subject_scores[exam.subject].append(score)
        mid_avg = sum(mid_scores) / len(mid_scores)
    
    assignment_avg = 0
    if assignments:
        assignment_scores = [float(a.marks / a.max_marks * 100) for a in assignments]
        assignment_avg = sum(assignment_scores) / len(assignment_scores)
    
    cgpa = 0
    if semester_records:
        cgpas = [float(s.cgpa) for s in semester_records]
        cgpa = sum(cgpas) / len(cgpas)
    
    # Identify weak subjects
    weak_subjects = []
    for subject, scores in subject_scores.items():
        avg_score = sum(scores) / len(scores)
        if avg_score < 60:
            weak_subjects.append(subject)
    
    # Calculate overall average
    components = []
    if lab_avg > 0:
        components.append(lab_avg)
    if mid_avg > 0:
        components.append(mid_avg)
    if assignment_avg > 0:
        components.append(assignment_avg)
    
    overall_avg = sum(components) / len(components) if components else 0
    
    # Prepare student data for risk assessment
    student_data = {
        'avg_attendance': attendance_avg,
        'lab_avg': lab_avg,
        'mid_avg': mid_avg,
        'assignment_avg': assignment_avg,
        'overall_avg': overall_avg,
        'cgpa': cgpa,
        'weak_subjects': weak_subjects
    }
    
    return student_data
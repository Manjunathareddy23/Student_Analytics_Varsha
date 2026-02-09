from django.core.mail import send_mail
from django.conf import settings

def send_otp_email(email, otp):
    """Send OTP to faculty email"""
    subject = 'OTP for Student Performance System Registration'
    message = f'''
    Hello,
    
    Your OTP for registration is: {otp}
    
    This OTP is valid for 10 minutes.
    
    If you didn't request this, please ignore this email.
    
    Best regards,
    Audisankara AI Student Performance Team
    '''
    
    try:
        send_mail(
            subject,
            message,
            settings.EMAIL_HOST_USER,
            [email],
            fail_silently=False,
        )
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
        return False
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.utils import timezone
from datetime import timedelta
from .models import Faculty, OTPVerification
from .serializers import (
    FacultySignupSerializer, OTPVerifySerializer, 
    PasswordCreateSerializer, FacultyLoginSerializer,
    FacultySerializer, FacultyUpdateSerializer
)
from .utils import send_otp_email


@api_view(['POST'])
@permission_classes([AllowAny])
def faculty_signup(request):
    """Step 1: Faculty signup - collect name and email, send OTP"""
    serializer = FacultySignupSerializer(data=request.data)
    
    if serializer.is_valid():
        email = serializer.validated_data['email']
        name = serializer.validated_data['name']
        
        # Generate OTP
        otp = OTPVerification.generate_otp()
        expires_at = timezone.now() + timedelta(minutes=10)
        
        # Delete any existing OTPs for this email
        OTPVerification.objects.filter(email=email).delete()
        
        # Create new OTP
        OTPVerification.objects.create(
            email=email,
            otp=otp,
            expires_at=expires_at
        )
        
        # Send OTP via email
        email_sent = send_otp_email(email, otp)
        
        # Store name in session for later use
        request.session['pending_faculty_name'] = name
        request.session['pending_faculty_email'] = email
        request.session.modified = True  # Force session save
        
        print(f"[SIGNUP] Name stored in session: {name}")
        print(f"[SIGNUP] Session data: {dict(request.session)}")
        
        return Response({
            'message': 'OTP sent to your email',
            'email': email,
            'email_sent': email_sent,
            'otp': otp if not email_sent else None  # Only show OTP in response if email failed (for testing)
        }, status=status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def verify_otp(request):
    """Step 2: Verify OTP"""
    serializer = OTPVerifySerializer(data=request.data)
    
    if serializer.is_valid():
        email = serializer.validated_data['email']
        otp = serializer.validated_data['otp']
        
        try:
            otp_obj = OTPVerification.objects.get(email=email, otp=otp)
            
            if not otp_obj.is_valid():
                return Response({
                    'error': 'OTP has expired or already been used'
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Mark OTP as verified
            otp_obj.is_verified = True
            otp_obj.save()
            
            print(f"[OTP VERIFY] OTP verified for: {email}")
            
            return Response({
                'message': 'OTP verified successfully',
                'email': email
            }, status=status.HTTP_200_OK)
            
        except OTPVerification.DoesNotExist:
            return Response({
                'error': 'Invalid OTP'
            }, status=status.HTTP_400_BAD_REQUEST)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def create_password(request):
    """Step 3: Create password and complete registration"""
    
    # Debug logging
    print("=" * 80)
    print("CREATE PASSWORD REQUEST")
    print(f"Request data: {request.data}")
    print(f"Session keys: {list(request.session.keys())}")
    print(f"Session data: {dict(request.session)}")
    print("=" * 80)
    
    serializer = PasswordCreateSerializer(data=request.data)
    
    if not serializer.is_valid():
        print(f"[CREATE PASSWORD] Serializer validation failed: {serializer.errors}")
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    email = serializer.validated_data['email']
    password = serializer.validated_data['password']
    
    # Verify OTP was validated
    try:
        otp_obj = OTPVerification.objects.get(email=email, is_verified=True)
        print(f"[CREATE PASSWORD] OTP verification found for: {email}")
    except OTPVerification.DoesNotExist:
        print(f"[CREATE PASSWORD] ERROR: No verified OTP found for email: {email}")
        return Response({
            'error': 'Please verify OTP first'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # Try to get name from multiple sources
    name = None
    
    # 1. Try from request data (sent from frontend)
    if 'name' in request.data and request.data['name']:
        name = request.data.get('name')
        print(f"[CREATE PASSWORD] Name found in request data: {name}")
    
    # 2. Try from session (stored during signup)
    if not name:
        name = request.session.get('pending_faculty_name')
        if name:
            print(f"[CREATE PASSWORD] Name found in session: {name}")
    
    # 3. If still no name, return error
    if not name:
        print("[CREATE PASSWORD] ERROR: Name not found in request or session")
        print(f"[CREATE PASSWORD] Available session keys: {list(request.session.keys())}")
        print(f"[CREATE PASSWORD] Available request keys: {list(request.data.keys())}")
        return Response({
            'error': 'Name is required. Please start registration from the beginning.',
            'debug_info': {
                'session_keys': list(request.session.keys()),
                'request_keys': list(request.data.keys()),
                'hint': 'Make sure you completed the signup step first'
            }
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # Check if faculty already exists
    if Faculty.objects.filter(email=email).exists():
        print(f"[CREATE PASSWORD] ERROR: Faculty with email {email} already exists")
        return Response({
            'error': 'An account with this email already exists. Please login instead.'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        # Create faculty
        faculty = Faculty.objects.create_user(
            email=email,
            name=name,
            password=password
        )
        
        print(f"[CREATE PASSWORD] SUCCESS: Faculty created - Email: {email}, Name: {name}")
        
        # Delete OTP after successful registration
        OTPVerification.objects.filter(email=email).delete()
        
        # Clear session
        if 'pending_faculty_name' in request.session:
            del request.session['pending_faculty_name']
        if 'pending_faculty_email' in request.session:
            del request.session['pending_faculty_email']
        request.session.modified = True
        
        # Generate tokens
        refresh = RefreshToken.for_user(faculty)
        
        print(f"[CREATE PASSWORD] Tokens generated successfully")
        
        return Response({
            'message': 'Registration successful',
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'faculty': FacultySerializer(faculty).data
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        print(f"[CREATE PASSWORD] ERROR creating faculty: {str(e)}")
        import traceback
        traceback.print_exc()
        return Response({
            'error': f'Failed to create account: {str(e)}'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
@permission_classes([AllowAny])
def faculty_login(request):
    """Faculty login"""
    serializer = FacultyLoginSerializer(data=request.data)
    
    if serializer.is_valid():
        email = serializer.validated_data['email']
        password = serializer.validated_data['password']
        
        try:
            faculty = Faculty.objects.get(email=email)
            
            if faculty.check_password(password):
                refresh = RefreshToken.for_user(faculty)
                
                print(f"[LOGIN] Successful login for: {email}")
                
                return Response({
                    'message': 'Login successful',
                    'access': str(refresh.access_token),
                    'refresh': str(refresh),
                    'faculty': FacultySerializer(faculty).data
                }, status=status.HTTP_200_OK)
            else:
                print(f"[LOGIN] Invalid password for: {email}")
                return Response({
                    'error': 'Invalid credentials'
                }, status=status.HTTP_401_UNAUTHORIZED)
                
        except Faculty.DoesNotExist:
            print(f"[LOGIN] Faculty not found: {email}")
            return Response({
                'error': 'Invalid credentials'
            }, status=status.HTTP_401_UNAUTHORIZED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def faculty_profile(request):
    """Get faculty profile"""
    serializer = FacultySerializer(request.user)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_faculty(request):
    """Update faculty details"""
    serializer = FacultyUpdateSerializer(request.user, data=request.data, partial=True)
    
    if serializer.is_valid():
        serializer.save()
        return Response({
            'message': 'Profile updated successfully',
            'faculty': serializer.data
        }, status=status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def faculty_logout(request):
    """Logout faculty"""
    try:
        refresh_token = request.data.get('refresh')
        if refresh_token:
            token = RefreshToken(refresh_token)
            token.blacklist()
        
        return Response({
            'message': 'Logout successful'
        }, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({
            'error': 'Invalid token'
        }, status=status.HTTP_400_BAD_REQUEST)
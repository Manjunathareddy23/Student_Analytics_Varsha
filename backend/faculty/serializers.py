from rest_framework import serializers
from .models import Faculty, OTPVerification

class FacultySignupSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=255)
    email = serializers.EmailField()

    def validate_email(self, value):
        if Faculty.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already registered")
        return value


class OTPVerifySerializer(serializers.Serializer):
    email = serializers.EmailField()
    otp = serializers.CharField(max_length=6)


class PasswordCreateSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(min_length=8, write_only=True)
    confirm_password = serializers.CharField(min_length=8, write_only=True)

    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError("Passwords do not match")
        return data


class FacultyLoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)


class FacultySerializer(serializers.ModelSerializer):
    class Meta:
        model = Faculty
        fields = ['id', 'email', 'name', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class FacultyUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Faculty
        fields = ['name', 'email']

    def validate_email(self, value):
        faculty = self.instance
        if Faculty.objects.filter(email=value).exclude(id=faculty.id).exists():
            raise serializers.ValidationError("Email already in use")
        return value
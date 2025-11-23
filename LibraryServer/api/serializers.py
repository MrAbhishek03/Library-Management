from rest_framework import serializers
from .models import StudentProfile, UserToken,User,USER_ROLE  
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.serializers import TokenObtainSerializer


class UserRegistrationSerializer(serializers.ModelSerializer):
    adhar_number = serializers.CharField(write_only=True, required=False, max_length=12)
    mobile = serializers.CharField(write_only=True, required=False, max_length=15)
    password = serializers.CharField(write_only=True, min_length=6)
    role = serializers.ChoiceField(choices=USER_ROLE, default="Student")

    class Meta:
        model = User
        fields = ['email', 'name', 'city', 'role', 'adhar_number', 'mobile', 'password']

    def validate(self, attrs):
        role = attrs.get('role', 'Student')
        if role == 'Student':
            if not attrs.get('adhar_number') or not attrs.get('mobile'):
                raise serializers.ValidationError("Aadhaar and mobile are required for students.")
        return attrs

    def create(self, validated_data):
        role = validated_data.pop('role', 'Student')
        adhar_number = validated_data.pop('adhar_number', None)
        mobile = validated_data.pop('mobile', None)
        password = validated_data.pop('password')

        user = User.objects.create(
            email=validated_data['email'],
            name=validated_data['name'],
            city=validated_data['city'],
            role=role,
            is_staff=True if role in ['Admin', 'SuperUser'] else False,
        )
        user.set_password(password)
        user.save()

        if role == 'Student':
            StudentProfile.objects.create(
                user=user,
                adhar_number=adhar_number,
                mobile=mobile,
            )

        return user




class CustomTokenObtainPairSerializer(TokenObtainSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['email'] = user.email
        token['role'] = (
            'superuser' if user.is_superuser else
            'admin' if user.is_staff else
            'user'
        )
        return token


    def validate(self, attrs):
        data = super().validate(attrs)
        # add extra user info in response
        data['user'] = {
            "id": self.user.id,
            "name": self.user.name,
            "email": self.user.email,
            "role": (
                'superuser' if self.user.is_superuser else
                'admin' if self.user.is_staff else
                'user'
            )
        }
        return data




class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        email = attrs.get('email')
        password = attrs.get('password')

        user = authenticate(email=email, password=password)
        if not user:
            raise serializers.ValidationError("Invalid credentials")

        if not user.is_active:
            raise serializers.ValidationError("User account is disabled")

        refresh = RefreshToken.for_user(user)

        # store or update tokens in DB
        UserToken.objects.update_or_create(
            user=user,
            defaults={
                "refresh": str(refresh),
                "access": str(refresh.access_token)
            }
        )

        return {
            "message": "User logged in successfully",
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "role": user.role,
            }
        }

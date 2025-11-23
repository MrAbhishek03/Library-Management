from rest_framework import serializers
from api.models import Seat ,User,Booking,Payment,UserToken,StudentProfile
from django.db import transaction



class SeatAvailabilitySerializer(serializers.ModelSerializer):
    available = serializers.SerializerMethodField()

    class Meta:
        model = Seat
        fields = ["id", "seat_number", "available"]

    def get_available(self, obj):
        request = self.context.get("request")
        start_date = request.query_params.get("start_date")
        end_date = request.query_params.get("end_date")
        if start_date and end_date:
            return obj.is_available_between(start_date, end_date)
        return None
    

class SeatBookingSerializer(serializers.Serializer):
    start_date=serializers.DateField()
    end_date=serializers.DateField()
    amount = serializers.FloatField()
    method = serializers.CharField(max_length=50)
    seat = serializers.PrimaryKeyRelatedField(
        queryset=Seat.objects.all(), required=False, allow_null=True
    )
    
    def validate(self, data):
        seat = data.get('seat')
        start_date = data['start_date']
        end_date = data['end_date']
        print("==========> ")

        duration = (end_date - start_date).days+1
        if duration < 30:
            raise serializers.ValidationError("Minimum booking duration is 1 month (30 days).")
        if duration > 180:
            raise serializers.ValidationError("Maximum booking duration is 6 months (180 days).")

        seat = data.get('seat')
        print("=========> seat:", seat)

        if seat:
            if not seat.is_available_between(start_date, end_date):
                raise serializers.ValidationError("Selected seat is not available for these dates.")
        else:
            # Auto-assign first available seat
            available_seat = next((s for s in Seat.objects.all() if s.is_available_between(start_date, end_date)), None)
            if not available_seat:
                raise serializers.ValidationError("No seats available for the selected dates.")
            data['seat'] = available_seat

        return data

    def create(self, validated_data):
        request = self.context['request']
        user = request.user

        try:
            student_profile = StudentProfile.objects.get(user=user)
        except StudentProfile.DoesNotExist:
            raise serializers.ValidationError("Only students can make bookings.")

        seat = validated_data['seat']
        amount = validated_data['amount']
        method = validated_data['method']

        with transaction.atomic():
            booking = Booking.objects.create(
                student=student_profile,
                seat=seat,
                start_date=validated_data['start_date'],
                end_date=validated_data['end_date']
            )
            Payment.objects.create(
                booking=booking,
                student=student_profile,
                amount=amount,
                method=method
            )

        return booking
    






class StudentProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentProfile
        fields = ['user', 'adhar_number', 'mobile']


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['amount', 'method', 'transaction_id', 'status', 'created_at']


class BookingSerializer(serializers.ModelSerializer):
    payment = PaymentSerializer(read_only=True)

    class Meta:
        model = Booking
        fields = ['seat', 'start_date', 'end_date', 'created_at', 'payment']


class UserProfileSerializer(serializers.ModelSerializer):
    profile = StudentProfileSerializer(read_only=True)
    bookings = BookingSerializer(
        source='profile.booking',  # ✅ follow the correct related_name
        many=True,
        read_only=True
    )

    class Meta:
        model = User
        fields = ['name', 'city', 'role', 'email', 'profile', 'bookings']




class PasswordResetSerializer(serializers.Serializer):
    email=serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)

    def validate(self, data):
        email=data.get('email')
        password=data.get('password')
        if not User.objects.filter(email=email).exists():
            return serializers.ValidationError("Somthing went wrong")
        if len(password)<8:
            return serializers.ValidationError("Password should be min 8 charector")
        return data


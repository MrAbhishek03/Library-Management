from django.shortcuts import render
from rest_framework.permissions import IsAuthenticated,AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from api.models import Seat,Booking,Payment,User
from .serializer import SeatAvailabilitySerializer,SeatBookingSerializer,UserProfileSerializer,PasswordResetSerializer
# Create your views here.





class AvailableSeatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        start_date = request.query_params.get("start_date")
        end_date = request.query_params.get("end_date")
        

        if not start_date or not end_date:
            return Response({"error": "Please provide start_date and end_date in query params"}, status=400)

        seats = Seat.objects.all()
        serializer = SeatAvailabilitySerializer(seats, many=True, context={"request": request})

        return Response(serializer.data)
    

class SeatBookingView(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request, *args, **kwargs):
        serializer = SeatBookingSerializer(data=request.data, context={'request': request})
        print(request.data)
        if serializer.is_valid():
            print("running")
            booking=serializer.save()
            return Response(
                {
                "message": "Booking created, waiting for payment confirmation",
                "booking_id": booking.id,
                'room': booking.seat.seat_number,
                'start_date': booking.start_date,
                'end_date': booking.end_date,
                'payment_status': booking.payment.status,
            },status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserProfileView(APIView):
    permission_classes=[IsAuthenticated]
    def get(self,request):
        user=request.user
        serializer=UserProfileSerializer(user)
        return Response(serializer.data)


class PasswordResetView(APIView):
    permission_classes = [AllowAny]

    def put(self, request):
        serializer = PasswordResetSerializer(data=request.data)  # ✅ Correct usage
        if serializer.is_valid():
            email = serializer.validated_data['email']
            password = serializer.validated_data['password']
            try:
                user = User.objects.get(email=email)
                user.set_password(password)
                user.save()
                return Response(
                    {"message": "Password changed successfully"},
                    status=status.HTTP_200_OK
                )
            except User.DoesNotExist:
                return Response(
                    {"message": "Invalid credentials"},
                    status=status.HTTP_400_BAD_REQUEST
                )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

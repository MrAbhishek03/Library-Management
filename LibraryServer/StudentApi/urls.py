from django.urls import path
from .views import AvailableSeatsView,SeatBookingView,UserProfileView,PasswordResetView


urlpatterns = [
    path('available-seats/',AvailableSeatsView.as_view(),name="Seat_booking"),
    path("seat-booking/",SeatBookingView.as_view(),name="Seat_booking"),
    path("profile/",UserProfileView.as_view(),name="UserProfileView"),
    path("preset/",PasswordResetView.as_view(),name="Password Reset View"),
]

# seat
# http GET "http://127.0.0.1:8000/student/available-seats/?start_date=2025-09-15&end_date=2025-11-15" "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYwNTk4ODI0LCJpYXQiOjE3NjA1MTI0MjQsImp0aSI6Ijg2NGI4NGY5M2UzODRmNGFhMzc2NjhiMjEzZWFiNjJjIiwidXNlcl9pZCI6IjIifQ.362hdsspCb8BHkrMh0ARqaFIWsUik8of_85BBkh83ck"
# http POST http://127.0.0.1:8000/student/seat-booking/ "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYwOTcxMzUzLCJpYXQiOjE3NjA4ODQ5NTMsImp0aSI6IjAzYWUzNWFkZDZhZTQ4ZTU4Y2MwNzYyMjY5ZDk1ZmZlIiwidXNlcl9pZCI6IjIifQ.w6RPJRHYnqeTCH7duNuoqNLIQm7XzGjjIkfmqUAmXpk" start_date=2026-01-01 end_date=2025-02-01 amount=500 method=upi
# http GET http://127.0.0.1:8000/student/profile/ "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYxMTE4NDk2LCJpYXQiOjE3NjEwMzIwOTYsImp0aSI6IjIyM2FjOWEzNTU3YjQ0MWQ4MWZiZmI2YjhmYzE1NTQzIiwidXNlcl9pZCI6IjIifQ.ARthQszhvRvcEgcKlgBkY9yrxS5p8IbjbDqMldoNJgw"
# http PUT http://127.0.0.1:8000/student/preset/ email=ram@test.com password=Alok@123


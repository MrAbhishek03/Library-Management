from django.urls import path
from .views import UserRegistrationAPIView,LoginView,CustomTokenObtainPairView,CustomTokenRefreshView
from rest_framework_simplejwt.views import TokenVerifyView



urlpatterns = [
    path('register/', UserRegistrationAPIView.as_view(), name='user-register'),
    path("login/", LoginView.as_view(), name="user_login"),

    
    # JWT endpoints
    path("token/", CustomTokenObtainPairView.as_view(), name="token_obtain_view"),
    path("token/verify/", TokenVerifyView.as_view(), name="token_verify_view"),
    path("token/refresh/", CustomTokenRefreshView.as_view(), name="token_refresh_view"),
]

# http POST http://127.0.0.1:8000/register/ email=love.test.com name=Love city=love,adhar_number=365412987142 mobile=1245788956 password=Password@123
# http POST http://127.0.0.1:8000/api/login/ email=love@test.com password=Password@654
# http POST http://localhost:8000/api/token/verify/ token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYxNDk1MDk2LCJpYXQiOjE3NjE0MDg2OTYsImp0aSI6IjgyNjkwZGI0MmY2ODQ1ZDk4ZmM0MmQ1MzU5N2YzZmEwIiwidXNlcl9pZCI6IjE0In0.nuD4rC6oT3I8rl5xa4ApdpWEFOn1_gjxYEk1G-R8-78"

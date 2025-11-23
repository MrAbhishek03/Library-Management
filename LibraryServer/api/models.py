from django.db import models
from django.conf import settings
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager,PermissionsMixin
from django.dispatch import receiver
from django.db.models.signals import post_save
from django.db.models import Q
from rest_framework_simplejwt.tokens import RefreshToken

# ------------------------------------------
# User and Manager
# ------------------------------------------

USER_ROLE = (
    ("Student", "Student"),
    ("Admin", "Admin"),
    ("SuperUser", "SuperUser"),
)


class UserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("User must have a valid email address")
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        return self.create_user(email, password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin):
    name = models.CharField(max_length=100)
    city = models.CharField(max_length=200)
    role = models.CharField(max_length=50, choices=USER_ROLE, default="Student")
    email = models.EmailField(max_length=254, unique=True)
    is_staff = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)

    USERNAME_FIELD = "email"
    objects = UserManager()

    def __str__(self):
        return f"{self.name} ({self.email})"


class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    adhar_number = models.CharField(max_length=12, unique=True)
    mobile = models.CharField(max_length=15, unique=True)

    def __str__(self):
        return f"{self.user.name} ({self.user.email})"


class UserToken(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="tokens")
    access = models.TextField(null=True, blank=True)
    refresh = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Token for {self.user.email}"


@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def create_auth_token(sender, instance=None, created=False, **kwargs):
    if created:
        refresh = RefreshToken.for_user(instance)
        UserToken.objects.create(
            user=instance,
            access=str(refresh.access_token),
            refresh=str(refresh)
        )


# ------------------------------------------
# Seat & Booking
# ------------------------------------------

class Seat(models.Model):
    seat_number = models.CharField(max_length=10, unique=True)

    def __str__(self):
        return f"Seat {self.seat_number}"

    def is_available_between(self, start_date, end_date):
        return not self.bookings.filter(
            Q(start_date__lte=end_date) & Q(end_date__gte=start_date)
        ).exists()
    
    


class Booking(models.Model):
    student = models.ForeignKey(
        StudentProfile, on_delete=models.CASCADE, related_name="booking")
    seat = models.ForeignKey(
        Seat, on_delete=models.CASCADE, related_name="bookings")
    start_date = models.DateField()
    end_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("seat", "start_date", "end_date")

    def clean(self):
        from django.core.exceptions import ValidationError
        duration = (self.end_date - self.start_date).days + 1
        if duration < 30:
            raise ValidationError(
                "Booking must be at least 1 month (30 days).")
        if duration > 180:
            raise ValidationError("Booking cannot exceed 6 months (180 days).")

    def __str__(self):
        return f"{self.student.user.name} booked {self.seat} from {self.start_date} to {self.end_date}"


# ------------------------------------------
# Payment
# ------------------------------------------

class Payment(models.Model):
    PAYMENT_METHODS = (
        ("upi", "UPI"),
        ("card", "Card"),
        ("netbanking", "Net Banking"),
        ("cash", "Cash"),
    )

    PAYMENT_STATUS = (
        ("pending", "Pending"),
        ("success", "Success"),
        ("failed", "Failed"),
        ("refunded", "Refunded"),
    )
 
    booking = models.OneToOneField(
        "Booking", on_delete=models.CASCADE, related_name="payment")
    student = models.ForeignKey(
        "StudentProfile", on_delete=models.CASCADE, related_name="payments")
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    method = models.CharField(max_length=20, choices=PAYMENT_METHODS)
    transaction_id = models.CharField(
        max_length=100, unique=True, null=True, blank=True)
    status = models.CharField(
        max_length=20, choices=PAYMENT_STATUS, default="pending")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Payment {self.id} - {self.student.user.name} - {self.status}"

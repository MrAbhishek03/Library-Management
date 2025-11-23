from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.utils.translation import gettext_lazy as _
from .models import User, StudentProfile, UserToken, Seat, Booking, Payment


# -----------------------------------------
# Inline: Student Profile inside User Admin
# -----------------------------------------
class StudentProfileInline(admin.StackedInline):
    model = StudentProfile
    can_delete = False
    verbose_name_plural = "Student Profile"
    fk_name = "user"
    extra = 0


# -----------------------------------------
# Custom User Admin
# -----------------------------------------
class UserAdmin(BaseUserAdmin):
    list_display = ('id', 'email', 'name', 'city', 'role', 'is_staff', 'is_active')
    list_filter = ('role', 'is_staff', 'is_superuser', 'is_active')
    search_fields = ('email', 'name', 'city')
    ordering = ('email',)
    readonly_fields = ('id',)

    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        (_('Personal Info'), {'fields': ('name', 'city', 'role')}),
        (_('Permissions'), {'fields': ('is_active', 'is_staff', 'is_superuser')}),
        (_('Important dates'), {'fields': ('last_login',)}),
    )

    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'name', 'city', 'role', 'password1', 'password2', 'is_staff', 'is_superuser', 'is_active'),
        }),
    )

    inlines = [StudentProfileInline]

    def get_readonly_fields(self, request, obj=None):
        if obj:
            return self.readonly_fields + ('email',)
        return self.readonly_fields

    def get_inline_instances(self, request, obj=None):
        if not obj:
            return []
        if obj.role == "Student":
            return [inline(self.model, self.admin_site) for inline in self.inlines]
        return []


# -----------------------------------------
# Student Profile Admin (still visible separately if needed)
# -----------------------------------------
@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'adhar_number', 'mobile')
    search_fields = ('user__name', 'user__email', 'adhar_number', 'mobile')
    list_filter = ('user__role',)


# -----------------------------------------
# User Token Admin
# -----------------------------------------
@admin.register(UserToken)
class UserTokenAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'created_at')
    search_fields = ('user__email',)
    readonly_fields = ('access', 'refresh', 'created_at')


# -----------------------------------------
# Seat Admin
# -----------------------------------------
@admin.register(Seat)
class SeatAdmin(admin.ModelAdmin):
    list_display = ('id', 'seat_number')
    search_fields = ('seat_number',)


# -----------------------------------------
# Booking Admin
# -----------------------------------------
@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'student',
        'seat',
        'start_date',
        'end_date',
        'created_at',
    )
    list_filter = ( 'start_date', 'end_date')
    search_fields = ('student__user__email', 'seat__seat_number')
    date_hierarchy = 'start_date'
    ordering = ('created_at',)


# -----------------------------------------
# Payment Admin
# -----------------------------------------
@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ('id', 'student', 'amount', 'method', 'status', 'transaction_id', 'created_at')
    search_fields = ('student__user__email', 'transaction_id')
    list_filter = ('method', 'status')
    readonly_fields = ('created_at',)


# -----------------------------------------
# Register the Custom User Admin
# -----------------------------------------
admin.site.register(User, UserAdmin)


# -----------------------------------------
# Admin Branding (Optional)
# -----------------------------------------
admin.site.site_header = "Hospital Management Admin"
admin.site.site_title = "Hospital Admin Portal"
admin.site.index_title = "Welcome to the Hospital Management Dashboard"

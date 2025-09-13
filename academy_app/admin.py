from django.contrib import admin
from .models import CustomUser, Course, Test, Question, TestResult, Module, UserProgress

@admin.register(CustomUser)
class CustomUserAdmin(admin.ModelAdmin):
    list_display = ('username', 'role', 'coins', 'is_active', 'is_staff', 'is_superuser')
    list_filter = ('role', 'is_active', 'is_staff', 'is_superuser')
    search_fields = ('username', 'email')
    fields = ('username', 'email', 'role', 'coins', 'is_active', 'is_staff', 'is_superuser')

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('title', 'is_active')
    search_fields = ('title',)

@admin.register(Module)
class ModuleAdmin(admin.ModelAdmin):
    list_display = ('title', 'course', 'order', 'is_test_required')
    list_filter = ('course', 'is_test_required')
    search_fields = ('title',)

@admin.register(Test)
class TestAdmin(admin.ModelAdmin):
    list_display = ('title', 'course', 'time_limit', 'is_active')
    list_filter = ('course', 'is_active')
    search_fields = ('title',)

@admin.register(Question)
class QuestionAdmin(admin.ModelAdmin):
    list_display = ('text', 'test')
    search_fields = ('text',)

@admin.register(TestResult)
class TestResultAdmin(admin.ModelAdmin):
    list_display = ('user', 'test', 'score', 'completed_at')
    list_filter = ('user', 'test')
    search_fields = ('user__username', 'test__title')

@admin.register(UserProgress)
class UserProgressAdmin(admin.ModelAdmin):
    list_display = ('user', 'module', 'completed', 'score', 'created_at')
    list_filter = ('user', 'module', 'completed')
    search_fields = ('user__username', 'module__title')
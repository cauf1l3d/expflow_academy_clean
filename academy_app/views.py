from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import CustomUser, Module, Course
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import AllowAny, IsAuthenticated

class CourseStartView(APIView):
    permission_classes = [AllowAny]  # Разрешаем доступ без авторизации
    def get(self, request, link):
        user = CustomUser.objects.filter(temp_access_link=link).first()
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                'access': str(refresh.access_token),
                'course_id': 1,
                'message': 'Доступ разрешён. Начните курс.'
            })
        return Response({'detail': 'Неверная ссылка'}, status=status.HTTP_404_NOT_FOUND)

class ModuleListView(APIView):
    permission_classes = [IsAuthenticated]  # Требуется авторизация для доступа к модулям

    def get(self, request, course_id):
        # Проверяем, существует ли курс
        try:
            course = Course.objects.get(id=course_id)
        except Course.DoesNotExist:
            return Response({'detail': 'Курс не найден'}, status=status.HTTP_404_NOT_FOUND)

        # Получаем все модули для курса
        modules = Module.objects.filter(course=course)
        module_data = [
            {
                'id': m.id,
                'title': m.title,
                'description': m.description,
                'is_completed': m.is_completed
            } for m in modules
        ]
        return Response(module_data)
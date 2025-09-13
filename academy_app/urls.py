from django.urls import path
from .views import CourseStartView, ModuleListView

urlpatterns = [
    path('start-course/<str:link>/', CourseStartView.as_view(), name='start_course'),
    path('modules/<int:course_id>/', ModuleListView.as_view(), name='module_list'),
    path('modules/<int:module_id>/complete/', ModuleListView.as_view(), name='module_complete'),
    # Временно убраны пути для TestList, TestDetail, SubmitTest, UserProfile
]
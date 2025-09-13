from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import RedirectView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView  # Прямой импорт views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),  # Прямой view для токена
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),  # Прямой view для refresh
    path('api/', include('academy_app.urls')),
    path('', RedirectView.as_view(url='http://localhost:3000/', permanent=False)),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
"""Root URL configuration for the portfolio backend."""

from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path


def root_status(_request):
    return JsonResponse(
        {
            'status': 'ok',
            'service': 'praful-sonwane-portfolio-api',
            'endpoints': {
                'health': '/api/health/',
                'portfolio': '/api/portfolio/',
                'projects': '/api/projects/',
                'ai_create': '/api/projects/ai-create/',
                'ai_assistant': '/api/projects/ai-assistant/',
                'contact': '/api/contact/',
                'resume': '/api/resume/',
                'admin': '/admin/',
            },
        }
    )


urlpatterns = [
    path('', root_status, name='root-status'),
    path('admin/', admin.site.urls),
    path('api/', include('portfolio.urls')),
]

from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView

urlpatterns = [
    path('admin/', admin.site.urls),

    # Django API routes
    path('djangoapp/', include('djangoapp.urls')),

    # React login page
    path(route='register', view=views.registration, name='register'),
    path('login/', TemplateView.as_view(template_name='index.html')),
    path(route='logout', view=views.logout_view, name='logout'),

    path('about/', TemplateView.as_view(template_name='About.html')),
    path('contact/', TemplateView.as_view(template_name='Contact.html')),
]
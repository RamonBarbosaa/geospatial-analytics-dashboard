from django.contrib import admin
from django.urls import path
from ocorrencias.api import api # Importando nossa API Ninja

urlpatterns = [
    path('admin/', admin.site.urls), # O erro estava aqui! Era 'urls' em vez de 'label'
    path('api/', api.urls),         # Aqui registramos nossa API do Django Ninja
]
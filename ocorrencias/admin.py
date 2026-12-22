from django.contrib import admin
from .models import Municipio, Ocorrencia

@admin.register(Municipio)
class MunicipioAdmin(admin.ModelAdmin):
    list_display = ('nome', 'populacao_estimada')
    search_fields = ('nome',)

@admin.register(Ocorrencia)
class OcorrenciaAdmin(admin.ModelAdmin):
    list_display = ('tipo_crime', 'municipio', 'data_fato', 'quantidade')
    list_filter = ('tipo_crime', 'municipio', 'data_fato')
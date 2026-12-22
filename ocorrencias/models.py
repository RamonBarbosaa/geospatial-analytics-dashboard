from django.db import models

# Create your models here.
from django.db import models

class Municipio(models.Model):
    """Cidades da Paraíba (Ex: João Pessoa, Campina Grande, Patos)"""
    nome = models.CharField(max_length=100, unique=True)
    populacao_estimada = models.IntegerField(null=True, blank=True)

    def __str__(self):
        return self.nome

class Ocorrencia(models.Model):
    """Dados brutos de crimes para análise de inteligência"""
    
    CATEGORIAS = [
        ('HOMICIDIO', 'Homicídio Doloso'),
        ('ROUBO', 'Roubo'),
        ('FURTO', 'Furto'),
        ('ENTREGA_ENTORPECENTES', 'Tráfico de Drogas'),
    ]

    municipio = models.ForeignKey(Municipio, on_delete=models.CASCADE, related_name='ocorrencias')
    tipo_crime = models.CharField(max_length=50, choices=CATEGORIAS)
    data_fato = models.DateField()
    quantidade = models.IntegerField(default=1)
    
    # Metadados para auditoria (Essencial em Segurança Pública)
    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Ocorrência"
        verbose_name_plural = "Ocorrências"
        # Indexação para performance em buscas por data e tipo
        indexes = [
            models.Index(fields=['data_fato', 'tipo_crime']),
        ]

    def __str__(self):
        return f"{self.tipo_crime} em {self.municipio.nome} - {self.data_fato}"
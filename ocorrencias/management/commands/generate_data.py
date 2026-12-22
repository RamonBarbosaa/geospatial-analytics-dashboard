import random
from datetime import date, timedelta
from django.core.management.base import BaseCommand
from ocorrencias.models import Municipio, Ocorrencia

class Command(BaseCommand):
    help = 'Gera dados fictícios de ocorrências para testes de inteligência'

    def handle(self, *args, **options):
        municipios = Municipio.objects.all()
        if not municipios.exists():
            self.stdout.write(self.style.ERROR("Nenhum município encontrado. Rode 'seed_pb' primeiro."))
            return

        tipos_crime = ['HOMICIDIO', 'ROUBO', 'FURTO', 'ENTREGA_ENTORPECENTES']
        ocorrencias_para_criar = []

        self.stdout.write("Gerando 500 ocorrências aleatórias pela Paraíba...")

        for _ in range(500):
            municipio = random.choice(municipios)
            tipo = random.choice(tipos_crime)
            
            # Gera uma data aleatória nos últimos 90 dias
            data_aleatoria = date.today() - timedelta(days=random.randint(0, 90))
            
            nova_ocorrencia = Ocorrencia(
                municipio=municipio,
                tipo_crime=tipo,
                data_fato=data_aleatoria,
                quantidade=random.randint(1, 5) # Simula múltiplos registros no mesmo fato
            )
            ocorrencias_para_criar.append(nova_ocorrencia)

        # PERFORMANCE: Usando bulk_create para salvar tudo em uma única transação
        Ocorrencia.objects.bulk_create(ocorrencias_para_criar)

        self.stdout.write(self.style.SUCCESS(f'Sucesso! 500 registros inseridos para análise.'))
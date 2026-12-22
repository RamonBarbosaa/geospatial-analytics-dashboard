from django.core.management.base import BaseCommand
from ocorrencias.models import Municipio

class Command(BaseCommand):
    help = 'Popula a base com os principais municípios da Paraíba'

    def handle(self, *args, **options):
        # Lista simplificada para o MVP - No futuro podemos ler de um CSV/JSON
        municipios_pb = [
            'João Pessoa', 'Campina Grande', 'Santa Rita', 'Patos', 
            'Bayeux', 'Sousa', 'Cabedelo', 'Cajazeiras', 'Guarabira'
        ]

        self.stdout.write("Iniciando a carga de municípios...")
        
        objetos_municipios = [
            Municipio(nome=nome) for nome in municipios_pb
        ]

        # PERFORMANCE: bulk_create faz 1 INSERT no banco em vez de N
        Municipio.objects.bulk_create(objetos_municipios, ignore_conflicts=True)

        self.stdout.write(self.style.SUCCESS(f'Sucesso! {len(municipios_pb)} cidades prontas.'))
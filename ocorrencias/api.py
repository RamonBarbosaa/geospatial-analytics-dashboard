from ninja import NinjaAPI
from .models import Ocorrencia
from typing import List
from .schemas import OcorrenciaOut # Garanta que isso existe

api = NinjaAPI()

@api.get("/estatisticas", response=List[OcorrenciaOut])
def listar_ocorrencias(request):
    # O .select_related é o que traz os dados do Município junto
    return Ocorrencia.objects.select_related('municipio').all()
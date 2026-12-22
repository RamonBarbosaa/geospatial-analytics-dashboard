from ninja import Schema
from datetime import date

class MunicipioSchema(Schema):
    id: int
    nome: str

class OcorrenciaOut(Schema):
    id: int
    tipo_crime: str
    data_fato: date
    municipio: MunicipioSchema # Nested schema: mostra os dados da cidade relacionada
    quantidade: int
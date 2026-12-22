from datetime import date

from django.test import TestCase

from .models import Municipio, Ocorrencia


class EstatisticasApiTests(TestCase):
    def test_returns_empty_list_without_records(self):
        response = self.client.get("/api/estatisticas")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), [])

    def test_returns_records_with_nested_municipality(self):
        municipio = Municipio.objects.create(nome="João Pessoa", populacao_estimada=833932)
        Ocorrencia.objects.create(
            municipio=municipio,
            tipo_crime="ROUBO",
            data_fato=date(2026, 3, 1),
            quantidade=4,
        )

        response = self.client.get("/api/estatisticas")

        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(len(data), 1)
        self.assertEqual(data[0]["tipo_crime"], "ROUBO")
        self.assertEqual(data[0]["quantidade"], 4)
        self.assertEqual(data[0]["municipio"]["nome"], "João Pessoa")

# Dashboard de Análise Geoespacial

[English](README.md) · **Português**

Dashboard de dados full-stack que transforma registros de ocorrências em um mapa interativo com KPIs e gráficos de tendência. O backend é uma API em Django + Django Ninja; o frontend é em React, com mapas Leaflet e visualizações Recharts.

> **Nota sobre os dados:** todos os registros deste projeto são **sintéticos**, gerados pelos comandos de seed incluídos, apenas para demonstração. Não há dados operacionais reais nem conexão com qualquer sistema governamental.

## Funcionalidades

- **Mapa interativo** — mapa Leaflet com marcadores proporcionais ao volume de ocorrências por município.
- **Filtros dinâmicos** — selecionar um município aproxima o mapa e recalcula os KPIs em tempo real.
- **Análise de tendência** — gráficos de série temporal mensal com Recharts.
- **API tipada** — endpoint em Django Ninja com schemas Pydantic e dados do município aninhados, usando `select_related` para evitar consultas N+1.
- **Dados sintéticos** — comandos de gerenciamento para popular municípios e gerar registros fictícios para demonstrações e testes.
- **Consultas indexadas** — índice composto no banco por data + categoria para filtros analíticos.

## Tecnologias

**Backend:** Python 3.12 · Django 6 · Django Ninja · SQLite · python-decouple
**Frontend:** React 19 · Vite · Leaflet / React Leaflet · Recharts

## Estrutura do projeto

```text
core/         Configurações do projeto Django e URLs principais
ocorrencias/  App de dados: models, API Ninja, schemas, comandos de seed e testes
frontend/     Dashboard React + Vite (mapa, KPIs, gráficos)
```

## Como executar

### Backend

```bash
git clone https://github.com/RamonBarbosaa/geospatial-analytics-dashboard.git
cd geospatial-analytics-dashboard

python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

pip install -r requirements.txt
cp .env.example .env            # depois defina uma SECRET_KEY de verdade

python manage.py migrate
python manage.py seed_pb        # popula os municípios
python manage.py generate_data  # gera registros sintéticos
python manage.py runserver
```

A API fica em http://127.0.0.1:8000/api/estatisticas, com documentação interativa em http://127.0.0.1:8000/api/docs.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Acesse http://localhost:5173.

## Configuração

As configurações do backend são lidas de variáveis de ambiente (veja `.env.example`):

| Variável | Finalidade | Padrão |
| --- | --- | --- |
| `SECRET_KEY` | Chave secreta do Django | — (obrigatória) |
| `DEBUG` | Modo debug (`True`/`False`) | `False` |
| `ALLOWED_HOSTS` | Lista de hosts separados por vírgula | `localhost,127.0.0.1` |

## Testes

```bash
python manage.py test
```

## Próximos passos

- Endpoints de agregação no servidor (KPIs calculados em SQL)
- Filtros por período e categoria na API
- Camada coroplética com limites dos municípios
- Deploy com PostgreSQL/PostGIS

## Autor

**Ramon Barbosa** — desenvolvedor Python/Django focado em dados e sistemas web, no Brasil e aberto a vagas remotas.
[GitHub](https://github.com/RamonBarbosaa) · [LinkedIn](https://www.linkedin.com/in/ramon-barbosa-97b89825b)

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  LineChart, Line, CartesianGrid, AreaChart, Area 
} from 'recharts';

const COORDENADAS_PB = {
  "JOAO PESSOA": [-7.1195, -34.8450], "CAMPINA GRANDE": [-7.2247, -35.8772],
  "PATOS": [-7.0269, -37.2798], "CAJAZEIRAS": [-6.8889, -38.5567],
  "CABEDELO": [-6.9811, -34.8339], "GUARABIRA": [-6.8547, -35.4900],
  "SAPE": [-7.0964, -35.2327], "MAMANGUAPE": [-6.8386, -35.1264],
  "QUEIMADAS": [-7.3583, -35.8986], "BAYEUX": [-7.1251, -34.9325]
};

function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

function App() {
  const [estatisticas, setEstatisticas] = useState([]);
  const [cidadeSelecionada, setCidadeSelecionada] = useState("TODAS");
  const [dadosCidades, setDadosCidades] = useState([]);
  const [dadosCrimes, setDadosCrimes] = useState([]);
  const [dadosTrimestre, setDadosTrimestre] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/estatisticas')
      .then(res => res.json())
      .then(data => {
        setEstatisticas(data);
        processarDados(data, "TODAS");
      });
  }, []);

  const processarDados = (data, filtro) => {
    let filtrados = data;
    if (filtro !== "TODAS") {
      filtrados = data.filter(c => c.municipio.nome.toUpperCase() === filtro);
    }

    const cidadesMap = data.reduce((acc, c) => {
      const nome = c.municipio.nome.toUpperCase();
      acc[nome] = (acc[nome] || 0) + 1;
      return acc;
    }, {});
    setDadosCidades(Object.keys(cidadesMap).map(k => ({
      nome: k, total: cidadesMap[k], pos: COORDENADAS_PB[k] || [-7.1195, -34.8450]
    })).sort((a,b) => b.total - a.total));

    const crimesMap = filtrados.reduce((acc, c) => {
      acc[c.tipo_crime] = (acc[c.tipo_crime] || 0) + 1;
      return acc;
    }, {});
    setDadosCrimes(Object.keys(crimesMap).map(k => ({ name: k, value: crimesMap[k] })));

    const mesesMap = filtrados.reduce((acc, c) => {
      const mes = new Date(c.data_fato).toLocaleString('pt-BR', { month: 'short' }).toUpperCase();
      acc[mes] = (acc[mes] || 0) + 1;
      return acc;
    }, {});
    setDadosTrimestre(Object.keys(mesesMap).map(k => ({ mes: k, quantidade: mesesMap[k] })));
  };

  const cardStyle = {
    background: 'rgba(15, 23, 42, 0.8)',
    borderRadius: '4px',
    padding: '20px',
    border: '1px solid #1e293b',
    position: 'relative',
    overflow: 'hidden'
  };

  const headerLabel = {
    fontSize: '10px',
    letterSpacing: '2px',
    color: '#94a3b8',
    marginBottom: '5px',
    fontWeight: 'bold'
  };

  return (
    <div style={{ padding: '30px', backgroundColor: '#020617', minHeight: '100vh', color: '#22d3ee', fontFamily: "'Courier New', Courier, monospace" }}>
      
      {/* CIA TOP BAR */}
      <header style={{ borderBottom: '1px solid #1e293b', paddingBottom: '20px', marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '22px', letterSpacing: '4px', color: '#fff' }}>SYSTEM://INTEL_PB.v2</h1>
          <div style={{ display: 'flex', gap: '20px', marginTop: '5px', fontSize: '12px', color: '#4ade80' }}>
            <span>● ENCRYPTED CONNECTION</span>
            <span>LEVEL: TOP SECRET</span>
            <span>UPLINK: ACTIVE</span>
          </div>
        </div>
        
        <div style={{ textAlign: 'right' }}>
          <label style={headerLabel}>SELECIONAR ALVO:</label><br/>
          <select 
            onChange={(e) => { setCidadeSelecionada(e.target.value); processarDados(estatisticas, e.target.value); }}
            style={{ background: '#0f172a', color: '#22d3ee', border: '1px solid #22d3ee', padding: '5px', fontSize: '12px', outline: 'none' }}
          >
            <option value="TODAS">ESTADO COMPLETO</option>
            {Object.keys(COORDENADAS_PB).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </header>

      {/* DASHBOARD CONTENT */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginBottom: '15px' }}>
        <div style={cardStyle}>
          <div style={headerLabel}>TOTAL_ENTRIES</div>
          <div style={{ fontSize: '24px', color: '#fff' }}>{estatisticas.length}</div>
        </div>
        <div style={cardStyle}>
          <div style={headerLabel}>TARGET_AREA</div>
          <div style={{ fontSize: '24px', color: '#fff' }}>{cidadeSelecionada}</div>
        </div>
        <div style={cardStyle}>
          <div style={headerLabel}>THREAT_LEVEL</div>
          <div style={{ fontSize: '24px', color: '#ef4444' }}>CRITICAL</div>
        </div>
        <div style={cardStyle}>
          <div style={headerLabel}>TIME_SYNC</div>
          <div style={{ fontSize: '24px', color: '#fff' }}>{new Date().toLocaleTimeString()}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '15px' }}>
        {/* MAPA ESTILO RADAR */}
        <div style={{ ...cardStyle, padding: '0', height: '500px', border: '1px solid #22d3ee' }}>
          <MapContainer center={[-7.1195, -36.2]} zoom={8} style={{ height: '100%', width: '100%', filter: 'invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}>
            <ChangeView center={cidadeSelecionada === "TODAS" ? [-7.1195, -36.2] : COORDENADAS_PB[cidadeSelecionada]} zoom={cidadeSelecionada === "TODAS" ? 8 : 11} />
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {dadosCidades.map((c, i) => (
              <CircleMarker key={i} center={c.pos} radius={Math.sqrt(c.total) * 4} fillColor="#22d3ee" color="#22d3ee" weight={1} fillOpacity={0.3}>
                <Popup>DETECÇÃO: {c.nome} - {c.total} OCORRÊNCIAS</Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>

        {/* SIDE GRAPHS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={cardStyle}>
            <div style={headerLabel}>CRIME_DISTRIBUTION</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={dadosCrimes}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={9} />
                <Tooltip contentStyle={{background: '#020617', border: '1px solid #22d3ee'}} />
                <Bar dataKey="value" fill="#22d3ee" fillOpacity={0.7} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={cardStyle}>
            <div style={headerLabel}>TEMPORAL_ANALYSIS</div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={dadosTrimestre}>
                <defs>
                  <linearGradient id="colorQty" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="mes" stroke="#94a3b8" fontSize={9} />
                <Tooltip contentStyle={{background: '#020617', border: '1px solid #4ade80'}} />
                <Area type="monotone" dataKey="quantidade" stroke="#4ade80" fillOpacity={1} fill="url(#colorQty)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
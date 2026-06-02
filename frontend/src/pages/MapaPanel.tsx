import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";

const API = import.meta.env.VITE_API_URL;

interface Solicitud {
    id: string;
    usuario_id: string;
    categoria: string;
    descripcion: string;
    estado: string;
    idioma: string;
    tipo_ubicacion: string;
    latitud: number;
    longitud: number;
    created_at: string;
    facultad: { nombre: string } | null;
}

const COLORES: Record<string, string> = {
    Pendiente: "#f59e0b",
    "En Proceso": "#3b82f6",
    Resuelto: "#10b981",
};

const CATEGORIAS = ["Todas", "Agronomía", "Zootecnia", "Salud", "Ing. Civil"];
const ESTADOS = ["Todos", "Pendiente", "En Proceso", "Resuelto"];

export default function MapaPanel() {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [filtroCategoria, setFiltroCategoria] = useState("Todas");
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [seleccionada, setSeleccionada] = useState<Solicitud | null>(null);

  const cargar = () => {
    axios.get(`${API}/solicitudes`)
      .then(r => {
        const data = Array.isArray(r.data) ? r.data : []
        setSolicitudes(data)
      })
      .catch(console.error)
  }

  useEffect(() => {
     console.log('API URL:', import.meta.env.VITE_API_URL)
    cargar();
    const intervalo = setInterval(cargar, 30000);
    return () => clearInterval(intervalo);
  }, []);

  const filtradas = solicitudes.filter((s) => {
    const okCat =
      filtroCategoria === "Todas" || s.categoria === filtroCategoria;
    const okEst = filtroEstado === "Todos" || s.estado === filtroEstado;
    return okCat && okEst;
  });

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* ── PANEL LATERAL ── */}
      <aside
        style={{
          width: 320,
          background: "#fff",
          borderRight: "1px solid #e5e7eb",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px",
            borderBottom: "1px solid #e5e7eb",
            background: "#0f6e56",
          }}
        >
          <h1 style={{ color: "#fff", fontSize: 16, fontWeight: 600 }}>
            TransformaGob 2026
          </h1>
          <p style={{ color: "#9fe1cb", fontSize: 12, marginTop: 2 }}>
            Panel UNCP — Huancayo
          </p>
        </div>

        {/* Estadísticas */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 8,
            padding: 12,
          }}
        >
          {["Pendiente", "En Proceso", "Resuelto"].map((estado) => (
            <div
              key={estado}
              style={{
                background: "#f9fafb",
                borderRadius: 8,
                padding: "8px 4px",
                textAlign: "center",
                borderTop: `3px solid ${COLORES[estado]}`,
              }}
            >
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORES[estado],
                }}
              >
                {solicitudes.filter((s) => s.estado === estado).length}
              </div>
              <div style={{ fontSize: 9, color: "#6b7280", marginTop: 2 }}>
                {estado}
              </div>
            </div>
          ))}
        </div>

        {/* Filtros */}
        <div style={{ padding: "0 12px 12px" }}>
          <select
            value={filtroCategoria}
            onChange={(e) => setFiltroCategoria(e.target.value)}
            style={{
              width: "100%",
              padding: "6px 8px",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: 13,
              marginBottom: 6,
            }}
          >
            {CATEGORIAS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            style={{
              width: "100%",
              padding: "6px 8px",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: 13,
            }}
          >
            {ESTADOS.map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </div>

        {/* Lista de tickets */}
        <div style={{ flex: 1, overflowY: "auto", padding: "0 12px 12px" }}>
          <p style={{ fontSize: 11, color: "#9ca3af", marginBottom: 8 }}>
            {filtradas.length} solicitud{filtradas.length !== 1 ? "es" : ""}
          </p>
          {filtradas.map((s) => (
            <div
              key={s.id}
              onClick={() => setSeleccionada(s)}
              style={{
                background: seleccionada?.id === s.id ? "#e1f5ee" : "#f9fafb",
                border: `1px solid ${seleccionada?.id === s.id ? "#0f6e56" : "#e5e7eb"}`,
                borderRadius: 8,
                padding: 10,
                marginBottom: 8,
                cursor: "pointer",
                transition: "all .15s",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 600, color: "#111" }}>
                  {s.categoria}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    padding: "2px 6px",
                    borderRadius: 4,
                    fontWeight: 500,
                    background: COLORES[s.estado] + "22",
                    color: COLORES[s.estado],
                  }}
                >
                  {s.estado}
                </span>
              </div>
              <p
                style={{
                  fontSize: 11,
                  color: "#6b7280",
                  marginTop: 4,
                  lineHeight: 1.4,
                }}
              >
                {s.descripcion?.slice(0, 60)}
                {(s.descripcion?.length ?? 0) > 60 ? "..." : ""}
              </p>
              <p style={{ fontSize: 10, color: "#9ca3af", marginTop: 4 }}>
                {s.tipo_ubicacion} · {s.idioma === "qu" ? "Quechua" : "Español"}
              </p>
            </div>
          ))}
        </div>

        {/* Leyenda */}
        <div
          style={{
            padding: "10px 12px",
            borderTop: "1px solid #e5e7eb",
            background: "#f9fafb",
          }}
        >
          <p style={{ fontSize: 10, color: "#9ca3af", marginBottom: 6 }}>
            LEYENDA
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            {Object.entries(COLORES).map(([estado, color]) => (
              <div
                key={estado}
                style={{ display: "flex", alignItems: "center", gap: 4 }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: color,
                  }}
                />
                <span style={{ fontSize: 10, color: "#6b7280" }}>{estado}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* ── MAPA ── */}
      <main style={{ flex: 1, position: "relative" }}>
        <MapContainer
          center={[-12.0664, -75.2103]}
          zoom={12}
          style={{ width: "100%", height: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
          />

          {filtradas.map((s) => (
            <CircleMarker
              key={s.id}
              center={[s.latitud, s.longitud]}
              radius={seleccionada?.id === s.id ? 14 : 9}
              pathOptions={{
                color: COLORES[s.estado],
                fillColor: COLORES[s.estado],
                fillOpacity: 0.85,
                weight: 2,
              }}
              eventHandlers={{ click: () => setSeleccionada(s) }}
            >
              <Popup>
                <div style={{ minWidth: 180 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 6,
                    }}
                  >
                    <strong style={{ fontSize: 13 }}>{s.categoria}</strong>
                    <span
                      style={{
                        fontSize: 10,
                        padding: "2px 6px",
                        borderRadius: 4,
                        background: COLORES[s.estado] + "33",
                        color: COLORES[s.estado],
                        fontWeight: 600,
                      }}
                    >
                      {s.estado}
                    </span>
                  </div>
                  <p style={{ fontSize: 12, color: "#444", marginBottom: 4 }}>
                    {s.descripcion}
                  </p>
                  <p style={{ fontSize: 10, color: "#888" }}>
                    {s.usuario_id} · {s.tipo_ubicacion} ·{" "}
                    {s.idioma === "qu" ? "Quechua" : "Español"}
                  </p>
                  {s.facultad && (
                    <p
                      style={{
                        fontSize: 11,
                        color: "#0f6e56",
                        marginTop: 4,
                        fontWeight: 500,
                      }}
                    >
                      📋 {s.facultad.nombre}
                    </p>
                  )}
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </main>
    </div>
  );
}

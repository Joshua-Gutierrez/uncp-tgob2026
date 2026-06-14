import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import axios from 'axios'
import 'leaflet/dist/leaflet.css'
import {
  FiFilter, FiList, FiX, FiMapPin,
  FiUser, FiGlobe, FiChevronLeft
} from 'react-icons/fi'
import { HiOutlineAcademicCap } from 'react-icons/hi'

const API = import.meta.env.VITE_API_URL

interface Solicitud {
  id: string
  usuario_id: string
  categoria: string
  descripcion: string
  estado: string
  idioma: string
  tipo_ubicacion: string
  latitud: number | null
  longitud: number | null
  created_at: string
  facultad: { nombre: string } | null
}

const COLORES: Record<string, string> = {
  'Pendiente':  '#f59e0b',
  'En Proceso': '#3b82f6',
  'Resuelto':   '#10b981',
}

const CATEGORIAS = ['Todas', 'Agronomía', 'Zootecnia', 'Salud', 'Ing. Civil']
const ESTADOS    = ['Todos', 'Pendiente', 'En Proceso', 'Resuelto']

function FlyTo({ solicitud }: { solicitud: Solicitud | null }) {
  const map = useMap()
  useEffect(() => {
    if (solicitud?.latitud && solicitud?.longitud) {
      map.flyTo([solicitud.latitud, solicitud.longitud], 15, { duration: 1 })
    }
  }, [solicitud])
  return null
}

export default function MapaPanel() {
  const [solicitudes, setSolicitudes]         = useState<Solicitud[]>([])
  const [filtroCategoria, setFiltroCategoria] = useState('Todas')
  const [filtroEstado, setFiltroEstado]       = useState('Todos')
  const [seleccionada, setSeleccionada]       = useState<Solicitud | null>(null)
  const [sidebarOpen, setSidebarOpen]         = useState(true)
  const [showFiltros, setShowFiltros]         = useState(false)
  const [isMobile, setIsMobile]               = useState(window.innerWidth <= 768)
  const [vistaMovil, setVistaMovil]           = useState<'mapa' | 'lista'>('mapa')

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const cargar = () => {
    axios.get(`${API}/solicitudes`)
      .then(r => setSolicitudes(Array.isArray(r.data) ? r.data : []))
      .catch(console.error)
  }

  useEffect(() => {
    cargar()
    const i = setInterval(cargar, 30000)
    return () => clearInterval(i)
  }, [])

  const filtradas = solicitudes.filter(s => {
    const okCat = filtroCategoria === 'Todas' || s.categoria === filtroCategoria
    const okEst = filtroEstado   === 'Todos'  || s.estado    === filtroEstado
    return okCat && okEst
  })

  const conCoordenadas = filtradas.filter(
    s => s.latitud != null && s.longitud != null &&
         !isNaN(Number(s.latitud)) && !isNaN(Number(s.longitud))
  )

  const handleSeleccionar = (s: Solicitud) => {
    setSeleccionada(s)
    if (isMobile) setVistaMovil('mapa')
  }

  const SidebarContent = () => (
    <div style={{
      width: isMobile ? '100%' : 300,
      minWidth: isMobile ? '100%' : 300,
      background: '#fff',
      borderRight: isMobile ? 'none' : '1px solid #e5e7eb',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      height: '100%',
    }}>
      {/* Header */}
      <div style={{
        padding: '14px 16px',
        background: 'linear-gradient(135deg, #0a5c47 0%, #0f6e56 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: 'rgba(255,255,255,.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <HiOutlineAcademicCap size={16} color="#fff" />
          </div>
          <div>
            <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Solicitudes</div>
            <div style={{ color: '#9fe1cb', fontSize: 10 }}>Panel UNCP — Huancayo</div>
          </div>
        </div>
        {!isMobile && (
          <button
            onClick={() => setSidebarOpen(false)}
            style={{ background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 6, padding: 5, color: '#fff', cursor: 'pointer', display: 'flex' }}
          >
            <FiChevronLeft size={15} />
          </button>
        )}
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, padding: '12px 12px 8px', flexShrink: 0 }}>
        {['Pendiente', 'En Proceso', 'Resuelto'].map(estado => (
          <div
            key={estado}
            onClick={() => setFiltroEstado(filtroEstado === estado ? 'Todos' : estado)}
            style={{
              background: filtroEstado === estado ? COLORES[estado] + '18' : '#f9fafb',
              borderRadius: 10, padding: '8px 4px', textAlign: 'center',
              borderTop: `3px solid ${COLORES[estado]}`,
              cursor: 'pointer', transition: 'all .15s',
              border: filtroEstado === estado ? `1px solid ${COLORES[estado]}44` : '1px solid transparent',
              borderTopColor: COLORES[estado],
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, color: COLORES[estado] }}>
              {solicitudes.filter(s => s.estado === estado).length}
            </div>
            <div style={{ fontSize: 9, color: '#6b7280', marginTop: 1, lineHeight: 1.3 }}>{estado}</div>
          </div>
        ))}
      </div>

      {/* Barra de búsqueda + filtros */}
      <div style={{ padding: '0 12px 10px', flexShrink: 0 }}>
        <button
          onClick={() => setShowFiltros(!showFiltros)}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: showFiltros ? '#e1f5ee' : '#f9fafb',
            border: `1px solid ${showFiltros ? '#0f6e56' : '#e5e7eb'}`,
            borderRadius: 8, padding: '7px 12px',
            fontSize: 12, color: showFiltros ? '#0f6e56' : '#374151',
            cursor: 'pointer', width: '100%', fontWeight: 500,
          }}
        >
          <FiFilter size={13} />
          Filtrar solicitudes
          {(filtroCategoria !== 'Todas' || filtroEstado !== 'Todos') && (
            <span style={{
              marginLeft: 'auto', background: '#0f6e56',
              color: '#fff', borderRadius: 10, padding: '1px 8px', fontSize: 10
            }}>
              activo
            </span>
          )}
        </button>

        {showFiltros && (
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <select
              value={filtroCategoria}
              onChange={e => setFiltroCategoria(e.target.value)}
              style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 12, background: '#fff' }}
            >
              {CATEGORIAS.map(c => <option key={c}>{c}</option>)}
            </select>
            <select
              value={filtroEstado}
              onChange={e => setFiltroEstado(e.target.value)}
              style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 12, background: '#fff' }}
            >
              {ESTADOS.map(e => <option key={e}>{e}</option>)}
            </select>
            {(filtroCategoria !== 'Todas' || filtroEstado !== 'Todos') && (
              <button
                onClick={() => { setFiltroCategoria('Todas'); setFiltroEstado('Todos') }}
                style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'transparent', border: 'none', color: '#ef4444', fontSize: 11, cursor: 'pointer' }}
              >
                <FiX size={11} /> Limpiar filtros
              </button>
            )}
          </div>
        )}
      </div>

      {/* Lista */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 12px 12px' }}>
        <p style={{ fontSize: 11, color: '#9ca3af', marginBottom: 8, fontWeight: 500 }}>
          {filtradas.length} solicitud{filtradas.length !== 1 ? 'es' : ''} encontradas
        </p>
        {filtradas.map(s => (
          <div
            key={s.id}
            onClick={() => handleSeleccionar(s)}
            style={{
              background: seleccionada?.id === s.id ? '#e1f5ee' : '#fff',
              border: `1px solid ${seleccionada?.id === s.id ? '#0f6e56' : '#f0f0f0'}`,
              borderRadius: 10, padding: '10px 12px', marginBottom: 8,
              cursor: 'pointer', transition: 'all .15s',
              boxShadow: seleccionada?.id === s.id ? '0 2px 8px rgba(15,110,86,.15)' : '0 1px 3px rgba(0,0,0,.06)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#111' }}>{s.categoria}</span>
              <span style={{
                fontSize: 10, padding: '2px 8px', borderRadius: 10, fontWeight: 500,
                background: COLORES[s.estado] + '22', color: COLORES[s.estado],
              }}>
                {s.estado}
              </span>
            </div>
            <p style={{ fontSize: 11, color: '#6b7280', marginBottom: 6, lineHeight: 1.4 }}>
              {s.descripcion?.slice(0, 60)}{(s.descripcion?.length ?? 0) > 60 ? '...' : ''}
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: '#9ca3af' }}>
                <FiMapPin size={10} />{s.tipo_ubicacion}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: '#9ca3af' }}>
                <FiGlobe size={10} />{s.idioma === 'qu' ? 'Quechua' : 'Español'}
              </span>
            </div>
            {s.facultad && (
              <div style={{ marginTop: 5, fontSize: 10, color: '#0f6e56', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
                <HiOutlineAcademicCap size={11} />
                {s.facultad.nombre}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Leyenda */}
      <div style={{ padding: '10px 14px', borderTop: '1px solid #f0f0f0', background: '#fafafa', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <span style={{ fontSize: 10, color: '#9ca3af', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.04em' }}>Leyenda</span>
          {Object.entries(COLORES).map(([estado, color]) => (
            <div key={estado} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
              <span style={{ fontSize: 10, color: '#6b7280' }}>{estado}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const MapaContent = () => (
    <div style={{ flex: 1, position: 'relative', height: '100%' }}>
      {/* Botón para reabrir sidebar */}
      {!isMobile && !sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          style={{
            position: 'absolute', top: 12, left: 12, zIndex: 500,
            background: '#fff', border: '1px solid #e5e7eb',
            borderRadius: 10, padding: '8px 14px',
            display: 'flex', alignItems: 'center', gap: 6,
            fontSize: 12, color: '#374151', cursor: 'pointer',
            boxShadow: '0 2px 12px rgba(0,0,0,.12)',
            fontWeight: 500,
          }}
        >
          <FiList size={14} />
          Ver solicitudes ({filtradas.length})
        </button>
      )}

      <MapContainer
        center={[-12.0664, -75.2103]}
        zoom={12}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
        />
        <FlyTo solicitud={seleccionada} />

        {conCoordenadas.map(s => (
          <CircleMarker
            key={s.id}
            center={[Number(s.latitud), Number(s.longitud)]}
            radius={seleccionada?.id === s.id ? 14 : 9}
            pathOptions={{
              color: COLORES[s.estado] ?? '#888',
              fillColor: COLORES[s.estado] ?? '#888',
              fillOpacity: 0.85,
              weight: seleccionada?.id === s.id ? 3 : 2,
            }}
            eventHandlers={{ click: () => handleSeleccionar(s) }}
          >
            <Popup>
              <div style={{ minWidth: 190 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <strong style={{ fontSize: 13, color: '#111' }}>{s.categoria}</strong>
                  <span style={{
                    fontSize: 10, padding: '2px 8px', borderRadius: 10,
                    background: (COLORES[s.estado] ?? '#888') + '22',
                    color: COLORES[s.estado] ?? '#888', fontWeight: 600,
                  }}>
                    {s.estado}
                  </span>
                </div>
                <p style={{ fontSize: 12, color: '#555', marginBottom: 8, lineHeight: 1.5 }}>{s.descripcion}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#888' }}>
                    <FiUser size={11} /> {s.usuario_id}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#888' }}>
                    <FiMapPin size={11} /> {s.tipo_ubicacion}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#888' }}>
                    <FiGlobe size={11} /> {s.idioma === 'qu' ? 'Quechua' : 'Español'}
                  </span>
                </div>
                {s.facultad && (
                  <div style={{ marginTop: 8, padding: '6px 8px', background: '#e1f5ee', borderRadius: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                    <HiOutlineAcademicCap size={12} color="#0f6e56" />
                    <span style={{ fontSize: 11, color: '#0f6e56', fontWeight: 500 }}>{s.facultad.nombre}</span>
                  </div>
                )}
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )

  // Layout móvil
  if (isMobile) {
    return (
      <div style={{ height: 'calc(100vh - 56px)', display: 'flex', flexDirection: 'column' }}>
        {/* Toggle mapa/lista */}
        <div style={{ display: 'flex', background: '#fff', borderBottom: '1px solid #e5e7eb', flexShrink: 0 }}>
          <button
            onClick={() => setVistaMovil('mapa')}
            style={{
              flex: 1, padding: '11px 0', border: 'none', cursor: 'pointer',
              background: vistaMovil === 'mapa' ? '#0f6e56' : '#fff',
              color: vistaMovil === 'mapa' ? '#fff' : '#374151',
              fontSize: 13, fontWeight: 500,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              borderBottom: vistaMovil === 'mapa' ? '2px solid #9fe1cb' : '2px solid transparent',
            }}
          >
            <FiMapPin size={14} /> Mapa
          </button>
          <button
            onClick={() => setVistaMovil('lista')}
            style={{
              flex: 1, padding: '11px 0', border: 'none', cursor: 'pointer',
              background: vistaMovil === 'lista' ? '#0f6e56' : '#fff',
              color: vistaMovil === 'lista' ? '#fff' : '#374151',
              fontSize: 13, fontWeight: 500,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              borderBottom: vistaMovil === 'lista' ? '2px solid #9fe1cb' : '2px solid transparent',
            }}
          >
            <FiList size={14} /> Lista ({filtradas.length})
          </button>
        </div>

        <div style={{ flex: 1, overflow: 'hidden' }}>
          {vistaMovil === 'mapa' ? <MapaContent /> : <SidebarContent />}
        </div>
      </div>
    )
  }

  // Layout escritorio
  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 56px)', overflow: 'hidden' }}>
      {sidebarOpen && <SidebarContent />}
      <MapaContent />
    </div>
  )
}
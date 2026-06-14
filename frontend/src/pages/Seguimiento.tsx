import { useState, type JSX } from 'react'
import axios from 'axios'
import {
    FiSearch, FiCheckCircle, FiClock, FiRefreshCw,
    FiMapPin, FiGlobe, FiTag, FiAlertCircle,
    FiMessageSquare, FiUser
} from 'react-icons/fi'
import { HiOutlineAcademicCap } from 'react-icons/hi'
import { useNavigate } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL

interface Solicitud {
    id: string
    usuario_id: string
    categoria: string
    descripcion: string
    estado: string
    idioma: string
    tipo_ubicacion: string
    ubicacion_texto: string | null
    latitud: number | null
    longitud: number | null
    created_at: string
    facultad: { nombre: string; email: string } | null
}

const COLORES: Record<string, string> = {
    'Pendiente':  '#f59e0b',
    'En Proceso': '#3b82f6',
    'Resuelto':   '#10b981',
}

const ICONOS_ESTADO: Record<string, JSX.Element> = {
    'Pendiente':  <FiClock size={14} />,
    'En Proceso': <FiRefreshCw size={14} />,
    'Resuelto':   <FiCheckCircle size={14} />,
}

export default function Seguimiento() {
    const navigate = useNavigate()
    const [codigo, setCodigo]       = useState('')
    const [resultado, setResultado] = useState<Solicitud | null>(null)
    const [cargando, setCargando]   = useState(false)
    const [error, setError]         = useState('')
    const [buscado, setBuscado]     = useState(false)

    const buscar = async () => {
        if (!codigo.trim()) return
        setCargando(true)
        setError('')
        setResultado(null)
        setBuscado(true)

        try {
        const res = await axios.get(`${API}/solicitudes`)
        const todas: Solicitud[] = Array.isArray(res.data) ? res.data : []
        const encontrada = todas.find(s =>
            s.id.toUpperCase().startsWith(codigo.trim().toUpperCase()) ||
            s.id.toUpperCase().includes(codigo.trim().toUpperCase())
        )
        if (encontrada) {
            setResultado(encontrada)
        } else {
            setError('No se encontró ninguna solicitud con ese código. Verifica que el código sea correcto.')
        }
        } catch {
        setError('Error al consultar. Verifica tu conexión e intenta de nuevo.')
        } finally {
        setCargando(false)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') buscar()
    }

    const pasoTimeline = (estado: string) => {
        const pasos = [
        { key: 'recibida',   label: 'Solicitud recibida',         sub: 'Registrada en el sistema' },
        { key: 'revision',   label: 'En revisión — Proyección Social', sub: 'Clasificación y derivación' },
        { key: 'proceso',    label: 'Adoptada por facultad',       sub: 'Equipo asignado' },
        { key: 'resuelta',   label: 'Atención completada',         sub: 'Solicitud resuelta' },
        ]

        const activo = estado === 'Pendiente' ? 1
                    : estado === 'En Proceso' ? 2
                    : 3

        return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {pasos.map((p, i) => {
            const done    = i < activo
            const current = i === activo
            const pending = i > activo

            return (
                <div key={p.key}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                        width: 32, height: 32, borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: done ? '#e1f5ee' : current ? '#dbeafe' : '#f3f4f6',
                        border: `2px solid ${done ? '#10b981' : current ? '#3b82f6' : '#e5e7eb'}`,
                        flexShrink: 0,
                    }}>
                        {done
                        ? <FiCheckCircle size={15} color="#10b981" />
                        : current
                        ? <FiRefreshCw size={15} color="#3b82f6" />
                        : <FiClock size={15} color="#d1d5db" />
                        }
                    </div>
                    {i < pasos.length - 1 && (
                        <div style={{ width: 2, height: 32, background: done ? '#10b981' : '#e5e7eb', margin: '2px 0' }} />
                    )}
                    </div>
                    <div style={{ paddingBottom: i < pasos.length - 1 ? 8 : 0, paddingTop: 4 }}>
                    <div style={{
                        fontSize: 13, fontWeight: current ? 600 : 500,
                        color: done ? '#065f46' : current ? '#1d4ed8' : '#9ca3af',
                    }}>
                        {p.label}
                    </div>
                    <div style={{ fontSize: 11, color: pending ? '#d1d5db' : '#6b7280', marginTop: 1 }}>
                        {p.sub}
                    </div>
                    </div>
                </div>
                </div>
            )
            })}
        </div>
        )
    }

    return (
        <div style={{ fontFamily: 'Segoe UI, sans-serif', color: '#1a1a1a', background: '#f9fafb', minHeight: '100vh' }}>

        {/* Hero */}
        <section style={{
            background: 'linear-gradient(135deg, #0a5c47 0%, #0f6e56 100%)',
            padding: '48px 24px',
            textAlign: 'center',
        }}>
            <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)',
                borderRadius: 20, padding: '5px 14px', marginBottom: 16,
            }}>
                <FiSearch size={13} color="#9fe1cb" />
                <span style={{ fontSize: 12, color: '#9fe1cb', fontWeight: 500 }}>Seguimiento de solicitud</span>
            </div>
            <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: '#fff', marginBottom: 12 }}>
                ¿Cómo va tu solicitud?
            </h1>
            <p style={{ fontSize: 'clamp(13px, 2vw, 15px)', color: 'rgba(255,255,255,.8)', lineHeight: 1.7, marginBottom: 28 }}>
                Ingresa el código de ticket que recibiste al registrar tu solicitud.
                Consulta el estado en tiempo real sin acudir presencialmente.
            </p>

            {/* Buscador */}
            <div style={{
                display: 'flex', gap: 8,
                background: '#fff', borderRadius: 14, padding: '8px 8px 8px 16px',
                maxWidth: 480, margin: '0 auto',
                boxShadow: '0 4px 20px rgba(0,0,0,.15)',
            }}>
                <input
                value={codigo}
                onChange={e => setCodigo(e.target.value.toUpperCase())}
                onKeyDown={handleKeyDown}
                placeholder="Ej: 930516B0"
                style={{
                    flex: 1, border: 'none', outline: 'none',
                    fontSize: 15, color: '#374151', fontFamily: 'monospace',
                    background: 'transparent', letterSpacing: '.05em',
                }}
                />
                <button
                onClick={buscar}
                disabled={cargando || !codigo.trim()}
                style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '10px 20px', borderRadius: 10,
                    background: codigo.trim() ? '#0f6e56' : '#d1d5db',
                    color: '#fff', fontSize: 13, fontWeight: 600,
                    border: 'none', cursor: codigo.trim() ? 'pointer' : 'default',
                    transition: 'background .15s',
                }}
                >
                {cargando ? <FiRefreshCw size={15} /> : <FiSearch size={15} />}
                {cargando ? 'Buscando...' : 'Consultar'}
                </button>
            </div>
            </div>
        </section>

        {/* Resultado */}
        <section style={{ padding: '32px 24px 48px', maxWidth: 760, margin: '0 auto' }}>

            {/* Error */}
            {error && (
            <div style={{
                background: '#fee2e2', border: '1px solid #fca5a5',
                borderRadius: 12, padding: '16px 20px',
                display: 'flex', gap: 12, alignItems: 'flex-start',
            }}>
                <FiAlertCircle size={18} color="#dc2626" style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#991b1b', marginBottom: 4 }}>
                    Solicitud no encontrada
                </div>
                <div style={{ fontSize: 12, color: '#7f1d1d', lineHeight: 1.6 }}>{error}</div>
                <button
                    onClick={() => navigate('/bot')}
                    style={{
                    marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '7px 14px', borderRadius: 8,
                    background: '#dc2626', color: '#fff',
                    fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer',
                    }}
                >
                    <FiMessageSquare size={12} />
                    Crear nueva solicitud
                </button>
                </div>
            </div>
            )}

            {/* Resultado encontrado */}
            {resultado && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

                {/* Card principal */}
                <div style={{
                background: '#fff', borderRadius: 16, padding: '22px 24px',
                border: `1px solid ${COLORES[resultado.estado]}44`,
                boxShadow: `0 4px 20px ${COLORES[resultado.estado]}18`,
                }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
                    <div>
                    <div style={{ fontSize: 11, color: '#9ca3af', fontFamily: 'monospace', marginBottom: 4 }}>
                        TICKET #{resultado.id.slice(0, 8).toUpperCase()}
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: '#111' }}>{resultado.categoria}</div>
                    <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
                        {new Date(resultado.created_at).toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </div>
                    </div>
                    <div style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '8px 16px', borderRadius: 20,
                    background: COLORES[resultado.estado] + '18',
                    border: `1px solid ${COLORES[resultado.estado]}44`,
                    color: COLORES[resultado.estado], fontWeight: 600, fontSize: 13,
                    }}>
                    {ICONOS_ESTADO[resultado.estado]}
                    {resultado.estado}
                    </div>
                </div>

                <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 16, padding: '12px 14px', background: '#f9fafb', borderRadius: 8 }}>
                    {resultado.descripcion}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6b7280' }}>
                    <FiTag size={12} color="#0f6e56" /> {resultado.categoria}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6b7280' }}>
                    <FiGlobe size={12} color="#0f6e56" /> {resultado.idioma === 'qu' ? 'Quechua' : 'Español'}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6b7280' }}>
                    <FiMapPin size={12} color="#0f6e56" /> {resultado.tipo_ubicacion}
                    {resultado.ubicacion_texto && ` — ${resultado.ubicacion_texto}`}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6b7280' }}>
                    <FiUser size={12} color="#0f6e56" /> {resultado.usuario_id}
                    </span>
                </div>

                {resultado.facultad && (
                    <div style={{
                    marginTop: 14, padding: '10px 14px',
                    background: '#e1f5ee', borderRadius: 10,
                    display: 'flex', alignItems: 'center', gap: 8,
                    }}>
                    <HiOutlineAcademicCap size={16} color="#0f6e56" />
                    <div>
                        <div style={{ fontSize: 11, color: '#065f46', fontWeight: 600 }}>Facultad asignada</div>
                        <div style={{ fontSize: 13, color: '#0f6e56', fontWeight: 500 }}>{resultado.facultad.nombre}</div>
                        {resultado.facultad.email && (
                        <a href={`mailto:${resultado.facultad.email}`} style={{ fontSize: 11, color: '#065f46' }}>
                            {resultado.facultad.email}
                        </a>
                        )}
                    </div>
                    </div>
                )}
                </div>

                {/* Timeline */}
                <div style={{
                background: '#fff', borderRadius: 16, padding: '22px 24px',
                border: '1px solid #e5e7eb',
                }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#111', marginBottom: 20 }}>
                    Estado del trámite
                </div>
                {pasoTimeline(resultado.estado)}
                </div>

                {/* Acciones */}
                <div style={{
                background: '#fff', borderRadius: 16, padding: '18px 24px',
                border: '1px solid #e5e7eb',
                display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between',
                }}>
                <div style={{ fontSize: 12, color: '#6b7280' }}>
                    ¿Tienes otra necesidad en tu comunidad?
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                    onClick={() => { setResultado(null); setCodigo(''); setBuscado(false) }}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 5,
                        padding: '8px 14px', borderRadius: 8,
                        background: '#f9fafb', border: '1px solid #e5e7eb',
                        color: '#374151', fontSize: 12, cursor: 'pointer',
                    }}
                    >
                    <FiSearch size={13} /> Nueva consulta
                    </button>
                    <button
                    onClick={() => navigate('/bot')}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 5,
                        padding: '8px 14px', borderRadius: 8,
                        background: '#0f6e56', color: '#fff',
                        fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer',
                    }}
                    >
                    <FiMessageSquare size={13} /> Nueva solicitud
                    </button>
                </div>
                </div>
            </div>
            )}

            {/* Estado inicial sin búsqueda */}
            {!buscado && !resultado && !error && (
            <div style={{ textAlign: 'center', padding: '48px 24px', color: '#9ca3af' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <FiSearch size={28} color="#d1d5db" />
                </div>
                <div style={{ fontSize: 15, fontWeight: 500, color: '#6b7280', marginBottom: 6 }}>
                Ingresa tu código de ticket
                </div>
                <div style={{ fontSize: 13, color: '#9ca3af', lineHeight: 1.6 }}>
                El código lo recibiste al enviar tu solicitud a través del bot.<br />
                Tiene el formato: <span style={{ fontFamily: 'monospace', background: '#f3f4f6', padding: '2px 8px', borderRadius: 4 }}>930516B0</span>
                </div>
            </div>
            )}
        </section>
        </div>
    )
}
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    FiCheckCircle, FiAlertCircle, FiArrowRight,
    FiMessageSquare, FiUsers, FiClock, FiFileText,
    FiLayers, FiTarget
} from 'react-icons/fi'
import {
    HiOutlineAcademicCap, HiOutlineOfficeBuilding
} from 'react-icons/hi'
import { MdOutlineAgriculture } from 'react-icons/md'
import { GiCow, GiWheat } from 'react-icons/gi'
import { FaBalanceScale } from 'react-icons/fa'

const servicios = [
    {
    icono: <GiWheat size={22} color="#0f6e56" />,
    categoria: 'Agronomía',
    facultad: 'Facultad de Agronomía',
    ejemplos: ['Plagas en cultivos de papa o maíz', 'Suelos erosionados o degradados', 'Técnicas de riego tecnificado', 'Manejo de cultivos andinos (quinua, kiwicha)'],
    tipo: 'monovalente',
    },
    {
        icono: <GiCow size={22} color="#0f6e56" />,
        categoria: 'Zootecnia',
        facultad: 'Facultad de Zootecnia',
        ejemplos: ['Enfermedades en ganado vacuno u ovino', 'Crianza tecnificada de cuyes o truchas', 'Vacunación y sanidad animal', 'Mejoramiento genético de animales'],
        tipo: 'monovalente',
    },
    {
        icono: <FiTarget size={22} color="#0f6e56" />,
        categoria: 'Salud',
        facultad: 'Fac. Medicina y Enfermería',
        ejemplos: ['Brigadas médicas para comunidades alejadas', 'Campañas de vacunación', 'Control prenatal y salud materno-infantil', 'Casos de desnutrición infantil'],
        tipo: 'monovalente',
    },
    {
        icono: <HiOutlineOfficeBuilding size={22} color="#0f6e56" />,
        categoria: 'Ingeniería Civil',
        facultad: 'Facultad de Ing. Civil',
        ejemplos: ['Puentes o caminos deteriorados', 'Canales de irrigación obstruidos', 'Grietas en edificaciones escolares', 'Evaluación de infraestructura comunal'],
        tipo: 'monovalente',
    },
    {
        icono: <HiOutlineAcademicCap size={22} color="#0f6e56" />,
        categoria: 'Educación',
        facultad: 'Facultad de Educación',
        ejemplos: ['Capacitación docente comunitaria', 'Programas de alfabetización', 'Refuerzo escolar en zonas rurales'],
        tipo: 'monovalente',
    },
    {
        icono: <FaBalanceScale size={22} color="#0f6e56" />,
        categoria: 'Derecho',
        facultad: 'Facultad de Derecho',
        ejemplos: ['Asesoría legal para comunidades campesinas', 'Orientación sobre derechos territoriales', 'Conflictos de tierras o propiedad comunal'],
        tipo: 'monovalente',
    },
    {
        icono: <FiLayers size={22} color="#0f6e56" />,
        categoria: 'Multidisciplinario',
        facultad: 'Varias facultades',
        ejemplos: ['Desarrollo integral de comunidad rural', 'Proyectos productivos que combinan salud + agronomía', 'Planes de desarrollo local sostenible'],
        tipo: 'polivalente',
    },
    ]

    const pasos = [
    {
        numero: '01',
        icono: <FiMessageSquare size={20} color="#0f6e56" />,
        titulo: 'Describe tu necesidad',
        desc: 'A través del bot de orientación, describe el problema de tu comunidad en Español o Quechua. No necesitas preparar documentos previos.',
    },
    {
        numero: '02',
        icono: <FiTarget size={20} color="#0f6e56" />,
        titulo: 'Clasificación automática',
        desc: 'El sistema identifica si tu solicitud es monovalente (una facultad) o polivalente (varias facultades) y la dirige al área correcta.',
    },
    {
        numero: '03',
        icono: <HiOutlineAcademicCap size={20} color="#0f6e56" />,
        titulo: 'La UNCP evalúa y adopta',
        desc: 'La Unidad de Proyección Social verifica plazos institucionales y deriva a la(s) facultad(es) correspondiente(s) para evaluación técnica.',
    },
    {
        numero: '04',
        icono: <FiCheckCircle size={20} color="#0f6e56" />,
        titulo: 'Seguimiento en tiempo real',
        desc: 'Con tu código de ticket, puedes ver el estado de tu solicitud: Pendiente → En Proceso → Resuelto. Sin necesidad de acudir presencialmente.',
    },
]

export default function Orientacion() {
    const navigate = useNavigate()
    const [categoriaActiva, setCategoriaActiva] = useState<string | null>(null)

    return (
        <div style={{ fontFamily: 'Segoe UI, sans-serif', color: '#1a1a1a', background: '#f9fafb', minHeight: '100vh' }}>

        {/* Hero */}
        <section style={{
            background: 'linear-gradient(135deg, #0a5c47 0%, #0f6e56 100%)',
            padding: '48px 24px',
            textAlign: 'center',
        }}>
            <div style={{ maxWidth: 640, margin: '0 auto' }}>
            <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)',
                borderRadius: 20, padding: '5px 14px', marginBottom: 16,
            }}>
                <FiFileText size={13} color="#9fe1cb" />
                <span style={{ fontSize: 12, color: '#9fe1cb', fontWeight: 500 }}>Guía de orientación ciudadana</span>
            </div>
            <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: '#fff', marginBottom: 12, lineHeight: 1.2 }}>
                ¿Qué puedes solicitar a la UNCP?
            </h1>
            <p style={{ fontSize: 'clamp(13px, 2vw, 16px)', color: 'rgba(255,255,255,.8)', lineHeight: 1.7, marginBottom: 28 }}>
                La Universidad Nacional del Centro del Perú ofrece proyección social gratuita
                para comunidades rurales y urbanas de Huancayo. Conoce los servicios disponibles
                y cómo iniciar tu solicitud sin acudir presencialmente.
            </p>
            <button
                onClick={() => navigate('/bot')}
                style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '12px 28px', borderRadius: 12,
                background: '#fff', color: '#0f6e56',
                fontSize: 14, fontWeight: 700, border: 'none', cursor: 'pointer',
                }}
            >
                <FiMessageSquare size={16} />
                Iniciar mi solicitud ahora
            </button>
            </div>
        </section>

        {/* Alerta de plazos */}
        <section style={{ padding: '20px 24px 0', maxWidth: 900, margin: '0 auto' }}>
            <div style={{
            background: '#fef9c3', border: '1px solid #fde68a',
            borderRadius: 12, padding: '14px 18px',
            display: 'flex', gap: 12, alignItems: 'flex-start',
            }}>
            <FiAlertCircle size={18} color="#d97706" style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#92400e', marginBottom: 3 }}>
                Importante: La UNCP tiene plazos institucionales
                </div>
                <div style={{ fontSize: 12, color: '#78350f', lineHeight: 1.6 }}>
                Las solicitudes ingresan durante el semestre académico activo. Si tu solicitud llega fuera del plazo establecido,
                será registrada y atendida en el siguiente periodo. El sistema te notificará el estado de tu trámite en todo momento.
                </div>
            </div>
            </div>
        </section>

        {/* Tipos de solicitud */}
        <section style={{ padding: '40px 24px 24px', maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111', marginBottom: 6 }}>
            Tipos de solicitud
            </h2>
            <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 20 }}>
            La Unidad de Proyección Social clasifica cada solicitud según la complejidad y las áreas involucradas.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
            <div style={{
                background: '#fff', borderRadius: 14, padding: '20px 22px',
                border: '1px solid #e5e7eb',
                boxShadow: '0 2px 8px rgba(0,0,0,.05)',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#e1f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FiTarget size={18} color="#0f6e56" />
                </div>
                <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>Solicitud Monovalente</div>
                    <div style={{ fontSize: 11, color: '#9ca3af' }}>Una sola facultad</div>
                </div>
                </div>
                <p style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.6 }}>
                Cuando la necesidad de tu comunidad corresponde a una única área de especialidad.
                Por ejemplo: problemas de cultivos → Facultad de Agronomía.
                </p>
                <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['Agronomía', 'Zootecnia', 'Salud', 'Ing. Civil'].map(t => (
                    <span key={t} style={{ fontSize: 10, padding: '3px 8px', borderRadius: 6, background: '#e1f5ee', color: '#0f6e56', fontWeight: 500 }}>{t}</span>
                ))}
                </div>
            </div>

            <div style={{
                background: '#fff', borderRadius: 14, padding: '20px 22px',
                border: '1px solid #e5e7eb',
                boxShadow: '0 2px 8px rgba(0,0,0,.05)',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#ede9fe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FiLayers size={18} color="#7c3aed" />
                </div>
                <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>Solicitud Polivalente</div>
                    <div style={{ fontSize: 11, color: '#9ca3af' }}>Varias facultades articuladas</div>
                </div>
                </div>
                <p style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.6 }}>
                Cuando la necesidad requiere intervención de múltiples especialidades.
                Por ejemplo: desarrollo productivo integral que combina agronomía + salud + ingeniería.
                </p>
                <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['Multidisciplinario', 'Desarrollo integral', 'Proyectos complejos'].map(t => (
                    <span key={t} style={{ fontSize: 10, padding: '3px 8px', borderRadius: 6, background: '#ede9fe', color: '#7c3aed', fontWeight: 500 }}>{t}</span>
                ))}
                </div>
            </div>
            </div>
        </section>

        {/* Servicios por categoría */}
        <section style={{ padding: '0 24px 40px', maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111', marginBottom: 6 }}>
            Servicios disponibles por área
            </h2>
            <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 20 }}>
            Haz clic en cada área para ver ejemplos de solicitudes que puedes presentar.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {servicios.map((s, i) => (
                <div
                key={i}
                style={{
                    background: '#fff', borderRadius: 12,
                    border: `1px solid ${categoriaActiva === s.categoria ? '#0f6e56' : '#e5e7eb'}`,
                    overflow: 'hidden', transition: 'all .2s',
                    boxShadow: categoriaActiva === s.categoria ? '0 4px 16px rgba(15,110,86,.12)' : '0 1px 4px rgba(0,0,0,.05)',
                }}
                >
                <button
                    onClick={() => setCategoriaActiva(categoriaActiva === s.categoria ? null : s.categoria)}
                    style={{
                    width: '100%', padding: '16px 20px',
                    display: 'flex', alignItems: 'center', gap: 14,
                    background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
                    }}
                >
                    <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: s.tipo === 'polivalente' ? '#ede9fe' : '#e1f5ee',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                    {s.icono}
                    </div>
                    <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{s.categoria}</div>
                    <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>{s.facultad}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{
                        fontSize: 10, padding: '3px 8px', borderRadius: 6, fontWeight: 500,
                        background: s.tipo === 'polivalente' ? '#ede9fe' : '#e1f5ee',
                        color: s.tipo === 'polivalente' ? '#7c3aed' : '#0f6e56',
                    }}>
                        {s.tipo}
                    </span>
                    <FiArrowRight
                        size={16}
                        color="#9ca3af"
                        style={{ transform: categoriaActiva === s.categoria ? 'rotate(90deg)' : 'none', transition: 'transform .2s' }}
                    />
                    </div>
                </button>

                {categoriaActiva === s.categoria && (
                    <div style={{ padding: '0 20px 18px', borderTop: '1px solid #f0f0f0' }}>
                    <p style={{ fontSize: 12, color: '#6b7280', margin: '12px 0 10px' }}>
                        Ejemplos de solicitudes que puedes presentar:
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {s.ejemplos.map((e, j) => (
                        <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                            <FiCheckCircle size={13} color="#0f6e56" style={{ flexShrink: 0, marginTop: 2 }} />
                            <span style={{ fontSize: 12, color: '#374151', lineHeight: 1.5 }}>{e}</span>
                        </div>
                        ))}
                    </div>
                    <button
                        onClick={() => navigate('/bot')}
                        style={{
                        marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 6,
                        padding: '8px 16px', borderRadius: 8,
                        background: '#0f6e56', color: '#fff',
                        fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer',
                        }}
                    >
                        <FiMessageSquare size={13} />
                        Solicitar apoyo en {s.categoria}
                    </button>
                    </div>
                )}
                </div>
            ))}
            </div>
        </section>

        {/* Cómo funciona el proceso */}
        <section style={{ padding: '40px 24px', background: '#fff' }}>
            <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111', marginBottom: 6, textAlign: 'center' }}>
                ¿Cómo funciona el proceso?
            </h2>
            <p style={{ fontSize: 13, color: '#6b7280', textAlign: 'center', marginBottom: 32 }}>
                Tu solicitud sigue un flujo institucional claro y trazable
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                {pasos.map((p, i) => (
                <div key={i} style={{ position: 'relative' }}>
                    <div style={{
                    background: '#f9fafb', borderRadius: 14, padding: '22px 18px',
                    border: '1px solid #f0f0f0', height: '100%',
                    }}>
                    <div style={{
                        fontSize: 32, fontWeight: 800, color: '#f0faf6',
                        position: 'absolute', top: 12, right: 14, lineHeight: 1,
                    }}>
                        {p.numero}
                    </div>
                    <div style={{
                        width: 44, height: 44, borderRadius: 12, background: '#e1f5ee',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12,
                    }}>
                        {p.icono}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111', marginBottom: 6 }}>{p.titulo}</div>
                    <div style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.6 }}>{p.desc}</div>
                    </div>
                </div>
                ))}
            </div>
            </div>
        </section>

        {/* CTA final */}
        <section style={{ padding: '48px 24px', background: 'linear-gradient(135deg, #0a5c47 0%, #0f6e56 100%)', textAlign: 'center' }}>
            <div style={{ maxWidth: 560, margin: '0 auto' }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: '#fff', marginBottom: 10 }}>
                ¿Listo para iniciar tu solicitud?
            </h2>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,.8)', marginBottom: 28, lineHeight: 1.6 }}>
                Sin papeles, sin filas, sin acudir presencialmente.
                Disponible en Español y Quechua.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                onClick={() => navigate('/bot')}
                style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    padding: '12px 24px', borderRadius: 10,
                    background: '#fff', color: '#0f6e56',
                    fontSize: 14, fontWeight: 700, border: 'none', cursor: 'pointer',
                }}
                >
                <FiMessageSquare size={16} />
                Iniciar solicitud
                </button>
                <button
                onClick={() => navigate('/directorio')}
                style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    padding: '12px 24px', borderRadius: 10,
                    background: 'rgba(255,255,255,.12)',
                    border: '1px solid rgba(255,255,255,.3)',
                    color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer',
                }}
                >
                <FiUsers size={16} />
                Ver directorio UNCP
                </button>
            </div>
            </div>
        </section>
        </div>
    )
}
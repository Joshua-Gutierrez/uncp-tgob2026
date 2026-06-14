import { useNavigate } from 'react-router-dom'
import {
    FiMessageSquare, FiMap, FiCheckCircle,
    FiArrowRight, FiMapPin, FiUsers, FiSearch,
    FiDroplet, FiHome, FiActivity, FiBook
} from 'react-icons/fi'
import { HiOutlineAcademicCap, HiOutlineScale } from 'react-icons/hi'
import { GiCow, GiWheat } from 'react-icons/gi'

export default function LandingPage() {
    const navigate = useNavigate()

    const pasos = [
        {
        numero: '01',
        icono: <FiMessageSquare size={24} color="#0f6e56" />,
        titulo: 'Inicia tu solicitud',
        desc: 'Describe tu necesidad en Español o Quechua a través de nuestro bot de orientación. Sin trámites presenciales.',
        },
        {
        numero: '02',
        icono: <HiOutlineAcademicCap size={24} color="#0f6e56" />,
        titulo: 'La UNCP te asigna',
        desc: 'Tu solicitud llega automáticamente a la facultad especializada. Un profesional revisa tu caso.',
        },
        {
        numero: '03',
        icono: <FiCheckCircle size={24} color="#0f6e56" />,
        titulo: 'Recibe atención',
        desc: 'Haz seguimiento de tu solicitud con el código de ticket. La UNCP se conecta con tu comunidad.',
        },
    ]

        const servicios = [
            { icono: <GiWheat size={22} color="#0f6e56" />,          cat: 'Agronomía',   desc: 'Cultivos, suelos, plagas, riego y técnicas agrícolas para comunidades rurales.' },
            { icono: <GiCow size={22} color="#0f6e56" />,            cat: 'Zootecnia',   desc: 'Ganadería, crianza de animales, vacunación y sanidad animal.' },
            { icono: <FiActivity size={22} color="#0f6e56" />,       cat: 'Salud',       desc: 'Brigadas médicas, atención primaria y orientación sanitaria.' },
            { icono: <FiHome size={22} color="#0f6e56" />,           cat: 'Ing. Civil',  desc: 'Evaluación de infraestructura, canales, puentes y edificaciones.' },
            { icono: <FiBook size={22} color="#0f6e56" />,           cat: 'Educación',   desc: 'Asesoría pedagógica y programas de capacitación comunitaria.' },
            { icono: <HiOutlineScale size={22} color="#0f6e56" />,   cat: 'Derecho',     desc: 'Orientación legal y asesoría jurídica para comunidades.' },
        ]

    const stats = [
        { valor: '18+', label: 'Solicitudes atendidas', icono: <FiCheckCircle size={20} color="#0f6e56" /> },
        { valor: '5',   label: 'Facultades UNCP',        icono: <HiOutlineAcademicCap size={20} color="#0f6e56" /> },
        { valor: '2',   label: 'Idiomas disponibles',    icono: <FiMessageSquare size={20} color="#0f6e56" /> },
        { valor: '100%', label: 'Código abierto',        icono: <FiCheckCircle size={20} color="#0f6e56" /> },
    ]

    return (
        <div style={{ fontFamily: 'Segoe UI, sans-serif', color: '#1a1a1a', overflowX: 'hidden' }}>

        {/* ── HERO ── */}
        <section style={{
            background: 'linear-gradient(135deg, #0a5c47 0%, #0f6e56 60%, #1a8a6a 100%)',
            padding: '64px 24px 80px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Círculos decorativos */}
            <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'rgba(255,255,255,.05)' }} />
            <div style={{ position: 'absolute', bottom: -40, left: -40, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,.05)' }} />

            <div style={{ position: 'relative', maxWidth: 680, margin: '0 auto' }}>
            <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)',
                borderRadius: 20, padding: '5px 14px', marginBottom: 20,
            }}>
                <HiOutlineAcademicCap size={14} color="#9fe1cb" />
                <span style={{ fontSize: 12, color: '#9fe1cb', fontWeight: 500 }}>
                Universidad Nacional del Centro del Perú
                </span>
            </div>

            <h1 style={{
                fontSize: 'clamp(28px, 5vw, 48px)',
                fontWeight: 800, color: '#fff',
                lineHeight: 1.15, marginBottom: 16, letterSpacing: '-0.5px',
            }}>
                Conectando comunidades<br />
                <span style={{ color: '#9fe1cb' }}>con la UNCP</span>
            </h1>

            <p style={{
                fontSize: 'clamp(14px, 2vw, 17px)',
                color: 'rgba(255,255,255,.8)',
                lineHeight: 1.7, marginBottom: 36, maxWidth: 520, margin: '0 auto 36px',
            }}>
                Solicita apoyo técnico de la UNCP sin acudir presencialmente. 
                Disponible en Español y Quechua para comunidades rurales y urbanas de Huancayo.
            </p>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                onClick={() => navigate('/bot')}
                style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '13px 28px', borderRadius: 12,
                    background: '#fff', color: '#0f6e56',
                    fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
                    boxShadow: '0 4px 20px rgba(0,0,0,.2)',
                    transition: 'transform .15s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'}
                >
                <FiMessageSquare size={18} />
                Iniciar solicitud
                </button>
                <button
                onClick={() => navigate('/')}
                style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '13px 28px', borderRadius: 12,
                    background: 'rgba(255,255,255,.12)',
                    border: '1px solid rgba(255,255,255,.3)',
                    color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer',
                    transition: 'transform .15s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'}
                >
                <FiMap size={18} />
                Ver mapa en vivo
                </button>
            </div>
            </div>
        </section>

        {/* ── STATS ── */}
        <section style={{ background: '#fff', padding: '0 24px', marginTop: -1 }}>
            <div style={{
            maxWidth: 900, margin: '0 auto',
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 1, background: '#f0f0f0',
            border: '1px solid #e5e7eb', borderTop: 'none',
            borderRadius: '0 0 16px 16px', overflow: 'hidden',
            }}>
            {stats.map(s => (
                <div key={s.label} style={{ background: '#fff', padding: '20px 16px', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>{s.icono}</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: '#0f6e56', lineHeight: 1.1 }}>{s.valor}</div>
                <div style={{ fontSize: 11, color: '#6b7280', marginTop: 3 }}>{s.label}</div>
                </div>
            ))}
            </div>
        </section>

        {/* ── CÓMO FUNCIONA ── */}
        <section style={{ padding: '64px 24px', background: '#f9fafb' }}>
            <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#0f6e56', textTransform: 'uppercase', letterSpacing: '.1em' }}>
                ¿Cómo funciona?
                </span>
                <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, color: '#111', marginTop: 8 }}>
                Tres pasos, sin trámites presenciales
                </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
                {pasos.map((p, i) => (
                <div key={i} style={{
                    background: '#fff', borderRadius: 16, padding: '28px 24px',
                    border: '1px solid #f0f0f0',
                    boxShadow: '0 2px 16px rgba(0,0,0,.06)',
                    position: 'relative', overflow: 'hidden',
                }}>
                    <div style={{
                    position: 'absolute', top: 16, right: 16,
                    fontSize: 40, fontWeight: 800, color: '#f0faf6',
                    lineHeight: 1, userSelect: 'none',
                    }}>
                    {p.numero}
                    </div>
                    <div style={{
                    width: 48, height: 48, borderRadius: 14,
                    background: '#e1f5ee', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    marginBottom: 16,
                    }}>
                    {p.icono}
                    </div>
                    <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111', marginBottom: 8 }}>{p.titulo}</h3>
                    <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6 }}>{p.desc}</p>
                </div>
                ))}
            </div>
            </div>
        </section>

        {/* ── SERVICIOS ── */}
        <section style={{ padding: '64px 24px', background: '#fff' }}>
            <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#0f6e56', textTransform: 'uppercase', letterSpacing: '.1em' }}>
                Servicios disponibles
                </span>
                <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, color: '#111', marginTop: 8 }}>
                ¿Qué puedes solicitar a la UNCP?
                </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
                {servicios.map((s, i) => (
                <div
                    key={i}
                    onClick={() => navigate('/orientacion')}
                    style={{
                    display: 'flex', gap: 14, alignItems: 'flex-start',
                    background: '#f9fafb', borderRadius: 12, padding: '16px 18px',
                    border: '1px solid #f0f0f0', cursor: 'pointer',
                    transition: 'all .15s',
                    }}
                    onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = '#e1f5ee'
                    ;(e.currentTarget as HTMLElement).style.borderColor = '#0f6e56'
                    }}
                    onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = '#f9fafb'
                    ;(e.currentTarget as HTMLElement).style.borderColor = '#f0f0f0'
                    }}
                >
                    <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: '#e1f5ee', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                    {s.icono}
                    </div>
                    <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111', marginBottom: 4 }}>{s.cat}</div>
                    <div style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.5 }}>{s.desc}</div>
                    </div>
                </div>
                ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: 32 }}>
                <button
                onClick={() => navigate('/orientacion')}
                style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    padding: '11px 24px', borderRadius: 10,
                    background: '#0f6e56', color: '#fff',
                    fontSize: 14, fontWeight: 600, border: 'none', cursor: 'pointer',
                }}
                >
                Ver todos los servicios <FiArrowRight size={15} />
                </button>
            </div>
            </div>
        </section>

        {/* ── ACCESOS RÁPIDOS ── */}
        <section style={{ padding: '48px 24px', background: '#f9fafb' }}>
            <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111', textAlign: 'center', marginBottom: 24 }}>
                Accesos rápidos
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                {[
                { label: 'Mapa de solicitudes', sub: 'Ver reportes en tiempo real', icono: <FiMap size={22} color="#0f6e56" />, path: '/' },
                { label: 'Directorio UNCP',     sub: 'Conoce a los responsables',   icono: <FiUsers size={22} color="#0f6e56" />, path: '/directorio' },
                { label: 'Seguimiento',          sub: 'Consulta tu ticket',          icono: <FiSearch size={22} color="#0f6e56" />, path: '/seguimiento' },
                { label: 'Iniciar solicitud',    sub: 'Bot de orientación',          icono: <FiMessageSquare size={22} color="#0f6e56" />, path: '/bot' },
                ].map((a, i) => (
                <button
                    key={i}
                    onClick={() => navigate(a.path)}
                    style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    gap: 10, padding: '24px 16px', borderRadius: 14,
                    background: '#fff', border: '1px solid #f0f0f0',
                    cursor: 'pointer', transition: 'all .15s',
                    boxShadow: '0 2px 8px rgba(0,0,0,.05)',
                    }}
                    onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'
                    ;(e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(15,110,86,.15)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = '#0f6e56'
                    }}
                    onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                    ;(e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,.05)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = '#f0f0f0'
                    }}
                >
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: '#e1f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {a.icono}
                    </div>
                    <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111' }}>{a.label}</div>
                    <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>{a.sub}</div>
                    </div>
                </button>
                ))}
            </div>
            </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ background: '#0a5c47', padding: '32px 24px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <HiOutlineAcademicCap size={18} color="#9fe1cb" />
            <span style={{ color: '#fff', fontSize: 14, fontWeight: 600 }}>TransformaGob 2026</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,.6)', fontSize: 12, marginBottom: 6 }}>
            Universidad Nacional del Centro del Perú · Hackathón Transformagob 2026
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,.4)' }}>Código abierto · Licencia MIT · </span>
            <a
                href="https://github.com/Joshua-Gutierrez/uncp-tgob2026"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 11, color: '#9fe1cb', textDecoration: 'none' }}
            >
                github.com/Joshua-Gutierrez/uncp-tgob2026
            </a>
            </div>
        </footer>
        </div>
    )
}
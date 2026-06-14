import { useState, type JSX } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    FiMail, FiPhone, FiMapPin, FiMessageSquare,
    FiChevronDown, FiChevronUp, FiUsers, FiSearch
} from 'react-icons/fi'
import { HiOutlineAcademicCap } from 'react-icons/hi'
import { GiWheat, GiCow } from 'react-icons/gi'
import { FaBalanceScale } from 'react-icons/fa'
import { MdOutlineLocalHospital, MdOutlineEngineering, MdOutlineSchool } from 'react-icons/md'

interface Autoridad {
    cargo: string
    nombre: string
    email: string
}

interface Facultad {
    id: string
    nombre: string
    sigla: string
    icono: JSX.Element
    color: string
    colorLight: string
    especialidades: string[]
    autoridades: Autoridad[]
    descripcion: string
    ubicacion: string
    telefono: string
    atiende: string[]
}

const facultades: Facultad[] = [
    {
        id: 'agronomia',
        nombre: 'Facultad de Agronomía',
        sigla: 'FA',
        icono: <GiWheat size={24} />,
        color: '#16a34a',
        colorLight: '#dcfce7',
        especialidades: ['Agronomía', 'Agricultura', 'Suelos', 'Fitotecnia'],
        descripcion: 'Brinda asistencia técnica en producción agrícola, manejo de cultivos, suelos y sistemas productivos para comunidades rurales de Huancayo.',
        ubicacion: 'Av. Mariscal Castilla 3909, El Tambo — Pabellón A',
        telefono: '(064) 481-430 Anexo 101',
        atiende: ['Plagas y enfermedades en cultivos', 'Suelos erosionados o degradados', 'Técnicas de riego tecnificado', 'Manejo de cultivos andinos', 'Sistemas agroforestales'],
        autoridades: [
        { cargo: 'Decano', nombre: 'Dr. Carlos Quispe Palomino', email: 'decano.agronomia@uncp.edu.pe' },
        { cargo: 'Resp. Proyección Social', nombre: 'Mg. Rosa Huanca Torres', email: 'proyeccion.agronomia@uncp.edu.pe' },
        { cargo: 'Secretario Académico', nombre: 'Lic. Pedro Ccori Quispe', email: 'secretaria.agronomia@uncp.edu.pe' },
        ],
    },
    {
        id: 'zootecnia',
        nombre: 'Facultad de Zootecnia',
        sigla: 'FZ',
        icono: <GiCow size={24} />,
        color: '#d97706',
        colorLight: '#fef3c7',
        especialidades: ['Zootecnia', 'Ganadería', 'Sanidad Animal', 'Acuicultura'],
        descripcion: 'Apoya a comunidades en crianza tecnificada de animales, sanidad pecuaria, mejoramiento genético y producción de truchas y cuyes.',
        ubicacion: 'Av. Mariscal Castilla 3909, El Tambo — Pabellón B',
        telefono: '(064) 481-430 Anexo 102',
        atiende: ['Enfermedades en ganado vacuno y ovino', 'Crianza tecnificada de cuyes', 'Producción y sanidad de truchas', 'Vacunación animal', 'Mejoramiento genético'],
        autoridades: [
        { cargo: 'Decana', nombre: 'Dra. María Huanca Velásquez', email: 'decano.zootecnia@uncp.edu.pe' },
        { cargo: 'Resp. Proyección Social', nombre: 'Mg. Luis Tapia Flores', email: 'proyeccion.zootecnia@uncp.edu.pe' },
        { cargo: 'Secretaria Académica', nombre: 'Lic. Ana Flores Ríos', email: 'secretaria.zootecnia@uncp.edu.pe' },
        ],
    },
    {
        id: 'medicina',
        nombre: 'Facultad de Medicina Humana',
        sigla: 'FM',
        icono: <MdOutlineLocalHospital size={24} />,
        color: '#dc2626',
        colorLight: '#fee2e2',
        especialidades: ['Medicina', 'Salud Pública', 'Atención Primaria'],
        descripcion: 'Organiza brigadas médicas, campañas de salud y atención primaria para comunidades rurales y urbanas con limitado acceso a servicios de salud.',
        ubicacion: 'Av. Mariscal Castilla 3909, El Tambo — Pabellón C',
        telefono: '(064) 481-430 Anexo 103',
        atiende: ['Brigadas médicas comunitarias', 'Campañas de vacunación', 'Control prenatal', 'Desnutrición infantil', 'Salud preventiva'],
        autoridades: [
        { cargo: 'Decano', nombre: 'Dr. Pedro Ccori Mendoza', email: 'decano.medicina@uncp.edu.pe' },
        { cargo: 'Resp. Proyección Social', nombre: 'Dra. Carmen López Salas', email: 'proyeccion.medicina@uncp.edu.pe' },
        { cargo: 'Coordinador de Internado', nombre: 'Dr. Jorge Meza Paucar', email: 'internado.medicina@uncp.edu.pe' },
        ],
    },
    {
        id: 'civil',
        nombre: 'Facultad de Ingeniería Civil',
        sigla: 'FIC',
        icono: <MdOutlineEngineering size={24} />,
        color: '#2563eb',
        colorLight: '#dbeafe',
        especialidades: ['Ing. Civil', 'Infraestructura', 'Hidráulica', 'Estructuras'],
        descripcion: 'Evalúa y asesora sobre infraestructura comunal, canales de irrigación, puentes, caminos y edificaciones en comunidades de la provincia de Huancayo.',
        ubicacion: 'Av. Mariscal Castilla 3909, El Tambo — Pabellón D',
        telefono: '(064) 481-430 Anexo 104',
        atiende: ['Puentes y caminos deteriorados', 'Canales de irrigación', 'Grietas en edificaciones', 'Evaluación estructural', 'Sistemas de agua y saneamiento'],
        autoridades: [
        { cargo: 'Decano', nombre: 'Mg. Luis Tapia Camargo', email: 'decano.civil@uncp.edu.pe' },
        { cargo: 'Resp. Proyección Social', nombre: 'Ing. Roberto Ore Palomino', email: 'proyeccion.civil@uncp.edu.pe' },
        { cargo: 'Jefe de Laboratorio', nombre: 'Ing. Sandra Meza Torres', email: 'laboratorio.civil@uncp.edu.pe' },
        ],
    },
    {
        id: 'educacion',
        nombre: 'Facultad de Educación',
        sigla: 'FE',
        icono: <MdOutlineSchool size={24} />,
        color: '#7c3aed',
        colorLight: '#ede9fe',
        especialidades: ['Educación', 'Pedagogía', 'Capacitación', 'Alfabetización'],
        descripcion: 'Desarrolla programas de capacitación docente, alfabetización y refuerzo educativo para comunidades rurales y urbanas de Junín.',
        ubicacion: 'Av. Mariscal Castilla 3909, El Tambo — Pabellón E',
        telefono: '(064) 481-430 Anexo 105',
        atiende: ['Capacitación docente comunitaria', 'Programas de alfabetización', 'Refuerzo escolar rural', 'Educación intercultural bilingüe', 'Talleres pedagógicos'],
        autoridades: [
        { cargo: 'Decana', nombre: 'Dra. Gloria Ramos Ccente', email: 'decano.educacion@uncp.edu.pe' },
        { cargo: 'Resp. Proyección Social', nombre: 'Mg. Yolanda Paucar Rios', email: 'proyeccion.educacion@uncp.edu.pe' },
        { cargo: 'Coordinador Bilingüe', nombre: 'Lic. Efraín Quispe Huanca', email: 'bilingue.educacion@uncp.edu.pe' },
        ],
    },
    {
        id: 'derecho',
        nombre: 'Facultad de Derecho',
        sigla: 'FD',
        icono: <FaBalanceScale size={22} />,
        color: '#0f6e56',
        colorLight: '#e1f5ee',
        especialidades: ['Derecho', 'Asesoría Legal', 'Derechos Comunales'],
        descripcion: 'Brinda orientación jurídica gratuita a comunidades campesinas, urbanas y gobiernos locales sobre sus derechos y obligaciones legales.',
        ubicacion: 'Av. Mariscal Castilla 3909, El Tambo — Pabellón F',
        telefono: '(064) 481-430 Anexo 106',
        atiende: ['Asesoría legal comunal', 'Derechos territoriales', 'Conflictos de tierras', 'Constitución de comunidades', 'Defensa legal gratuita'],
        autoridades: [
        { cargo: 'Decano', nombre: 'Dr. Arturo Vilca Condori', email: 'decano.derecho@uncp.edu.pe' },
        { cargo: 'Resp. Proyección Social', nombre: 'Abog. Miriam Salas Huanca', email: 'proyeccion.derecho@uncp.edu.pe' },
        { cargo: 'Coordinador Consultorio', nombre: 'Abog. César Poma Torres', email: 'consultorio.derecho@uncp.edu.pe' },
        ],
    },
]

export default function Directorio() {
    const navigate = useNavigate()
    const [busqueda, setBusqueda] = useState('')
    const [expandida, setExpandida] = useState<string | null>(null)

    const filtradas = facultades.filter(f =>
        busqueda === '' ||
        f.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        f.especialidades.some(e => e.toLowerCase().includes(busqueda.toLowerCase())) ||
        f.atiende.some(a => a.toLowerCase().includes(busqueda.toLowerCase()))
    )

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
                <FiUsers size={13} color="#9fe1cb" />
                <span style={{ fontSize: 12, color: '#9fe1cb', fontWeight: 500 }}>Directorio de autoridades</span>
            </div>
            <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: '#fff', marginBottom: 12 }}>
                ¿Con quién hablar en la UNCP?
            </h1>
            <p style={{ fontSize: 'clamp(13px, 2vw, 15px)', color: 'rgba(255,255,255,.8)', lineHeight: 1.7, marginBottom: 28 }}>
                Directorio de facultades y responsables de proyección social.
                Encuentra el área correcta para tu necesidad y contacta directamente.
            </p>

            {/* Buscador */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: '#fff', borderRadius: 12, padding: '10px 16px',
                maxWidth: 480, margin: '0 auto',
                boxShadow: '0 4px 16px rgba(0,0,0,.15)',
            }}>
                <FiSearch size={16} color="#9ca3af" />
                <input
                value={busqueda}
                onChange={e => setBusqueda(e.target.value)}
                placeholder="Buscar por facultad, especialidad o servicio..."
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: 13, color: '#374151', background: 'transparent' }}
                />
            </div>
            </div>
        </section>

        {/* Unidad de Proyección Social */}
        <section style={{ padding: '28px 24px 0', maxWidth: 900, margin: '0 auto' }}>
            <div style={{
            background: '#fff', borderRadius: 14, padding: '20px 22px',
            border: '2px solid #0f6e56',
            boxShadow: '0 4px 16px rgba(15,110,86,.1)',
            }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#e1f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <HiOutlineAcademicCap size={24} color="#0f6e56" />
                </div>
                <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#111' }}>Unidad de Proyección Social — UNCP</div>
                    <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 6, background: '#e1f5ee', color: '#0f6e56', fontWeight: 600 }}>Punto de entrada oficial</span>
                </div>
                <p style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.6, marginBottom: 12 }}>
                    Es la oficina central que recibe, clasifica y deriva todas las solicitudes de proyección social.
                    Coordina con las facultades y hace seguimiento institucional de cada trámite.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#374151' }}>
                    <FiMail size={13} color="#0f6e56" /> proyeccion.social@uncp.edu.pe
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#374151' }}>
                    <FiPhone size={13} color="#0f6e56" /> (064) 481-430 Anexo 200
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#374151' }}>
                    <FiMapPin size={13} color="#0f6e56" /> Edificio Central UNCP, El Tambo
                    </span>
                </div>
                </div>
            </div>
            </div>
        </section>

        {/* Lista de facultades */}
        <section style={{ padding: '24px 24px 48px', maxWidth: 900, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111' }}>
                Facultades participantes
            </h2>
            <span style={{ fontSize: 12, color: '#9ca3af' }}>{filtradas.length} facultad{filtradas.length !== 1 ? 'es' : ''}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtradas.map(f => (
                <div key={f.id} style={{
                background: '#fff', borderRadius: 14,
                border: `1px solid ${expandida === f.id ? f.color + '66' : '#e5e7eb'}`,
                overflow: 'hidden', transition: 'all .2s',
                boxShadow: expandida === f.id ? `0 4px 20px ${f.color}22` : '0 1px 4px rgba(0,0,0,.05)',
                }}>

                {/* Header facultad */}
                <button
                    onClick={() => setExpandida(expandida === f.id ? null : f.id)}
                    style={{
                    width: '100%', padding: '16px 20px',
                    display: 'flex', alignItems: 'center', gap: 14,
                    background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
                    }}
                >
                    <div style={{
                    width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                    background: f.colorLight,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: f.color,
                    }}>
                    {f.icono}
                    </div>
                    <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#111', marginBottom: 2 }}>{f.nombre}</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {f.especialidades.slice(0, 3).map(e => (
                        <span key={e} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 5, background: f.colorLight, color: f.color, fontWeight: 500 }}>
                            {e}
                        </span>
                        ))}
                    </div>
                    </div>
                    {expandida === f.id
                    ? <FiChevronUp size={18} color="#9ca3af" />
                    : <FiChevronDown size={18} color="#9ca3af" />
                    }
                </button>

                {/* Detalle expandido */}
                {expandida === f.id && (
                    <div style={{ borderTop: `1px solid ${f.colorLight}`, padding: '20px 20px 22px' }}>
                    <p style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.6, marginBottom: 16 }}>{f.descripcion}</p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>

                        {/* Qué atiende */}
                        <div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: '#374151', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 8 }}>
                            Servicios que brinda
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                            {f.atiende.map((a, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 7 }}>
                                <div style={{ width: 6, height: 6, borderRadius: '50%', background: f.color, flexShrink: 0, marginTop: 5 }} />
                                <span style={{ fontSize: 12, color: '#374151', lineHeight: 1.5 }}>{a}</span>
                            </div>
                            ))}
                        </div>
                        </div>

                        {/* Autoridades */}
                        <div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: '#374151', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 8 }}>
                            Autoridades de proyección social
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {f.autoridades.map((a, i) => (
                            <div key={i} style={{
                                background: '#f9fafb', borderRadius: 10, padding: '10px 12px',
                                border: '1px solid #f0f0f0',
                            }}>
                                <div style={{ fontSize: 10, color: f.color, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 2 }}>
                                {a.cargo}
                                </div>
                                <div style={{ fontSize: 12, fontWeight: 500, color: '#111', marginBottom: 4 }}>{a.nombre}</div>
                                
                                <a
                                href={`mailto:${a.email}`}
                                style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#6b7280', textDecoration: 'none' }}
                                >
                                <FiMail size={11} color={f.color} />
                                {a.email}
                                </a>
                            </div>
                            ))}
                        </div>
                        </div>
                    </div>

                    {/* Contacto + CTA */}
                    <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #f0f0f0', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6b7280' }}>
                            <FiPhone size={12} color={f.color} /> {f.telefono}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6b7280' }}>
                            <FiMapPin size={12} color={f.color} /> {f.ubicacion}
                        </span>
                        </div>
                        <button
                        onClick={() => navigate('/bot')}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            padding: '8px 16px', borderRadius: 8,
                            background: f.color, color: '#fff',
                            fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer',
                        }}
                        >
                        <FiMessageSquare size={13} />
                        Solicitar a esta facultad
                        </button>
                    </div>
                    </div>
                )}
                </div>
            ))}
            </div>
        </section>
        </div>
    )
}
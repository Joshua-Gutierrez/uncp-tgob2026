import { useState } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL

type Pantalla = 'idioma' | 'menu' | 'formulario' | 'confirmacion'

interface Mensaje {
  tipo: 'bot' | 'usuario'
  texto: string
}

const CATEGORIAS = ['Agronomía', 'Zootecnia', 'Salud', 'Ing. Civil', 'Otro']

export default function BotSimulado() {
  const [pantalla, setPantalla]     = useState<Pantalla>('idioma')
  const [idioma, setIdioma]         = useState('es')
  const [mensajes, setMensajes]     = useState<Mensaje[]>([
    { tipo: 'bot', texto: '👋 Hola! Bienvenido al sistema de atención UNCP.\n\nHola! Allinllachu UNCP sistemaman.' },
    { tipo: 'bot', texto: '¿En qué idioma deseas continuar? / ¿Ima simipichu rimayta munanki?' },
  ])
  const [categoria, setCategoria]   = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [ubicacionTexto, setUbicacionTexto] = useState('')
  const [tipoUbicacion, setTipoUbicacion]   = useState<'GPS' | 'TEXTO'>('TEXTO')
  const [latitud, setLatitud]       = useState<number | null>(null)
  const [longitud, setLongitud]     = useState<number | null>(null)
  const [cargando, setCargando]     = useState(false)
  const [ticketId, setTicketId]     = useState('')

  const agregarMensaje = (msgs: Mensaje[]) => {
    setMensajes(prev => [...prev, ...msgs])
  }

  const elegirIdioma = (lang: 'es' | 'qu') => {
    setIdioma(lang)
    const saludo = lang === 'es'
      ? 'Has elegido Español 🇵🇪'
      : 'Españolpi rimasunchis 🇵🇪'
    const menu = lang === 'es'
      ? '¿Qué deseas hacer?\n\n1️⃣ ¿Qué puedo pedir?\n2️⃣ ¿Con quién hablar?\n3️⃣ Iniciar una solicitud'
      : '¿Ima ruwayta munanki?\n\n1️⃣ ¿Ima mañakuyta atinichu?\n2️⃣ ¿Piwanmi rimanay?\n3️⃣ Solicitud qallariy'
    agregarMensaje([
      { tipo: 'usuario', texto: lang === 'es' ? 'Español' : 'Quechua' },
      { tipo: 'bot', texto: saludo },
      { tipo: 'bot', texto: menu },
    ])
    setPantalla('menu')
  }

  const elegirMenu = (opcion: number) => {
    if (opcion === 1) {
      agregarMensaje([
        { tipo: 'usuario', texto: idioma === 'es' ? '¿Qué puedo pedir?' : '¿Ima mañakuyta atinichu?' },
        { tipo: 'bot', texto: idioma === 'es'
          ? '📋 Puedes solicitar apoyo en:\n\n🌱 Agronomía — cultivos y suelos\n🐄 Zootecnia — animales y ganadería\n🏥 Salud — atención médica\n🏗️ Ing. Civil — infraestructura\n\nLa UNCP enviará un especialista a tu comunidad.'
          : '📋 Kay yanapayta mañakuyta atinki:\n\n🌱 Agronomía\n🐄 Zootecnia\n🏥 Salud\n🏗️ Ing. Civil' },
      ])
    } else if (opcion === 2) {
      agregarMensaje([
        { tipo: 'usuario', texto: idioma === 'es' ? '¿Con quién hablar?' : '¿Piwanmi rimanay?' },
        { tipo: 'bot', texto: idioma === 'es'
          ? '🏛️ Universidad Nacional del Centro del Perú\n\n📍 Av. Mariscal Castilla 3909, El Tambo\n📞 (064) 481-430\n🌐 uncp.edu.pe\n\nFacultades disponibles:\n• Agronomía\n• Zootecnia\n• Medicina Humana\n• Ingeniería Civil\n• Enfermería'
          : '🏛️ Universidad Nacional del Centro del Perú\n📍 Av. Mariscal Castilla 3909, El Tambo' },
      ])
    } else {
      agregarMensaje([
        { tipo: 'usuario', texto: idioma === 'es' ? 'Iniciar una solicitud' : 'Solicitud qallariy' },
        { tipo: 'bot', texto: idioma === 'es'
          ? '📝 Perfecto. Completa el formulario para registrar tu solicitud. Un especialista de la UNCP se pondrá en contacto contigo.'
          : '📝 Allinmi. Formulariota hunt\'ay solicitudniykita rejistrananchispaq.' },
      ])
      setPantalla('formulario')
    }
  }

  const obtenerGPS = () => {
    if (!navigator.geolocation) {
      alert('Tu navegador no soporta GPS')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitud(pos.coords.latitude)
        setLongitud(pos.coords.longitude)
        setTipoUbicacion('GPS')
        setUbicacionTexto(`GPS: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`)
      },
      () => alert('No se pudo obtener la ubicación. Escribe tu dirección.')
    )
  }

  const enviarSolicitud = async () => {
    if (!categoria || !descripcion) {
      alert('Por favor completa la categoría y descripción')
      return
    }
    if (!latitud && !ubicacionTexto) {
      alert('Por favor indica tu ubicación')
      return
    }

    setCargando(true)
    try {
      const payload: any = {
        usuario_id: `anon_${Math.random().toString(36).slice(2, 7)}`,
        categoria,
        descripcion,
        idioma,
        tipo_ubicacion: tipoUbicacion,
        ubicacion_texto: tipoUbicacion === 'TEXTO' ? ubicacionTexto : null,
      }
      if (latitud && longitud) {
        payload.latitud  = latitud
        payload.longitud = longitud
      }

      const res = await axios.post(`${API}/solicitudes`, payload)
      setTicketId(res.data.id.slice(0, 8).toUpperCase())

      agregarMensaje([
        { tipo: 'usuario', texto: `${categoria}: ${descripcion}` },
        { tipo: 'bot', texto: idioma === 'es'
          ? `✅ ¡Solicitud registrada exitosamente!\n\n🎫 Código de ticket: #${res.data.id.slice(0,8).toUpperCase()}\n\nUn especialista de la UNCP revisará tu caso y se comunicará contigo pronto. ¡Gracias por confiar en nosotros! 🙏`
          : `✅ Solicitudniyki rejistrasqaña!\n\n🎫 Ticket: #${res.data.id.slice(0,8).toUpperCase()}\n\nUNCP especialistam qanwan rimanqa. Agradecikuyki! 🙏` },
      ])
      setPantalla('confirmacion')
    } catch (e) {
      alert('Error al enviar. Verifica tu conexión.')
    } finally {
      setCargando(false)
    }
  }

  const reiniciar = () => {
    setPantalla('idioma')
    setMensajes([
      { tipo: 'bot', texto: '👋 Hola! Bienvenido al sistema de atención UNCP.\n\nHola! Allinllachu UNCP sistemaman.' },
      { tipo: 'bot', texto: '¿En qué idioma deseas continuar? / ¿Ima simipichu rimayta munanki?' },
    ])
    setCategoria('')
    setDescripcion('')
    setUbicacionTexto('')
    setLatitud(null)
    setLongitud(null)
    setTipoUbicacion('TEXTO')
    setTicketId('')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#e5ddd5', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 16 }}>

      {/* Header estilo WhatsApp */}
      <div style={{ width: '100%', maxWidth: 480, background: '#075e54', borderRadius: '12px 12px 0 0', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#25d366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🏛️</div>
        <div>
          <div style={{ color: '#fff', fontWeight: 600, fontSize: 15 }}>UNCP Huancayo</div>
          <div style={{ color: '#9fe1cb', fontSize: 11 }}>Bot de atención ciudadana • en línea</div>
        </div>
        <div style={{ marginLeft: 'auto', background: '#25d366', borderRadius: 12, padding: '4px 10px' }}>
          <span style={{ color: '#fff', fontSize: 10, fontWeight: 600 }}>TransformaGob</span>
        </div>
      </div>

      {/* Área de mensajes */}
      <div style={{ width: '100%', maxWidth: 480, background: '#e5ddd5', minHeight: 380, maxHeight: 420, overflowY: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {mensajes.map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.tipo === 'bot' ? 'flex-start' : 'flex-end' }}>
            <div style={{
              background: m.tipo === 'bot' ? '#fff' : '#dcf8c6',
              borderRadius: m.tipo === 'bot' ? '0 8px 8px 8px' : '8px 0 8px 8px',
              padding: '8px 12px', maxWidth: '80%',
              fontSize: 13, lineHeight: 1.5, color: '#333',
              boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
              whiteSpace: 'pre-line'
            }}>
              {m.texto}
            </div>
          </div>
        ))}
      </div>

      {/* Controles por pantalla */}
      <div style={{ width: '100%', maxWidth: 480, background: '#f0f0f0', borderRadius: '0 0 12px 12px', padding: 16 }}>

        {pantalla === 'idioma' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => elegirIdioma('es')} style={btnStyle('#075e54')}>🇵🇪 Español</button>
            <button onClick={() => elegirIdioma('qu')} style={btnStyle('#075e54')}>🌄 Quechua</button>
          </div>
        )}

        {pantalla === 'menu' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button onClick={() => elegirMenu(1)} style={btnStyle('#128c7e')}>1️⃣ ¿Qué puedo pedir?</button>
            <button onClick={() => elegirMenu(2)} style={btnStyle('#128c7e')}>2️⃣ ¿Con quién hablar?</button>
            <button onClick={() => elegirMenu(3)} style={btnStyle('#25d366')}>3️⃣ Iniciar solicitud</button>
          </div>
        )}

        {pantalla === 'formulario' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <select
              value={categoria}
              onChange={e => setCategoria(e.target.value)}
              style={inputStyle}
            >
              <option value="">📂 Selecciona categoría...</option>
              {CATEGORIAS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <textarea
              value={descripcion}
              onChange={e => setDescripcion(e.target.value)}
              placeholder={idioma === 'es' ? '📝 Describe tu problema...' : '📝 Problemaniykita willaway...'}
              rows={3}
              style={{ ...inputStyle, resize: 'none' }}
            />

            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={obtenerGPS} style={btnStyle('#128c7e', true)}>
                📍 {tipoUbicacion === 'GPS' ? '✅ GPS obtenido' : 'Usar GPS'}
              </button>
            </div>

            {tipoUbicacion !== 'GPS' && (
              <input
                value={ubicacionTexto}
                onChange={e => setUbicacionTexto(e.target.value)}
                placeholder="📌 O escribe tu dirección..."
                style={inputStyle}
              />
            )}

            <button
              onClick={enviarSolicitud}
              disabled={cargando}
              style={btnStyle('#25d366')}
            >
              {cargando ? '⏳ Enviando...' : '✅ Enviar solicitud'}
            </button>
          </div>
        )}

        {pantalla === 'confirmacion' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🎉</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#075e54', marginBottom: 4 }}>
              Ticket #{ticketId}
            </div>
            <div style={{ fontSize: 12, color: '#666', marginBottom: 12 }}>
              Tu solicitud fue registrada en el sistema UNCP
            </div>
            <button onClick={reiniciar} style={btnStyle('#075e54')}>
              🔄 Nueva solicitud
            </button>
          </div>
        )}
      </div>

      <p style={{ marginTop: 12, fontSize: 11, color: '#888', textAlign: 'center' }}>
        Sistema de innovación digital pública · TransformaGob 2026
      </p>
    </div>
  )
}

const btnStyle = (bg: string, outline = false): React.CSSProperties => ({
  flex: 1, padding: '10px 16px', borderRadius: 8,
  border: outline ? `2px solid ${bg}` : 'none',
  background: outline ? 'transparent' : bg,
  color: outline ? bg : '#fff',
  fontWeight: 600, fontSize: 13, cursor: 'pointer',
} as any)

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 12px', borderRadius: 8,
  border: '1px solid #ccc', fontSize: 13, background: '#fff',
}
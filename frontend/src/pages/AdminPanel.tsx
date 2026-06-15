import { useEffect, useState } from "react";
import axios from "axios";
import {
    FiMapPin,
    FiUser,
    FiGlobe,
    FiTag,
    FiCheckCircle,
    FiClock,
    FiAlertCircle,
    FiSave,
    FiRefreshCw,
    FiSearch,
    
    FiChevronLeft,
    FiX,
} from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";
import { MdOutlineLocationOn } from "react-icons/md";

const API = import.meta.env.VITE_API_URL;

interface Solicitud {
    id: string;
    usuario_id: string;
    categoria: string;
    descripcion: string;
    estado: string;
    tipo_ubicacion: string;
    ubicacion_texto: string | null;
    latitud: number | null;
    longitud: number | null;
    idioma: string;
    created_at: string;
    facultad: { id: string; nombre: string } | null;
}

interface Facultad {
    id: string;
    nombre: string;
    especialidad: string[];
}

const COLORES: Record<string, string> = {
    Pendiente: "#f59e0b",
    "En Proceso": "#3b82f6",
    Resuelto: "#10b981",
};

const EstadoBadge = ({ estado }: { estado: string }) => (
    <span
        style={{
        fontSize: 11,
        padding: "3px 10px",
        borderRadius: 20,
        fontWeight: 500,
        background: COLORES[estado] + "22",
        color: COLORES[estado],
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        whiteSpace: "nowrap",
        }}
    >
        {estado === "Pendiente" && <FiClock size={11} />}
        {estado === "En Proceso" && <FiRefreshCw size={11} />}
        {estado === "Resuelto" && <FiCheckCircle size={11} />}
        {estado}
    </span>
);

export default function AdminPanel() {
    const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
    const [facultades, setFacultades] = useState<Facultad[]>([]);
    const [filtroEstado, setFiltroEstado] = useState("Todos");
    const [busqueda, setBusqueda] = useState("");
    const [seleccionada, setSeleccionada] = useState<Solicitud | null>(null);
    const [nuevoEstado, setNuevoEstado] = useState("");
    const [facultadId, setFacultadId] = useState("");
    const [newLat, setNewLat] = useState("");
    const [newLon, setNewLon] = useState("");
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState("");
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [vistaMovil, setVistaMovil] = useState<"lista" | "detalle">("lista");

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const cargar = async () => {
        const [s, f] = await Promise.all([
        axios.get(`${API}/solicitudes`),
        axios.get(`${API}/facultades`),
        ]);
        setSolicitudes(Array.isArray(s.data) ? s.data : []);
        setFacultades(Array.isArray(f.data) ? f.data : []);
    };

    useEffect(() => {
        cargar();
    }, []);

    const seleccionar = (s: Solicitud) => {
        setSeleccionada(s);
        setNuevoEstado(s.estado);
        setFacultadId(s.facultad?.id ?? "");
        setNewLat(s.latitud?.toString() ?? "");
        setNewLon(s.longitud?.toString() ?? "");
        setMensaje("");
        if (isMobile) setVistaMovil("detalle");
    };

    const guardarEstado = async () => {
        if (!seleccionada) return;
        setGuardando(true);
        try {
        await axios.patch(`${API}/solicitudes/${seleccionada.id}/estado`, {
            estado: nuevoEstado,
            facultad_id: facultadId || undefined,
        });
        setMensaje("ok-estado");
        cargar();
        } catch {
        setMensaje("error");
        } finally {
        setGuardando(false);
        }
    };

    const guardarCoordenadas = async () => {
        if (!seleccionada || !newLat || !newLon) return;
        setGuardando(true);
        try {
        await axios.patch(`${API}/solicitudes/${seleccionada.id}/coordenadas`, {
            latitud: parseFloat(newLat),
            longitud: parseFloat(newLon),
        });
        setMensaje("ok-coords");
        cargar();
        } catch {
        setMensaje("error");
        } finally {
        setGuardando(false);
        }
    };

    const filtradas = solicitudes.filter((s) => {
        const okEst = filtroEstado === "Todos" || s.estado === filtroEstado;
        const okBus =
        busqueda === "" ||
        s.descripcion?.toLowerCase().includes(busqueda.toLowerCase()) ||
        s.categoria.toLowerCase().includes(busqueda.toLowerCase()) ||
        s.usuario_id.toLowerCase().includes(busqueda.toLowerCase());
        return okEst && okBus;
    });

    const stats = {
        pendiente: solicitudes.filter((s) => s.estado === "Pendiente").length,
        enProceso: solicitudes.filter((s) => s.estado === "En Proceso").length,
        resuelto: solicitudes.filter((s) => s.estado === "Resuelto").length,
        sinCoords: solicitudes.filter(
        (s) => s.tipo_ubicacion === "TEXTO" && !s.latitud,
        ).length,
    };

    const Sidebar = () => (
        <div
        style={{
            width: isMobile ? "100%" : 300,
            minWidth: isMobile ? "100%" : 300,
            background: "#fff",
            borderRight: isMobile ? "none" : "1px solid #e5e7eb",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            overflow: "hidden",
        }}
        >
        {/* Header */}
        <div
            style={{
            padding: "14px 16px",
            background: "linear-gradient(135deg, #0a5c47, #0f6e56)",
            flexShrink: 0,
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <HiOutlineAcademicCap size={18} color="#9fe1cb" />
            <div>
                <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>
                Panel Admin UNCP
                </div>
                <div style={{ color: "#9fe1cb", fontSize: 10 }}>
                TransformaGob 2026
                </div>
            </div>
            </div>
        </div>

        {/* Stats */}
        <div
            style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 6,
            padding: "10px 10px 6px",
            flexShrink: 0,
            }}
        >
            {[
            {
                label: "Pendiente",
                valor: stats.pendiente,
                color: "#f59e0b",
                icon: <FiClock size={13} />,
            },
            {
                label: "En Proceso",
                valor: stats.enProceso,
                color: "#3b82f6",
                icon: <FiRefreshCw size={13} />,
            },
            {
                label: "Resuelto",
                valor: stats.resuelto,
                color: "#10b981",
                icon: <FiCheckCircle size={13} />,
            },
            {
                label: "Sin coords",
                valor: stats.sinCoords,
                color: "#ef4444",
                icon: <FiAlertCircle size={13} />,
            },
            ].map((s) => (
            <div
                key={s.label}
                onClick={() =>
                setFiltroEstado(
                    s.label === "Sin coords"
                    ? "Todos"
                    : filtroEstado === s.label
                        ? "Todos"
                        : s.label,
                )
                }
                style={{
                background: "#f9fafb",
                borderRadius: 8,
                padding: "8px 6px",
                textAlign: "center",
                borderTop: `3px solid ${s.color}`,
                cursor: "pointer",
                }}
            >
                <div
                style={{
                    color: s.color,
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: 2,
                }}
                >
                {s.icon}
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>
                {s.valor}
                </div>
                <div style={{ fontSize: 9, color: "#6b7280" }}>{s.label}</div>
            </div>
            ))}
        </div>

        {/* Búsqueda */}
        <div style={{ padding: "6px 10px", flexShrink: 0 }}>
            <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: 8,
                padding: "7px 10px",
            }}
            >
            <FiSearch size={13} color="#9ca3af" />
            <input
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar solicitud..."
                style={{
                flex: 1,
                border: "none",
                outline: "none",
                fontSize: 12,
                background: "transparent",
                color: "#374151",
                }}
            />
            {busqueda && (
                <FiX
                size={13}
                color="#9ca3af"
                style={{ cursor: "pointer" }}
                onClick={() => setBusqueda("")}
                />
            )}
            </div>
        </div>

        {/* Filtro estado */}
        <div style={{ padding: "0 10px 8px", flexShrink: 0 }}>
            <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            style={{
                width: "100%",
                padding: "6px 8px",
                borderRadius: 8,
                border: "1px solid #e5e7eb",
                fontSize: 12,
                background: "#fff",
            }}
            >
            {["Todos", "Pendiente", "En Proceso", "Resuelto"].map((e) => (
                <option key={e}>{e}</option>
            ))}
            </select>
        </div>

        {/* Lista */}
        <div style={{ flex: 1, overflowY: "auto", padding: "0 10px 10px" }}>
            <p style={{ fontSize: 11, color: "#9ca3af", marginBottom: 6 }}>
            {filtradas.length} solicitud{filtradas.length !== 1 ? "es" : ""}
            </p>
            {filtradas.map((s) => (
            <div
                key={s.id}
                onClick={() => seleccionar(s)}
                style={{
                background: seleccionada?.id === s.id ? "#e1f5ee" : "#fff",
                border: `1px solid ${seleccionada?.id === s.id ? "#0f6e56" : "#f0f0f0"}`,
                borderRadius: 10,
                padding: "10px 12px",
                marginBottom: 6,
                cursor: "pointer",
                transition: "all .15s",
                boxShadow: "0 1px 3px rgba(0,0,0,.05)",
                }}
            >
                <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 3,
                }}
                >
                <span style={{ fontSize: 12, fontWeight: 600, color: "#111" }}>
                    {s.categoria}
                </span>
                <EstadoBadge estado={s.estado} />
                </div>
                <p
                style={{
                    fontSize: 11,
                    color: "#6b7280",
                    marginBottom: 4,
                    lineHeight: 1.4,
                }}
                >
                {s.descripcion?.slice(0, 50)}
                {(s.descripcion?.length ?? 0) > 50 ? "..." : ""}
                </p>
                {s.tipo_ubicacion === "TEXTO" && !s.latitud && (
                <div
                    style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    color: "#ef4444",
                    fontSize: 10,
                    }}
                >
                    <FiAlertCircle size={10} /> Sin coordenadas
                </div>
                )}
            </div>
            ))}
        </div>
        </div>
    );

    const Detalle = () => (
        <div
        style={{ flex: 1, overflowY: "auto", padding: 20, background: "#f9fafb" }}
        >
        {!seleccionada ? (
            <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                color: "#9ca3af",
                textAlign: "center",
            }}
            >
            <HiOutlineAcademicCap
                size={48}
                style={{ marginBottom: 12, opacity: 0.4 }}
            />
            <p style={{ fontSize: 14 }}>
                Selecciona una solicitud para gestionarla
            </p>
            </div>
        ) : (
            <div
            style={{
                maxWidth: 640,
                margin: "0 auto",
                display: "flex",
                flexDirection: "column",
                gap: 14,
            }}
            >
            {/* Volver en móvil */}
            {isMobile && (
                <button
                onClick={() => setVistaMovil("lista")}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    background: "transparent",
                    border: "none",
                    color: "#0f6e56",
                    fontSize: 13,
                    cursor: "pointer",
                    fontWeight: 500,
                    padding: 0,
                }}
                >
                <FiChevronLeft size={16} /> Volver a la lista
                </button>
            )}

            {/* Info ticket */}
            <div
                style={{
                background: "#fff",
                borderRadius: 14,
                padding: "18px 20px",
                border: "1px solid #e5e7eb",
                boxShadow: "0 1px 4px rgba(0,0,0,.05)",
                }}
            >
                <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 10,
                }}
                >
                <div>
                    <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginBottom: 2,
                    }}
                    >
                    <FiTag size={13} color="#0f6e56" />
                    <h2
                        style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: "#111",
                        margin: 0,
                        }}
                    >
                        {seleccionada.categoria}
                    </h2>
                    </div>
                    <p style={{ fontSize: 11, color: "#9ca3af", margin: 0 }}>
                    ID: {seleccionada.id.slice(0, 8).toUpperCase()} ·{" "}
                    {new Date(seleccionada.created_at).toLocaleDateString(
                        "es-PE",
                    )}
                    </p>
                </div>
                <EstadoBadge estado={seleccionada.estado} />
                </div>
                <p
                style={{
                    fontSize: 13,
                    color: "#374151",
                    lineHeight: 1.6,
                    marginBottom: 12,
                    background: "#f9fafb",
                    borderRadius: 8,
                    padding: "10px 12px",
                }}
                >
                {seleccionada.descripcion}
                </p>
                <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 12,
                    fontSize: 12,
                    color: "#6b7280",
                }}
                >
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <FiUser size={12} />
                    {seleccionada.usuario_id}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <FiGlobe size={12} />
                    {seleccionada.idioma === "qu" ? "Quechua" : "Español"}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <FiMapPin size={12} />
                    {seleccionada.tipo_ubicacion}
                </span>
                {seleccionada.facultad && (
                    <span
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        color: "#0f6e56",
                    }}
                    >
                    <HiOutlineAcademicCap size={12} />
                    {seleccionada.facultad.nombre}
                    </span>
                )}
                </div>
            </div>

            {/* Moderación coordenadas */}
            {seleccionada.tipo_ubicacion === "TEXTO" && (
                <div
                style={{
                    background: "#fff",
                    borderRadius: 14,
                    padding: "18px 20px",
                    border: "1px solid #fbbf24",
                    boxShadow: "0 1px 4px rgba(0,0,0,.05)",
                }}
                >
                <div
                    style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 8,
                    }}
                >
                    <FiAlertCircle size={15} color="#d97706" />
                    <h3
                    style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#92400e",
                        margin: 0,
                    }}
                    >
                    Moderación de coordenadas
                    </h3>
                </div>
                {seleccionada.ubicacion_texto && (
                    <div
                    style={{
                        background: "#fef9c3",
                        border: "1px solid #fde68a",
                        borderRadius: 8,
                        padding: "8px 12px",
                        marginBottom: 10,
                    }}
                    >
                    <p
                        style={{
                        fontSize: 11,
                        color: "#78350f",
                        margin: 0,
                        fontWeight: 500,
                        }}
                    >
                        Dirección reportada:
                    </p>
                    <p
                        style={{
                        fontSize: 12,
                        color: "#92400e",
                        margin: "3px 0 0",
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        }}
                    >
                        <MdOutlineLocationOn size={14} />
                        {seleccionada.ubicacion_texto}
                    </p>
                    </div>
                )}
                <p
                    style={{
                    fontSize: 11,
                    color: "#6b7280",
                    marginBottom: 10,
                    lineHeight: 1.5,
                    }}
                >
                    Busca la dirección en openstreetmap.org → clic derecho → "¿Qué
                    hay aquí?" para obtener coordenadas.
                </p>
                <div
                    style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                    marginBottom: 10,
                    }}
                >
                    <input
                    value={newLat}
                    onChange={(e) => setNewLat(e.target.value)}
                    placeholder="Latitud (ej: -12.0664)"
                    style={{
                        padding: "8px 10px",
                        borderRadius: 8,
                        border: "1px solid #d1d5db",
                        fontSize: 12,
                        background: "#fff",
                    }}
                    />
                    <input
                    value={newLon}
                    onChange={(e) => setNewLon(e.target.value)}
                    placeholder="Longitud (ej: -75.2103)"
                    style={{
                        padding: "8px 10px",
                        borderRadius: 8,
                        border: "1px solid #d1d5db",
                        fontSize: 12,
                        background: "#fff",
                    }}
                    />
                </div>
                <button
                    onClick={guardarCoordenadas}
                    disabled={guardando}
                    style={{
                    width: "100%",
                    padding: "9px",
                    borderRadius: 8,
                    background: "#d97706",
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 13,
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    }}
                >
                    <FiMapPin size={14} />
                    {guardando ? "Guardando..." : "Guardar coordenadas"}
                </button>
                </div>
            )}

            {/* Adopción */}
            <div
                style={{
                background: "#fff",
                borderRadius: 14,
                padding: "18px 20px",
                border: "1px solid #e5e7eb",
                boxShadow: "0 1px 4px rgba(0,0,0,.05)",
                }}
            >
                <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 14,
                }}
                >
                <HiOutlineAcademicCap size={16} color="#0f6e56" />
                <h3
                    style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#111",
                    margin: 0,
                    }}
                >
                    Adopción y estado
                </h3>
                </div>

                <label
                style={{
                    display: "block",
                    fontSize: 11,
                    fontWeight: 500,
                    color: "#374151",
                    marginBottom: 5,
                }}
                >
                Facultad responsable
                </label>
                <select
                value={facultadId}
                onChange={(e) => setFacultadId(e.target.value)}
                style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: 8,
                    border: "1px solid #d1d5db",
                    fontSize: 13,
                    background: "#fff",
                    marginBottom: 14,
                }}
                >
                <option value="">Sin asignar</option>
                {facultades.map((f) => (
                    <option key={f.id} value={f.id}>
                    {f.nombre}
                    </option>
                ))}
                </select>

                <label
                style={{
                    display: "block",
                    fontSize: 11,
                    fontWeight: 500,
                    color: "#374151",
                    marginBottom: 8,
                }}
                >
                Estado del ticket
                </label>
                <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 6,
                    marginBottom: 14,
                }}
                >
                {["Pendiente", "En Proceso", "Resuelto"].map((e) => (
                    <button
                    key={e}
                    onClick={() => setNuevoEstado(e)}
                    style={{
                        padding: "9px 4px",
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "all .15s",
                        background: nuevoEstado === e ? COLORES[e] : "#f9fafb",
                        color: nuevoEstado === e ? "#fff" : "#374151",
                        border: `1.5px solid ${nuevoEstado === e ? COLORES[e] : "#e5e7eb"}`,
                    }}
                    >
                    {e}
                    </button>
                ))}
                </div>

                <button
                onClick={guardarEstado}
                disabled={guardando}
                style={{
                    width: "100%",
                    padding: "11px",
                    borderRadius: 8,
                    background: "#0f6e56",
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 14,
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                }}
                >
                <FiSave size={15} />
                {guardando ? "Guardando..." : "Guardar cambios"}
                </button>

                {mensaje && (
                <div
                    style={{
                    marginTop: 10,
                    padding: "10px 14px",
                    borderRadius: 8,
                    fontSize: 12,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    background: mensaje === "error" ? "#fee2e2" : "#e1f5ee",
                    color: mensaje === "error" ? "#dc2626" : "#0f6e56",
                    }}
                >
                    {mensaje === "error" ? (
                    <>
                        <FiAlertCircle size={14} /> Error al guardar. Intenta de
                        nuevo.
                    </>
                    ) : (
                    <>
                        <FiCheckCircle size={14} />{" "}
                        {mensaje === "ok-coords"
                        ? "Coordenadas actualizadas"
                        : "Estado actualizado correctamente"}
                    </>
                    )}
                </div>
                )}
            </div>

            {/* Notificación simulada */}
            {mensaje === "ok-estado" && nuevoEstado !== "Pendiente" && (
                <div
                style={{
                    background: "#0f6e56",
                    borderRadius: 14,
                    padding: "16px 18px",
                }}
                >
                <div
                    style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 8,
                    }}
                >
                    <FiCheckCircle size={14} color="#9fe1cb" />
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>
                    Notificación enviada al ciudadano
                    </span>
                </div>
                <div
                    style={{
                    background: "#dcf8c6",
                    borderRadius: 10,
                    padding: "10px 12px",
                    fontSize: 12,
                    color: "#333",
                    lineHeight: 1.6,
                    }}
                >
                    Tu solicitud #{seleccionada.id.slice(0, 8).toUpperCase()} ha
                    sido actualizada a <strong>{nuevoEstado}</strong>.
                    {facultadId &&
                    ` La ${facultades.find((f) => f.id === facultadId)?.nombre} está atendiendo tu caso.`}{" "}
                    Gracias por usar TransformaGob 2026.
                </div>
                </div>
            )}
            </div>
        )}
        </div>
    );

    if (isMobile) {
        return (
        <div
            style={{
            height: "calc(100vh)",
            display: "flex",
            flexDirection: "column",
            fontFamily: "Segoe UI, sans-serif",
            }}
        >
            {vistaMovil === "lista" ? <Sidebar /> : <Detalle />}
        </div>
        );
    }

    return (
        <div
        style={{
            display: "flex",
            height: "100vh",
            overflow: "hidden",
            fontFamily: "Segoe UI, sans-serif",
        }}
        >
        <Sidebar />
        <Detalle />
        </div>
    );
}

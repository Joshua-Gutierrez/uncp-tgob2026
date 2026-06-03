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
    FiHome,
    FiRefreshCw,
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
        padding: "3px 8px",
        borderRadius: 4,
        fontWeight: 500,
        background: COLORES[estado] + "22",
        color: COLORES[estado],
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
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
    const [seleccionada, setSeleccionada] = useState<Solicitud | null>(null);
    const [nuevoEstado, setNuevoEstado] = useState("");
    const [facultadId, setFacultadId] = useState("");
    const [newLat, setNewLat] = useState("");
    const [newLon, setNewLon] = useState("");
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState("");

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

    const filtradas = solicitudes.filter(
        (s) => filtroEstado === "Todos" || s.estado === filtroEstado,
    );

    const stats = {
        pendiente: solicitudes.filter((s) => s.estado === "Pendiente").length,
        enProceso: solicitudes.filter((s) => s.estado === "En Proceso").length,
        resuelto: solicitudes.filter((s) => s.estado === "Resuelto").length,
        sinCoords: solicitudes.filter(
        (s) => s.tipo_ubicacion === "TEXTO" && !s.latitud,
        ).length,
    };

    return (
        <div
        style={{
            display: "flex",
            height: "100vh",
            overflow: "hidden",
            fontFamily: "Segoe UI, sans-serif",
        }}
        >
        {/* SIDEBAR */}
        <aside
            style={{
            width: 300,
            background: "#fff",
            borderRight: "1px solid #e5e7eb",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            }}
        >
            <div style={{ padding: 16, background: "#0f6e56" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <HiOutlineAcademicCap size={20} color="#9fe1cb" />
                <div>
                <h1
                    style={{
                    color: "#fff",
                    fontSize: 14,
                    fontWeight: 600,
                    margin: 0,
                    }}
                >
                    Panel Admin UNCP
                </h1>
                <p style={{ color: "#9fe1cb", fontSize: 11, margin: 0 }}>
                    TransformaGob 2026
                </p>
                </div>
            </div>
            </div>

            <div
            style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
                padding: 12,
            }}
            >
            {[
                {
                label: "Pendiente",
                valor: stats.pendiente,
                color: "#f59e0b",
                icon: <FiClock size={14} />,
                },
                {
                label: "En Proceso",
                valor: stats.enProceso,
                color: "#3b82f6",
                icon: <FiRefreshCw size={14} />,
                },
                {
                label: "Resuelto",
                valor: stats.resuelto,
                color: "#10b981",
                icon: <FiCheckCircle size={14} />,
                },
                {
                label: "Sin coords",
                valor: stats.sinCoords,
                color: "#ef4444",
                icon: <FiAlertCircle size={14} />,
                },
            ].map((s) => (
                <div
                key={s.label}
                style={{
                    background: "#f9fafb",
                    borderRadius: 8,
                    padding: "8px 6px",
                    textAlign: "center",
                    borderTop: `3px solid ${s.color}`,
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
                <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>
                    {s.valor}
                </div>
                <div style={{ fontSize: 9, color: "#6b7280" }}>{s.label}</div>
                </div>
            ))}
            </div>

            <div style={{ padding: "0 12px 12px" }}>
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
                {["Todos", "Pendiente", "En Proceso", "Resuelto"].map((e) => (
                <option key={e}>{e}</option>
                ))}
            </select>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "0 12px 12px" }}>
            {filtradas.map((s) => (
                <div
                key={s.id}
                onClick={() => seleccionar(s)}
                style={{
                    background: seleccionada?.id === s.id ? "#e1f5ee" : "#f9fafb",
                    border: `1px solid ${seleccionada?.id === s.id ? "#0f6e56" : "#e5e7eb"}`,
                    borderRadius: 8,
                    padding: 10,
                    marginBottom: 8,
                    cursor: "pointer",
                }}
                >
                <div
                    style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 4,
                    }}
                >
                    <span style={{ fontSize: 12, fontWeight: 600 }}>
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
                    {s.descripcion?.slice(0, 55)}
                    {(s.descripcion?.length ?? 0) > 55 ? "..." : ""}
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
                    <FiAlertCircle size={10} />
                    <span>Sin coordenadas</span>
                    </div>
                )}
                </div>
            ))}
            </div>
        </aside>

        {/* DETALLE */}
        <main
            style={{
            flex: 1,
            overflowY: "auto",
            padding: 24,
            background: "#f9fafb",
            }}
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
                }}
            >
                <FiHome size={40} style={{ marginBottom: 12 }} />
                <p style={{ fontSize: 15 }}>
                Selecciona una solicitud para gestionarla
                </p>
            </div>
            ) : (
            <div style={{ maxWidth: 600 }}>
                {/* Info ticket */}
                <div
                style={{
                    background: "#fff",
                    borderRadius: 12,
                    padding: 20,
                    border: "1px solid #e5e7eb",
                    marginBottom: 16,
                }}
                >
                <div
                    style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 12,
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
                        <FiTag size={14} color="#0f6e56" />
                        <h2
                        style={{
                            fontSize: 16,
                            fontWeight: 600,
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
                    marginBottom: 14,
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
                    <FiUser size={12} /> {seleccionada.usuario_id}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <FiGlobe size={12} />{" "}
                    {seleccionada.idioma === "qu" ? "Quechua" : "Español"}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <FiMapPin size={12} /> {seleccionada.tipo_ubicacion}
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
                        <HiOutlineAcademicCap size={12} />{" "}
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
                    borderRadius: 12,
                    padding: 20,
                    border: "1px solid #fbbf24",
                    marginBottom: 16,
                    }}
                >
                    <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginBottom: 6,
                    }}
                    >
                    <FiAlertCircle size={15} color="#d97706" />
                    <h3
                        style={{
                        fontSize: 14,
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
                        marginBottom: 12,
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
                        Dirección reportada por el ciudadano:
                        </p>
                        <p
                        style={{
                            fontSize: 13,
                            color: "#92400e",
                            margin: "4px 0 0",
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

                    <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 10 }}>
                    Busca la dirección en openstreetmap.org, clic derecho → "¿Qué
                    hay aquí?" para obtener las coordenadas.
                    </p>

                    <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                    <input
                        value={newLat}
                        onChange={(e) => setNewLat(e.target.value)}
                        placeholder="Latitud (ej: -12.0664)"
                        style={inputSt}
                    />
                    <input
                        value={newLon}
                        onChange={(e) => setNewLon(e.target.value)}
                        placeholder="Longitud (ej: -75.2103)"
                        style={inputSt}
                    />
                    </div>

                    <button
                    onClick={guardarCoordenadas}
                    disabled={guardando}
                    style={btnSt("#d97706")}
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
                    borderRadius: 12,
                    padding: 20,
                    border: "1px solid #e5e7eb",
                    marginBottom: 16,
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
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#111",
                        margin: 0,
                    }}
                    >
                    Adopción y estado
                    </h3>
                </div>

                <label style={labelSt}>Facultad responsable</label>
                <select
                    value={facultadId}
                    onChange={(e) => setFacultadId(e.target.value)}
                    style={{ ...inputSt, width: "100%", marginBottom: 14 }}
                >
                    <option value="">Sin asignar</option>
                    {facultades.map((f) => (
                    <option key={f.id} value={f.id}>
                        {f.nombre}
                    </option>
                    ))}
                </select>

                <label style={labelSt}>Estado del ticket</label>
                <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                    {["Pendiente", "En Proceso", "Resuelto"].map((e) => (
                    <button
                        key={e}
                        onClick={() => setNuevoEstado(e)}
                        style={{
                        flex: 1,
                        padding: "8px 4px",
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 500,
                        cursor: "pointer",
                        background: nuevoEstado === e ? COLORES[e] : "#f3f4f6",
                        color: nuevoEstado === e ? "#fff" : "#374151",
                        border: `2px solid ${nuevoEstado === e ? COLORES[e] : "#e5e7eb"}`,
                        }}
                    >
                        {e}
                    </button>
                    ))}
                </div>

                <button
                    onClick={guardarEstado}
                    disabled={guardando}
                    style={btnSt("#0f6e56")}
                >
                    <FiSave size={14} />
                    {guardando ? "Guardando..." : "Guardar cambios"}
                </button>

                {mensaje && (
                    <div
                    style={{
                        marginTop: 12,
                        padding: "10px 14px",
                        borderRadius: 8,
                        fontSize: 13,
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
                            ? "Coordenadas actualizadas correctamente"
                            : "Estado actualizado correctamente"}
                        </>
                    )}
                    </div>
                )}
                </div>

                {/* Notificación simulada */}
                {mensaje === "ok-estado" && nuevoEstado !== "Pendiente" && (
                <div
                    style={{ background: "#0f6e56", borderRadius: 12, padding: 16 }}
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
                    <span
                        style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}
                    >
                        Notificación enviada al ciudadano
                    </span>
                    </div>
                    <div
                    style={{
                        background: "#dcf8c6",
                        borderRadius: 8,
                        padding: 10,
                        fontSize: 12,
                        color: "#333",
                        lineHeight: 1.5,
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
        </main>
        </div>
    );
}

const inputSt: React.CSSProperties = {
    flex: 1,
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid #d1d5db",
    fontSize: 13,
    background: "#fff",
};
const btnSt = (bg: string): React.CSSProperties => ({
    width: "100%",
    padding: "10px 16px",
    borderRadius: 8,
    background: bg,
    color: "#fff",
    fontWeight: 600,
    fontSize: 13,
    cursor: "pointer",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
});
const labelSt: React.CSSProperties = {
    display: "block",
    fontSize: 12,
    fontWeight: 500,
    color: "#374151",
    marginBottom: 6,
};

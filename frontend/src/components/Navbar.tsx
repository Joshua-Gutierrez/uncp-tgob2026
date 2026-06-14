import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FiMap,
  FiUsers,
  FiMessageSquare,
  FiSearch,
  FiLock,
  FiMenu,
  FiX,
  FiInfo,
} from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";

const links = [
  { path: '/mapa',        label: 'Mapa',             icon: <FiMap size={14} /> },
  { path: '/orientacion', label: '¿Qué pedir?',      icon: <FiInfo size={14} /> },
  { path: '/directorio',  label: 'Directorio',       icon: <FiUsers size={14} /> },
  { path: '/seguimiento', label: 'Seguimiento',      icon: <FiSearch size={14} /> },
  { path: '/bot',         label: 'Iniciar solicitud', icon: <FiMessageSquare size={14} /> },
]

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  if (location.pathname.startsWith("/admin")) return null;

  return (
    <>
      <nav
        style={{
          height: 56,
          background: "linear-gradient(135deg, #0a5c47 0%, #0f6e56 100%)",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: 0,
          position: "sticky",
          top: 0,
          zIndex: 1000,
          boxShadow: "0 2px 12px rgba(0,0,0,.18)",
        }}
      >
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
            marginRight: 32,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: "rgba(255,255,255,.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255,255,255,.2)",
            }}
          >
            <HiOutlineAcademicCap size={18} color="#fff" />
          </div>
          <div>
            <div
              style={{
                color: "#fff",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "-.2px",
                lineHeight: 1.2,
              }}
            >
              TransformaGob
            </div>
            <div
              style={{
                color: "#9fe1cb",
                fontSize: 9,
                letterSpacing: ".3px",
                lineHeight: 1.2,
              }}
            >
              UNCP · HUANCAYO · 2026
            </div>
          </div>
        </div>

        {/* Separador */}
        <div
          style={{
            width: 1,
            height: 28,
            background: "rgba(255,255,255,.15)",
            marginRight: 24,
            flexShrink: 0,
          }}
          className="nav-sep"
        />

        {/* Links — escritorio */}
        <div
          style={{ display: "flex", gap: 2, flex: 1, alignItems: "center" }}
          className="nav-links-desktop"
        >
          {links.map((l) => {
            const active = location.pathname === l.path;
            return (
              <button
                key={l.path}
                onClick={() => navigate(l.path)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 12px",
                  borderRadius: 8,
                  border: "none",
                  background: active ? "rgba(255,255,255,.18)" : "transparent",
                  color: active ? "#fff" : "rgba(255,255,255,.7)",
                  fontSize: 13,
                  fontWeight: active ? 600 : 400,
                  cursor: "pointer",
                  transition: "all .15s",
                  borderBottom: active
                    ? "2px solid #9fe1cb"
                    : "2px solid transparent",
                }}
                onMouseEnter={(e) => {
                  if (!active)
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(255,255,255,.08)";
                }}
                onMouseLeave={(e) => {
                  if (!active)
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                }}
              >
                {l.icon}
                {l.label}
              </button>
            );
          })}
        </div>

        {/* Botón admin */}
        <button
          onClick={() => navigate("/admin")}
          className="nav-links-desktop"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "7px 14px",
            borderRadius: 8,
            background: "rgba(255,255,255,.1)",
            border: "1px solid rgba(255,255,255,.25)",
            color: "#fff",
            fontSize: 13,
            fontWeight: 500,
            cursor: "pointer",
            transition: "all .15s",
            flexShrink: 0,
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "rgba(255,255,255,.2)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "rgba(255,255,255,.1)")
          }
        >
          <FiLock size={13} />
          Acceso UNCP
        </button>

        {/* Hamburger — móvil */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="nav-hamburger"
          style={{
            marginLeft: "auto",
            display: "none",
            background: "rgba(255,255,255,.1)",
            border: "1px solid rgba(255,255,255,.2)",
            borderRadius: 8,
            padding: "6px 8px",
            color: "#fff",
            cursor: "pointer",
          }}
          aria-label="Menú"
        >
          {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>

      {/* Menú móvil */}
      {menuOpen && (
        <div
          className="nav-mobile-menu"
          style={{
            background: "#085041",
            borderBottom: "1px solid rgba(255,255,255,.1)",
            padding: "8px 16px 16px",
            position: "sticky",
            top: 56,
            zIndex: 999,
            boxShadow: "0 4px 12px rgba(0,0,0,.2)",
          }}
        >
          {links.map((l) => {
            const active = location.pathname === l.path;
            return (
              <button
                key={l.path}
                onClick={() => {
                  navigate(l.path);
                  setMenuOpen(false);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "11px 14px",
                  borderRadius: 8,
                  border: "none",
                  background: active ? "rgba(255,255,255,.15)" : "transparent",
                  color: active ? "#fff" : "rgba(255,255,255,.75)",
                  fontSize: 14,
                  fontWeight: active ? 600 : 400,
                  cursor: "pointer",
                  width: "100%",
                  marginBottom: 2,
                  borderLeft: active
                    ? "3px solid #9fe1cb"
                    : "3px solid transparent",
                }}
              >
                {l.icon}
                {l.label}
              </button>
            );
          })}
          <div
            style={{
              height: 1,
              background: "rgba(255,255,255,.1)",
              margin: "8px 0",
            }}
          />
          <button
            onClick={() => {
              navigate("/admin");
              setMenuOpen(false);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "11px 14px",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,.25)",
              background: "rgba(255,255,255,.08)",
              color: "#fff",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              width: "100%",
            }}
          >
            <FiLock size={15} />
            Acceso institucional UNCP
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
            .nav-links-desktop { display: none !important; }
            .nav-sep { display: none !important; }
            .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}

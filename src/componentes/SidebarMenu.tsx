// SidebarMenu.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Sidebar con rail fijo + panel que se despliega al hacer hover.
// Usa NavLink de React Router para navegación y detección de ruta activa.
// ─────────────────────────────────────────────────────────────────────────────

import { useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { PAGES, type NavPage } from "./Pages";
import home from "../assets/home.png";

// ─── RailIcon ─────────────────────────────────────────────────────────────────

interface RailIconProps {
  page: NavPage;
}

function RailIcon({ page }: RailIconProps) {
  return (
    <NavLink
      to={page.path}
      title={page.label}
      // NavLink inyecta isActive automáticamente según la URL actual
      className={({ isActive }) =>
        [
          "relative flex h-9 w-9 items-center justify-center rounded-lg transition-colors duration-150",
          isActive
            ? "text-[#E8FF47]"
            : "text-[#555558] hover:bg-[#1E1E20] hover:text-[#E8E8E6]",
        ].join(" ")
      }
      // "end" evita que "/" quede activo en todas las rutas
      end={page.path === "/"}
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute -left-px h-5 w-0.75 rounded-r-sm bg-[#E8FF47]" />
          )}
          {page.icono}
        </>
      )}
    </NavLink>
  );
}

// ─── PanelItem ────────────────────────────────────────────────────────────────

interface PanelItemProps {
  page: NavPage;
}

function PanelItem({ page }: PanelItemProps) {
  return (
    <NavLink
      to={page.path}
      end={page.path === "/"}
      className={({ isActive }) =>
        [
          "relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.75 text-[13px] transition-colors duration-150",
          isActive
            ? "bg-[#1E1E20] font-medium text-[#EEEEE8]"
            : "font-normal text-[#5A5A5E] hover:bg-[#1C1C1E] hover:text-[#D0D0CC]",
        ].join(" ")
      }
    >
      {({ isActive }) => (
        <>
          {page.icono}
          <span>{page.label}</span>
          {isActive && (
            <span className="absolute right-2 h-1.25 w-1.25 rounded-full bg-[#E8FF47]" />
          )}
        </>
      )}
    </NavLink>
  );
}

// ─── SidebarMenu ──────────────────────────────────────────────────────────────

export default function SidebarMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mainPages   = PAGES.filter((p) => p.section !== "system");
  const systemPages = PAGES.filter((p) => p.section === "system");

  function handleMouseEnter() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setIsOpen(true);
  }

  function handleMouseLeave() {
    closeTimer.current = setTimeout(() => setIsOpen(false), 120);
  }

  return (
    <div
      className="relative z-20 flex"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Rail fijo ────────────────────────────────────────────────────────── */}
      <div className="relative z-10 flex w-13 shrink-0 flex-col items-center
                      border-r border-[#222224] bg-[#141415] py-3.5">
        {/* Logo */}
        <div className="mb-3.5 flex h-7 w-7 shrink-0 items-center justify-center
                        rounded-[7px] bg-[#E8FF47]">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="1" width="5" height="5" rx="1" fill="#0E0E0F" />
            <rect x="8" y="1" width="5" height="5" rx="1" fill="#0E0E0F" opacity=".6" />
            <rect x="1" y="8" width="5" height="5" rx="1" fill="#0E0E0F" opacity=".4" />
          </svg>
        </div>

        {/* Íconos principales */}
        <nav className="flex flex-col items-center gap-0.5" aria-label="Navegación principal">
          {mainPages.map((p) => (
            <RailIcon key={p.id} page={p} />
          ))}
        </nav>

        <div className="flex-1" />

        {/* Íconos sistema */}
        <nav className="flex flex-col items-center gap-0.5" aria-label="Sistema">
          {systemPages.map((p) => (
            <RailIcon key={p.id} page={p} />
          ))}
        </nav>
      </div>

      {/* ── Panel deslizante ─────────────────────────────────────────────────── */}
      <div
        className={[
          "absolute left-13 top-0 flex h-full w-47.5 flex-col",
          "border-r border-[#222224] bg-[#141415] px-2 py-3.5",
          "transition-all duration-240 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isOpen
            ? "pointer-events-auto translate-x-0 opacity-100"
            : "pointer-events-none -translate-x-2 opacity-0",
        ].join(" ")}
      >
        {/* Marca */}
        <p className="mb-3.5 px-2 font-mono text-[10px] font-medium
                      uppercase tracking-[0.08em] text-[#E8FF47]">
          workspace
        </p>

        {/* Sección principal */}
        <p className="mt-1.5 px-2 pb-1 pt-1.5 text-[9px] font-medium
                      uppercase tracking-widest text-[#2E2E31]">
          Principal
        </p>
        <nav className="flex flex-col gap-0.5">
          {mainPages.map((p) => (
            <PanelItem key={p.id} page={p} />
          ))}
        </nav>

        <div className="flex-1" />

        {/* Sección sistema */}
        <p className="mt-1.5 px-2 pb-1 pt-1.5 text-[9px] font-medium
                      uppercase tracking-widest text-[#2E2E31]">
          Sistema
        </p>
        <nav className="flex flex-col gap-0.5">
          {systemPages.map((p) => (
            <PanelItem key={p.id} page={p} />
          ))}
        </nav>

        {/* Footer */}
        <p className="mt-2 border-t border-[#1C1C1E] px-2 pt-1.5
                      font-mono text-[9.5px] text-[#2A2A2D]">
          v1.0 · hover to expand
        </p>
      </div>
    </div>
  );
}

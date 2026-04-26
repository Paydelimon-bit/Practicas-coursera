// pages.tsx
import type { ReactNode } from "react";
import supervision from "../assets/supervision.png";
import config from "../assets/config.png";

export interface NavPage {
  id: string;
  label: string;
  path: string;
  icono: ReactNode;  
  section: "main" | "system";
}

export const PAGES: NavPage[] = [
  { id: "home", label: "Dashboard",icono:<img src={supervision} width="20px"/>, path: "/",   section: "main" },
  {id:"practica", label: "Práctica",icono:<img src={supervision} width="20px"/>, path: "/practica",   section: "main" },
  { id: "settings", label: "Ajustes",icono:<img src={config} width="20px"/>, path: "/settings",   section: "system" },
  // ... añade tus páginas aquí
];
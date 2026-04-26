import { Outlet } from "react-router-dom";
import SidebarMenu from "./SidebarMenu";

export default function Layout() {
  return (
    <div className="flex h-screen">
      {/* Tu Sidebar siempre está visible */}
      <SidebarMenu />

      {/* El Outlet es el espacio donde se insertará 
        el contenido de la página a la que navegues
      */}
      <div className="flex-1 bg-gray-900">
        <Outlet /> 
      </div>
    </div>
  );
}

// App.tsx
import { Routes, Route } from 'react-router-dom';
import SidebarMenu from './componentes/SidebarMenu';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Practica from './pages/Practica';

export default function App() {
  return (
    <div className="flex h-screen w-full">
      {/* El Sidebar siempre se renderiza porque está fuera de Routes */}
      <SidebarMenu />

      {/* Aquí es donde el contenido cambia según la ruta */}
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/practica" element={<Practica/>}/>
        </Routes>
      </main>
    </div>
  );
}
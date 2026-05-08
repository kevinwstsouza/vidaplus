import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { LayoutDashboard, UserPlus, Calendar, Video } from 'lucide-react';

export default function Layout() {
  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar - Menu de Navegação Hospitalar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 text-xl font-bold border-b border-slate-800 text-blue-400">
          SGHSS VidaPlus
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/" className="flex items-center gap-3 p-2 hover:bg-slate-800 rounded transition-colors">
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link to="/pacientes" className="flex items-center gap-3 p-2 hover:bg-slate-800 rounded transition-colors">
            <UserPlus size={20} /> Pacientes (RF001)
          </Link>
          <Link to="/agenda" className="flex items-center gap-3 p-2 hover:bg-slate-800 rounded transition-colors">
            <Calendar size={20} /> Agenda (RF002)
          </Link>
          <Link to="/telemedicina" className="flex items-center gap-3 p-2 hover:bg-slate-800 rounded transition-colors">
            <Video size={20} /> Telemedicina (RF004)
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
          Versão 1.0 - Engenharia de Software
        </div>
      </aside>

      {/* Área Principal onde as páginas serão exibidas */}
      <main className="flex-1 overflow-auto">
        <header className="bg-white h-16 border-b flex items-center px-8 justify-between shadow-sm">
          <h2 className="text-slate-600 font-medium">Gestão Hospitalar Unificada</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500 italic">Usuário: Admin</span>
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
              AL
            </div>
          </div>
        </header>

        {/* O componente <Outlet /> renderiza a página atual da rota */}
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
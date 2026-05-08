import React from 'react'; // Linha obrigatória para resolver o erro do console
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import CadastroPaciente from './pages/CadastroPaciente';
import Agenda from './pages/Agenda';
import Telemedicina from './pages/Telemedicina';

const Dashboard = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm border">
    <h2 className="text-2xl font-bold text-slate-800">Bem-vindo ao SGHSS VidaPlus</h2>
    <p className="text-slate-600 mt-2">Selecione uma opção no menu lateral para começar o atendimento.</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="pacientes" element={<CadastroPaciente />} />
          <Route path="agenda" element={<Agenda />} />
          <Route path="telemedicina" element={<Telemedicina />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
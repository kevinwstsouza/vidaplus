import React, { useState } from 'react';

export default function CadastroPaciente() {
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    nascimento: '',
    email: '',
    historico: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulação de sucesso para o Plano de Testes (Fase 4)
    alert(`Paciente ${formData.nome} registado com sucesso! (CT001)`);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md border border-slate-200">
      <header className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold text-slate-800">Registo de Paciente</h1>
        <p className="text-slate-500">Módulo de Admissão Hospitalar - SGHSS VidaPlus</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Nome Completo */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-1">Nome Completo</label>
            <input 
              type="text" 
              required
              className="border border-slate-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.nome}
              onChange={(e) => setFormData({...formData, nome: e.target.value})}
            />
          </div>

          {/* CPF */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-1">CPF</label>
            <input 
              type="text" 
              placeholder="000.000.000-00"
              required
              className="border border-slate-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.cpf}
              onChange={(e) => setFormData({...formData, cpf: e.target.value})}
            />
          </div>

          {/* Data de Nascimento */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-1">Data de Nascimento</label>
            <input 
              type="date" 
              required
              className="border border-slate-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.nascimento}
              onChange={(e) => setFormData({...formData, nascimento: e.target.value})}
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-1">E-mail de Contacto</label>
            <input 
              type="email" 
              className="border border-slate-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
        </div>

        {/* Histórico Clínico */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-slate-700 mb-1">Observações / Histórico Clínico</label>
          <textarea 
            className="border border-slate-300 p-2 rounded-lg h-32 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Alergias, doenças preexistentes ou observações..."
            value={formData.historico}
            onChange={(e) => setFormData({...formData, historico: e.target.value})}
          ></textarea>
        </div>

        <div className="flex justify-end gap-4">
          <button 
            type="button" 
            className="px-6 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition"
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-bold"
          >
            Gravar Paciente
          </button>
        </div>
      </form>
    </div>
  );
}
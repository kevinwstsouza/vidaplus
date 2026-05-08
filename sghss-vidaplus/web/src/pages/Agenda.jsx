import React from 'react';
import { Clock, User, Calendar as CalIcon } from 'lucide-react';

export default function Agenda() {
  const agendamentos = [
    { id: 1, hora: '08:00', paciente: 'João Silva', medico: 'Dr. Arnaldo (Cardio)', status: 'Confirmado' },
    { id: 2, hora: '09:30', paciente: 'Maria Souza', medico: 'Dra. Beatriz (Geral)', status: 'Aguardando' },
    { id: 3, hora: '11:00', paciente: 'Carlos Lima', medico: 'Dr. Arnaldo (Cardio)', status: 'Confirmado' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Agenda de Consultas (RF002)</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700">
          + Novo Agendamento
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="p-4 text-sm font-semibold text-slate-600">Horário</th>
              <th className="p-4 text-sm font-semibold text-slate-600">Paciente</th>
              <th className="p-4 text-sm font-semibold text-slate-600">Médico Responsável</th>
              <th className="p-4 text-sm font-semibold text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {agendamentos.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 text-blue-600 font-bold flex items-center gap-2">
                  <Clock size={16} /> {item.hora}
                </td>
                <td className="p-4 text-slate-700">{item.paciente}</td>
                <td className="p-4 text-slate-600">{item.medico}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === 'Confirmado' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
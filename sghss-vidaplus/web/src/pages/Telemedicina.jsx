import React from 'react';
import { Video, Mic, PhoneOff, MessageSquare, FileText } from 'lucide-react';

export default function Telemedicina() {
  return (
    <div className="h-[calc(100vh-160px)] flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-800">Atendimento Remoto (RF004)</h1>
      
      <div className="flex-1 flex gap-6">
        {/* Janela de Vídeo */}
        <div className="flex-1 bg-slate-900 rounded-2xl relative flex items-center justify-center overflow-hidden border-4 border-blue-500 shadow-xl">
          <div className="text-center">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-400">
              <Video size={40} />
            </div>
            <p className="text-white font-medium text-lg">Conectado com: Paciente João Silva</p>
            <p className="text-slate-400 text-sm">Duração: 12:45</p>
          </div>

          {/* Controles flutuantes */}
          <div className="absolute bottom-8 flex gap-4">
            <button className="p-4 bg-slate-800 text-white rounded-full hover:bg-slate-700"><Mic size={24}/></button>
            <button className="p-4 bg-red-600 text-white rounded-full hover:bg-red-700 shadow-lg"><PhoneOff size={24}/></button>
            <button className="p-4 bg-blue-600 text-white rounded-full hover:bg-blue-700"><MessageSquare size={24}/></button>
          </div>
        </div>

        {/* Painel Lateral de Prescrição */}
        <div className="w-96 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col gap-4">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <FileText size={20} className="text-blue-600" /> Prontuário Eletrônico
          </h3>
          <textarea 
            className="flex-1 w-full p-4 border border-slate-200 rounded-xl bg-slate-50 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Anote aqui as observações da consulta e medicamentos a prescrever..."
          ></textarea>
          <button className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition shadow-md">
            Finalizar e Enviar Receita
          </button>
        </div>
      </div>
    </div>
  );
    vfgtr5
}
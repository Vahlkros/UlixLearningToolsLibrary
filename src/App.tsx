import React, { useState } from 'react';
import { db } from './firebase'; 
import { collection, addDoc } from 'firebase/firestore';
import type { Subject, Prerequisite } from './types'; // Asegurate de tener Prerequisite en types.ts
// No importamos SubjectStatus completo para evaluar requisitos para completar ciclo porque 'PENDING' no sirve como requisito.
import { Migrator } from './Migrator'; // Asumimos que creaste este archivo en el paso anterior

function App() {
  const [activeTab, setActiveTab] = useState<'manual' | 'migration'>('migration');

  return (
    <div className="min-h-screen bg-slate-100 p-8 font-sans text-slate-800">
      <header className="max-w-4xl mx-auto mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Admin PsicoPlan</h1>
          <p className="text-slate-500">Panel de Control de Base de Datos</p>
        </div>
        <div className="bg-white p-1 rounded-lg shadow-sm border border-slate-200 flex">
          <button 
            onClick={() => setActiveTab('migration')}
            className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'migration' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            Migración Masiva
          </button>
          <button 
            onClick={() => setActiveTab('manual')}
            className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'manual' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            Carga Manual
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        {activeTab === 'migration' ? (
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
            <h2 className="text-xl font-bold mb-4 text-indigo-900">Herramienta de Migración</h2>
            <p className="text-slate-600 mb-6">Utiliza esta herramienta para subir los archivos `.ts` estáticos a Firebase Firestore.</p>
            <Migrator />
          </div>
        ) : (
          <ManualEntryForm />
        )}
      </main>
    </div>
  );
}

// --- Componente del Formulario Manual COMPLETO ---
function ManualEntryForm() {
  const initialState: Partial<Subject> = {
    name: '',
    code: '',
    year: 1,
    semester: 0,
    cycleId: 'cbc',
    type: 'MANDATORY',
    requiresToEnroll: [],
    requiresToExam: [],
    institutionId: 'universidad',
    carreraId: 'carrera',
    // Reemplazamos o complementamos la lógica de duración
    duracion: 'cuatrimestral',
    seDictaEn: [1, 2] // Array de números: [1] (1er cuat), [2] (2do cuat), o [1, 2] (ambos)
  };

  const [materia, setMateria] = useState<Partial<Subject>>(initialState);
  const [loading, setLoading] = useState(false);
  
  // Estado para el requisito que estamos agregando
  const [newReqId, setNewReqId] = useState('');
  const [newReqType, setNewReqType] = useState<'PASSED' | 'ENROLLED'>('PASSED');

  const addPrerequisite = () => {
    if (!newReqId) return;
    const newPrereq: Prerequisite = {
      subjectId: newReqId,
      type: newReqType
    };
    setMateria(prev => ({
      ...prev,
      requiresToEnroll: [...(prev.requiresToEnroll || []), newPrereq]
    }));
    setNewReqId('');
  };

  const removePrerequisite = (indexToRemove: number) => {
    setMateria(prev => ({
      ...prev,
      requiresToEnroll: prev.requiresToEnroll?.filter((_, index) => index !== indexToRemove)
    }));
  };

  const guardarMateria = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // AQUÍ SE USAN LOS IMPORTS DE FIREBASE
      const collectionRef = collection(db, "curriculums", "psi-uba-2023", "subjects");
      await addDoc(collectionRef, materia);
      
      alert("¡Materia guardada exitosamente!");
      setMateria(initialState); 
    } catch (error) {
      console.error("Error guardando:", error);
      alert("Error al guardar. Revisa la consola.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof Subject, value: any) => {
    setMateria(prev => ({ ...prev, [field]: value }));
  };

  // Lógica para manejar el array de "seDictaEn" [1, 2]
  const handleAvailabilityChange = (periodo: number, isChecked: boolean) => {
    setMateria(prev => {
      const currentPeriodos = prev.seDictaEn || [];
      if (isChecked) {
        // Agregamos el periodo si no está
        return { ...prev, seDictaEn: [...currentPeriodos, periodo] };
      } else {
        // Quitamos el periodo
        return { ...prev, seDictaEn: currentPeriodos.filter(p => p !== periodo) };
      }
    });
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
      <h2 className="text-xl font-bold mb-6 text-indigo-900 flex items-center gap-2">
        <span>📝</span> Formulario de Carga Manual
      </h2>
      
      <form onSubmit={guardarMateria} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* --- NUEVA SECCIÓN: JERARQUÍA --- */}
        <div className="col-span-2 grid grid-cols-2 gap-4 bg-indigo-50 p-4 rounded-xl border border-indigo-100">
          <div>
            <label className="block text-xs font-bold uppercase text-indigo-800 mb-1">Institución</label>
            <select
              className="w-full p-2 bg-white border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={materia.institutionId}
              onChange={e => handleChange('institutionId', e.target.value)}
            >
              <option value="uba">UBA (Univ. de Buenos Aires)</option>
              <option value="unm">UM (Univ. de Morón)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-indigo-800 mb-1">Carrera</label>
            <select
              className="w-full p-2 bg-white border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={materia.carreraId}
              onChange={e => handleChange('carreraId', e.target.value)}
            >
              <option value="psicologia">Lic. en Psicología</option>
              <option value="terapia_ocupacional">Terapia Ocupacional</option>
              <option value="musicoterapia">Musicoterapia</option>
            </select>
          </div>
        </div>

        {/* Nombre de la Materia (El resto sigue igual abajo...) */}
        <div className="col-span-2">
           {/* ... tu input de nombre existente ... */}
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Nombre de la Materia</label>
          <input 
            type="text" 
            required
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            placeholder="Ej: Psicoanálisis Freud"
            value={materia.name}
            onChange={e => handleChange('name', e.target.value)}
          />
        </div>

        {/* Código */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Código</label>
          <input 
            type="text" 
            required
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Ej: 049"
            value={materia.code}
            onChange={e => handleChange('code', e.target.value)}
          />
        </div>

        {/* Año */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Año sugerido</label>
          <input 
            type="number" 
            min="1" max="6"
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            value={materia.year}
            onChange={e => handleChange('year', Number(e.target.value))}
          />
        </div>

        {/* Duración (Lógica Nueva) */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Duración Real</label>
          <select 
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            value={materia.duracion} // Usamos la nueva propiedad
            onChange={e => handleChange('duracion', e.target.value)}
          >
            <option value="cuatrimestral">Cuatrimestral</option>
            <option value="anual">Anual</option>
          </select>
        </div>

        {/* --- NUEVA SECCIÓN: DISPONIBILIDAD --- */}
        <div className="col-span-2 md:col-span-1"> 
          {/* Nota: Lo puse md:col-span-1 para que ocupe espacio junto a otro elemento si hay lugar, o ajústalo a col-span-2 si prefieres una fila entera */}
          <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Oferta (¿Cuándo se dicta?)</label>
          <div className="flex gap-4 p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                checked={materia.seDictaEn?.includes(1)}
                onChange={(e) => handleAvailabilityChange(1, e.target.checked)}
              />
              <span className="text-sm text-slate-700">1º Cuatrimestre</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                checked={materia.seDictaEn?.includes(2)}
                onChange={(e) => handleAvailabilityChange(2, e.target.checked)}
              />
              <span className="text-sm text-slate-700">2º Cuatrimestre</span>
            </label>
          </div>
        </div>

        {/* Ciclo */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Ciclo</label>
          <select 
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            value={materia.cycleId}
            onChange={e => handleChange('cycleId', e.target.value)}
          >
            <option value="cbc">CBC</option>
            <option value="cfg">Formación General</option>
            <option value="cfp">Formación Profesional</option>
          </select>
        </div>

        {/* --- SECCIÓN: REQUISITOS (Correlativas) --- */}
        <div className="col-span-2 mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <h3 className="text-sm font-black uppercase text-slate-500 mb-3">Correlativas (Requisitos para cursar)</h3>
          
          <div className="space-y-2 mb-4">
            {materia.requiresToEnroll?.map((req, idx) => (
              <div key={idx} className="flex justify-between items-center bg-white p-2 rounded border border-slate-200 shadow-sm text-sm">
                <span>
                  Materia ID: <strong className="text-slate-800">{req.subjectId}</strong> 
                  {' '}necesita estar{' '}
                  <span className={`font-bold ${req.type === 'PASSED' ? 'text-green-600' : 'text-blue-600'}`}>
                    {req.type === 'PASSED' ? 'APROBADA' : 'REGULAR'}
                  </span>
                </span>
                <button 
                  type="button" 
                  onClick={() => removePrerequisite(idx)}
                  className="text-red-500 hover:text-red-700 font-bold px-2"
                >
                  X
                </button>
              </div>
            ))}
            {(!materia.requiresToEnroll || materia.requiresToEnroll.length === 0) && (
              <p className="text-xs text-slate-400 italic">No tiene correlativas asignadas.</p>
            )}
          </div>

          <div className="flex gap-2 items-end">
            <div className="flex-1">
              <label className="text-[10px] uppercase font-bold text-slate-400">ID de Materia Requerida</label>
              <input 
                type="text" 
                placeholder="Ej: cbc-ipc"
                className="w-full p-2 text-sm border border-slate-300 rounded"
                value={newReqId}
                onChange={e => setNewReqId(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-400">Condición</label>
              <select 
                className="p-2 text-sm border border-slate-300 rounded bg-white"
                value={newReqType}
                onChange={e => setNewReqType(e.target.value as 'PASSED' | 'ENROLLED')}
              >
                <option value="PASSED">Final Aprobado</option>
                <option value="ENROLLED">Cursada Regular</option>
              </select>
            </div>
            <button 
              type="button"
              onClick={addPrerequisite}
              className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded font-bold hover:bg-indigo-200 text-sm"
            >
              + Agregar
            </button>
          </div>
        </div>

        <div className="col-span-2 mt-4">
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Guardando...' : 'GUARDAR MATERIA EN FIREBASE'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default App;
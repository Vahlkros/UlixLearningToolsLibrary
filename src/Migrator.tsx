import { useState } from 'react';
import { db } from './firebase'; // Asegurate que esto apunte a tu config
import { doc, setDoc, writeBatch, collection } from 'firebase/firestore';

// Importamos tus datos estáticos (ajusta las rutas si es necesario)
import { curriculumPsiUba } from './temp_data/curriculumPsiUba';
import { curriculumPsiUm } from './temp_data/curriculumPsiUm';
import type { Syllabus } from './types';

const DATA_TO_MIGRATE: Syllabus[] = [curriculumPsiUba, curriculumPsiUm];

export const Migrator = () => {
  const [status, setStatus] = useState('Esperando...');
  const [isMigrating, setIsMigrating] = useState(false);

  const migrateSyllabus = async (syllabus: Syllabus) => {
    setStatus(`Migrando plan: ${syllabus.name}...`);
    
    // 1. Crear referencia al documento del Plan (ej: curriculums/psi-uba-2023)
    const syllabusRef = doc(db, "curriculums", syllabus.id);

    // 2. Separar las materias del resto de la data
    // (No queremos guardar el array gigante de materias dentro del documento del plan,
    //  es mejor tenerlas en una sub-colección para editarlas individualmente después).
    const { curriculum: subjects, ...syllabusData } = syllabus;

    // 3. Guardar la data principal del plan (Ciclos, config, nombre, etc.)
    await setDoc(syllabusRef, syllabusData);

    // 4. Guardar las materias en una sub-colección (usando Batch para velocidad)
    const batch = writeBatch(db);
    let operationCounter = 0;
    
    // Referencia a la sub-colección 'subjects' dentro de este plan
    const subjectsCollectionRef = collection(db, "curriculums", syllabus.id, "subjects");

    for (const subject of subjects) {
      // Usamos el ID de la materia como ID del documento
      const subjectRef = doc(subjectsCollectionRef, subject.id);
      batch.set(subjectRef, subject);
      operationCounter++;

      // Firebase tiene un límite de 500 operaciones por batch
      if (operationCounter >= 450) {
        await batch.commit();
        operationCounter = 0; // Resetear batch
      }
    }

    // Commitear las restantes
    if (operationCounter > 0) {
      await batch.commit();
    }
  };

  const handleMigration = async () => {
    setIsMigrating(true);
    try {
      for (const syllabus of DATA_TO_MIGRATE) {
        await migrateSyllabus(syllabus);
      }
      setStatus('¡ÉXITO! Todos los planes han sido migrados a Firebase.');
    } catch (error) {
      console.error(error);
      setStatus('ERROR: Revisá la consola para más detalles.');
    } finally {
      setIsMigrating(false);
    }
  };

  return (
    <div style={{ padding: '20px', border: '2px dashed #ccc', borderRadius: '10px', margin: '20px' }}>
      <h3>Panel de Migración</h3>
      <p>Estado: <strong>{status}</strong></p>
      <button 
        onClick={handleMigration} 
        disabled={isMigrating}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: isMigrating ? 'not-allowed' : 'pointer' }}
      >
        {isMigrating ? 'Migrando...' : 'INICIAR MIGRACIÓN A LA NUBE 🚀'}
      </button>
    </div>
  );
};
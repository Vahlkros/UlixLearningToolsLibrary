
import type { Syllabus, Subject, Cycle, ElectiveCatalogData } from "../types";
import { umInstitution } from "../temp_data/umInstitution";

// 1. Se definen los ciclos correctos basados en los datos proporcionados.
const cycles: Cycle[] = [
  { id: 'um-inicial', name: 'Ciclo Inicial', shortName: 'CI', color: 'teal' },
  { id: 'um-especializacion', name: 'Ciclo de Especialización', shortName: 'CE', color: 'rose' },
];

// PASO 1: Definir el catálogo central de materias electivas.
// Aquí se listan TODAS las opciones posibles, agrupadas por su tipo.
const electiveCatalog: ElectiveCatalogData = {
  CFG: [ // Lista para "Formación General" (ejemplo)
    { code: 'UM-E01', name: 'Historia de la Cultura', req: 'Sin requisitos' },
    { code: 'UM-E02', name: 'Economía Política', req: 'Sin requisitos' },
    { code: 'UM-E03', name: 'Sociología General', req: 'Sin requisitos' },
  ],
  CFP: [ // Lista para "Formación Profesional" (ejemplo, con áreas)
    {
      area: 'Psicología Clínica',
      subjects: [
        { code: 'UM-C01', name: 'Clínica de Adultos', req: 'Psicoanálisis' },
        { code: 'UM-C02', name: 'Psicopatología Infanto-Juvenil', req: 'Psicología Evolutiva' },
      ]
    },
    {
      area: 'Psicología Educacional',
      subjects: [
        { code: 'UM-ED01', name: 'Problemáticas del Aprendizaje', req: 'Psicología Evolutiva' },
      ]
    }
  ],
  PRACTICES: [], // Puedes añadir prácticas aquí
  RESEARCH: [],  // Puedes añadir materias de investigación aquí
};

// 2. Se utiliza la lista completa y detallada de materias que has creado.
const curriculum: Subject[] = [
  // --- AÑO 1 ---
  { id: 'um-362', code: '362', name: 'Epistemología y Lógica', year: 1, semester: 0, cycleId: 'um-inicial', requiresToEnroll: [], requiresToExam: [] },
  { id: 'um-1272', code: '1272', name: 'Fundamentos de Psicología I', year: 1, semester: 1, cycleId: 'um-inicial', requiresToEnroll: [], requiresToExam: [] },
  { id: 'um-1273', code: '1273', name: 'Fundamentos de Psicología II', year: 1, semester: 2, cycleId: 'um-inicial', requiresToEnroll: [{ subjectId: 'um-1272', type: 'PASSED' }], requiresToExam: [] },
  { id: 'um-363', code: '363', name: 'Problemática Filosófica', year: 1, semester: 1, cycleId: 'um-inicial', requiresToEnroll: [], requiresToExam: [] },
  { id: 'um-364', code: '364', name: 'Antropología Filosófica', year: 1, semester: 2, cycleId: 'um-inicial', requiresToEnroll: [], requiresToExam: [] },
  { id: 'um-1274', code: '1274', name: 'Pensamiento Social Argentino', year: 1, semester: 1, cycleId: 'um-inicial', requiresToEnroll: [], requiresToExam: [] },
  { id: 'um-1275', code: '1275', name: 'Biología Humana', year: 1, semester: 1, cycleId: 'um-inicial', requiresToEnroll: [], requiresToExam: [] },
  { id: 'um-368', code: '368', name: 'Anat. y Fisiología Sist. Nervioso', year: 1, semester: 2, cycleId: 'um-inicial', requiresToEnroll: [{ subjectId: 'um-1275', type: 'PASSED' }], requiresToExam: [] },
  { id: 'um-1276', code: '1276', name: 'Psicoestadística', year: 1, semester: 2, cycleId: 'um-inicial', requiresToEnroll: [], requiresToExam: [] },
  { id: 'um-1277', code: '1277', name: 'Semiología', year: 1, semester: 1, cycleId: 'um-inicial', requiresToEnroll: [], requiresToExam: [] },
  { id: 'um-1278', code: '1278', name: 'Estructuración de la Subjetividad', year: 1, semester: 2, cycleId: 'um-inicial', requiresToEnroll: [], requiresToExam: [] },

  // --- AÑO 2 ---
  { id: 'um-373', code: '373', name: 'Psicoanálisis', year: 2, semester: 0, cycleId: 'um-inicial', requiresToEnroll: [{ subjectId: 'um-1273', type: 'PASSED' }, { subjectId: 'um-1278', type: 'PASSED' }], requiresToExam: [] },
  { id: 'um-374', code: '374', name: 'Psicología Evolutiva', year: 2, semester: 0, cycleId: 'um-inicial', requiresToEnroll: [{ subjectId: 'um-1273', type: 'PASSED' }], requiresToExam: [] },
  { id: 'um-1279', code: '1279', name: 'Corrientes Psicológicas Contemp.', year: 2, semester: 0, cycleId: 'um-inicial', requiresToEnroll: [], requiresToExam: [] },
  { id: 'um-1280', code: '1280', name: 'Neurociencia y Ps. Experimental', year: 2, semester: 0, cycleId: 'um-inicial', requiresToEnroll: [{ subjectId: 'um-368', type: 'PASSED' }, { subjectId: 'um-1276', type: 'PASSED' }], requiresToExam: [] },
  
  // --- AÑO 3 ---
  // PASO 2: Añadir un placeholder para una electiva en la grilla.
  { 
    id: 'um-elective-cfp-1', 
    code: 'E-CFP', 
    name: 'Seminario Electivo (CFP)', 
    year: 3, 
    semester: 1, 
    cycleId: 'um-especializacion',
    isSlot: true, // <-- Clave: Indica que es un contenedor.
    type: 'ELECTIVE_CFP', // <-- Clave: Lo vincula al catálogo 'CFP'.
    requiresToEnroll: [ 
      // Aquí puedes poner los requisitos para PODER ELEGIR una materia electiva
      { subjectId: 'um-373', type: 'PASSED' },
      { subjectId: 'um-374', type: 'PASSED' }
    ], 
    requiresToExam: [] 
  },
  // ... resto de las materias de 3er año
];

// PASO 3: Exportar el objeto Syllabus completo, incluyendo el catálogo.
export const curriculumPsiUm: Syllabus = {
  id: "psi-um-2023",
  name: "Plan de Estudios 2023 - Psicología UM",
  institutionId: umInstitution.id,
  faculty: "Facultad de Psicología y Psicopedagogía",
  curriculum: curriculum,
  cycles: cycles,
  electiveCatalog: electiveCatalog, // <-- Clave: Se adjunta el catálogo al plan.
  config: {
    maxEnrolledLimit: 5, // Límite de materias a cursar simultáneamente (ejemplo)
    enrollmentLogic: 'default',
    requiresAllPassedForTesis: true,
  },
};

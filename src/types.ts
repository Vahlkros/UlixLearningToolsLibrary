
// Define los posibles estados de una materia para un usuario.
export type SubjectStatus = 'PENDING' | 'IN_PROGRESS' | 'ENROLLED' | 'PASSED';
// PENDING: La materia aún no se ha cursado.
// IN_PROGRESS: El usuario está cursando actualmente la materia.
// ENROLLED: El usuario ha regularizado la materia (cursada aprobada) pero tiene el final pendiente.
// PASSED: El usuario ha aprobado tanto la cursada como el final.

// Define los tipos de materia que pueden existir en un plan de estudios.
export type SubjectType = 'MANDATORY' | 'ELECTIVE_CFG' | 'ELECTIVE_CFP' | 'PRACTICE' | 'RESEARCH' | 'PRACTICE_AND_RESEARCH' | 'THESIS' | 'LEVELING' | 'UNKNOWN';

// Define el modo de resaltado en la interfaz de usuario al seleccionar una materia.
export type HighlightMode = 'NONE' | 'PREREQUISITES' | 'DEPENDENTS';

// Representa una institución educativa.
export interface Institution {
  id: string; // ID único para la institución (ej: 'uba').
  name: string; // Nombre completo (ej: 'Universidad de Buenos Aires').
  shortName?: string; // Nombre corto (ej: 'UBA').
}

// Representa un ciclo académico dentro de un plan de estudios (ej. CBC, 1er Ciclo, etc.).
export interface Cycle {
  id: string;
  name: string;
  shortName: string;
  color: 'indigo' | 'teal' | 'rose'; // Color para la UI.
  isIntroductory?: boolean; // True si es un ciclo introductorio que se puede colapsar en la UI.
}

// Define un prerrequisito para una materia.
export interface Prerequisite {
  subjectId: string;
  // Define el estado requerido para la materia prerrequisito.
  // PASSED = Aprobada (final), ENROLLED = Regular (cursada).
  type: 'PASSED' | 'ENROLLED';
}

// Representa una materia dentro de un plan de estudios.
export interface Subject {
  id: string; // ID único para la materia.
  code: string; // Código de la materia en la institución (ej. 'PSI-201').
  name: string; // Nombre completo de la materia.
  year: number; // Año sugerido en el que se cursa la materia.
  semester: number; // Cuatrimestre: 0 para anual, 1 para el primero, 2 para el segundo.
  cycleId: string; // ID del ciclo al que pertenece.
  chair?: string; // Nombre de la cátedra.
  durationLabel?: string; // Etiqueta de duración (ej. 'Anual', 'Cuatrimestral').

  requiresToEnroll: Prerequisite[]; // Correlatividades necesarias para inscribirse a la cursada.
  requiresToExam: Prerequisite[]; // Correlatividades necesarias para rendir el final.

  isSimultaneous?: boolean; // Indica si se puede cursar en simultáneo con sus correlativas.
  isSlot?: boolean; // True si es un espacio para una materia electiva que el usuario debe elegir.
  type?: SubjectType; // Tipo de materia (obligatoria, electiva, etc.).

  // NUEVOS CAMPOS (Obligatorios para la nueva lógica)
  institutionId: string;
  carreraId: string;
  // Reemplazamos o complementamos la lógica de duración
  duracion: 'anual' | 'cuatrimestral';
  seDictaEn: number[]; // Array de números: [1] (1er cuat), [2] (2do cuat), o [1, 2] (ambos)
  // NUEVO CAMPO
  area?: string; // Ej: "Psicología Clínica", "Derecho Penal", "Ciencias Básicas"



}

// --- Tipos para el Catálogo de Materias Electivas --- //

export interface ElectiveItem {
  code: string;
  name: string;
  req: string; // Requisitos definidos como texto.
}

export interface ElectiveArea {
  area: string;
  subjects: ElectiveItem[];
}

// export interface ElectiveCatalogData {
//  CFG: ElectiveItem[]; // Formación General
//  CFP: ElectiveArea[]; // Formación Profesional
//  PRACTICES: ElectiveItem[]; // <--- ¡ACTUALIZADO! Separado
//  RESEARCH: ElectiveItem[];  // <--- ¡ACTUALIZADO! Separado
//}

// --- ELECTIVAS GENÉRICAS ---

// Definimos los dos tipos de contenido posible: Lista de materias o Áreas temáticas
export type ElectiveContent = ElectiveItem[] | ElectiveArea[];


// electivas especificas innecesariamente hardcoded
// export interface ElectiveCatalogData {
//   CFG: ElectiveItem[]; // Formación General
//   CFP: ElectiveArea[]; // Formación Profesional
//   PRACTICES: ElectiveItem[]; // <--- ¡ACTUALIZADO! Separado
//   RESEARCH: ElectiveItem[];  // <--- ¡ACTUALIZADO! Separado
// }

// Definimos la estructura de un "Grupo de Electivas" genérico
export interface ElectiveGroup {
  label: string;          // Título legible (ej: "Formación General", "Prácticas")
  type: 'list' | 'areas'; // Para que la UI sepa cómo renderizarlo
  content: ElectiveContent; 
}

// El catálogo ahora es un objeto dinámico donde la clave puede ser cualquier ID
// (Idealmente coincidirá con un cycleId o una categoría definida)
export interface ElectiveCatalog {
  [groupId: string]: ElectiveGroup;
}

/* Ejemplo de uso en JSON:
   {
     "cfg": { 
       "label": "Formación General", 
       "type": "list", 
       "content": [ ...materias... ] 
     },
     "cfp": { 
       "label": "Formación Profesional", 
       "type": "areas", 
       "content": [ { "area": "Clínica", "subjects": [...] } ] 
     }
   }
*/

// Alias para compatibilidad con componentes que usan "Requirement"
export type Requirement = Prerequisite;

// --- SYLLABUS ACTUALIZADO --- Representa el plan de estudios para una carrera específica en una institución.
export interface Syllabus {
  id: string; // ID único para el plan de estudios (ej. 'psi-uba-2013').
  name: string; // Nombre del plan (ej. 'Plan de Estudios 2013 - Psicología').
  shortName: string; // Nombre corto del plan (ej. 'Plan 2013').
  institutionId: string; // ID de la institución a la que pertenece.
    // REFACTORIZADO: Antes 'faculty: string'
  subInstitution?: {
    name: string;      // "Facultad de Psicología"
    shortName?: string; // "Psico"
  };
  curriculum: Subject[]; // Lista de todas las materias en el plan.
  cycles: Cycle[]; // Lista de los ciclos académicos.
  // REFACTORIZADO: Usamos el tipo genérico
  electiveCatalog?: ElectiveCatalog; // <--- ¡NUEVO! Catálogo de electivas (opcional).
  config?: { // Configuraciones y reglas específicas del plan.
    maxEnrolledLimit?: number; // Límite de materias para inscribirse por período.
    enrollmentLogic?: string; // Lógica de inscripción especial (ej. 'UBA', 'STANDARD').
    requiresAllPassedForTesis?: boolean; // Indica si se requiere tener todo aprobado para la tesis.
  };
}

// Representa el progreso del usuario en un plan de estudios.
export interface UserProgress {
  [subjectId: string]: SubjectStatus;
}

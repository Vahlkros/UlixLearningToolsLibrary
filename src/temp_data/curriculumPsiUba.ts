
import type { Syllabus, Subject, Cycle, ElectiveCatalogData } from "../types";
import { ubaInstitution } from "../temp_data/ubaInstitution";
// Este archivo contiene los datos de las materias de la carrera, es en extremo importante
const cycles: Cycle[] = [
  { id: 'cbc', name: 'Ciclo Básico Común', shortName: 'CBC', color: 'indigo', isIntroductory: true },
  { id: 'cfg', name: 'Ciclo de Formación General', shortName: 'CFG', color: 'teal' },
  { id: 'cfp', name: 'Ciclo de Formación Profesional', shortName: 'CFP', color: 'rose' },
];




const originalCurriculum: Omit<Subject, 'durationLabel' | 'requiresToExam'>[] = [
  // --- Ciclo CBC ---
  { id: 'ipc', code: '40', name: 'Introducción al Pensamiento Científico', year: 1, semester: 1, cycleId: 'cbc', requiresToEnroll: [] },
  { id: 'icse', code: '41', name: 'Introd. al Conocimiento de la Sociedad y el Estado', year: 1, semester: 1, cycleId: 'cbc', requiresToEnroll: [] },
  { id: 'psicbc', code: '15', name: 'Psicología (CBC)', year: 1, semester: 1, cycleId: 'cbc', requiresToEnroll: [] },
  { id: 'bio', code: '08', name: 'Biología (CBC)', year: 1, semester: 2, cycleId: 'cbc', requiresToEnroll: [] },
  { id: 'semio', code: '42', name: 'Semiología', year: 1, semester: 2, cycleId: 'cbc', requiresToEnroll: [] },
  { id: 'math', code: '09', name: 'Matemáticas', year: 1, semester: 2, cycleId: 'cbc', requiresToEnroll: [] },

  // --- Ciclo CFG ---
  { id: 'ppb', code: '1044', name: 'Proc. Psicológicos Básicos', year: 2, semester: 1, cycleId: 'cfg', requiresToEnroll: [] },
  { id: 'est', code: '060', name: 'Estadística', year: 2, semester: 1, cycleId: 'cfg', requiresToEnroll: [] },
  { id: 'psoc', code: '035', name: 'Psicología Social', year: 2, semester: 1, cycleId: 'cfg', requiresToEnroll: [] },
  { id: 'freud', code: '049', name: 'Psicoanálisis: Freud', year: 2, semester: 0, cycleId: 'cfg', requiresToEnroll: [] },
  { id: 'aprend', code: '1046', name: 'Psicología del Aprendizaje', year: 2, semester: 2, cycleId: 'cfg', requiresToEnroll: [] },
  { id: 'neuro', code: '048', name: 'Neurofisiología', year: 2, semester: 2, cycleId: 'cfg', requiresToEnroll: [] },
  { id: 'idioma1', code: '835', name: 'Idioma I (Ing/Fra)', year: 3, semester: 1, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'ppb', type: 'PASSED' }, { subjectId: 'freud', type: 'PASSED' }] },
  { id: 'idioma2', code: '836', name: 'Idioma II (Ing/Fra)', year: 3, semester: 2, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'idioma1', type: 'PASSED' }] },
  { id: 'hist', code: '118', name: 'Historia de la Psicología', year: 3, semester: 1, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'ppb', type: 'PASSED' }, { subjectId: 'freud', type: 'PASSED' }] },
  { id: 'meto', code: '061', name: 'Metodología Inv.', year: 3, semester: 1, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'est', type: 'PASSED' }] },
  { id: 'salud', code: '065', name: 'Salud Pública y Mental', year: 3, semester: 1, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'psoc', type: 'PASSED' }] },
  { id: 'grupos', code: '063', name: 'T. y T. de Grupos', year: 3, semester: 2, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'psoc', type: 'PASSED' }, { subjectId: 'freud', type: 'PASSED' }] },
  { id: 'niñez', code: '053', name: 'Ps. Evolutiva: Niñez', year: 3, semester: 2, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'freud', type: 'PASSED' }, { subjectId: 'aprend', type: 'PASSED' }] },
  { id: 'adol', code: '055', name: 'Ps. Evolutiva: Adolescencia', year: 4, semester: 1, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'niñez', type: 'PASSED' }] },
  { id: 'psicopat', code: '037', name: 'Psicopatología', year: 4, semester: 0, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'neuro', type: 'PASSED' }, { subjectId: 'ppb', type: 'PASSED' }, { subjectId: 'freud', type: 'PASSED' }, { subjectId: 'niñez', type: 'PASSED' }, { subjectId: 'adol', type: 'ENROLLED' }] },
  { id: 'explora1', code: '059', name: 'Exploración y Diag. I', year: 4, semester: 1, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'est', type: 'PASSED' }, { subjectId: 'ppb', type: 'PASSED' }, { subjectId: 'psicopat', type: 'ENROLLED' }] },
  { id: 'explora2', code: '113', name: 'Exploración y Diag. II', year: 4, semester: 2, cycleId: 'cfg', requiresToEnroll: [{ subjectId: 'explora1', type: 'PASSED' }] },
  { id: 'slot_cfg_1', code: 'E-CFG', name: 'Materia Electiva (CFG)', year: 4, semester: 1, isSlot: true, type: 'ELECTIVE_CFG', cycleId: 'cfg', requiresToEnroll: [] },
  { id: 'slot_cfg_2', code: 'E-CFG', name: 'Materia Electiva (CFG)', year: 4, semester: 2, isSlot: true, type: 'ELECTIVE_CFG', cycleId: 'cfg', requiresToEnroll: [] },

  // --- Ciclo CFP ---
  { id: 'etica', code: '071', name: 'Ps. Ética y DDHH', year: 5, semester: 1, cycleId: 'cfp', requiresToEnroll: [{ subjectId: 'hist', type: 'PASSED' }, { subjectId: 'meto', type: 'PASSED' }, { subjectId: 'salud', type: 'PASSED' }] },
  { id: 'insti', code: '144', name: 'Psicología Institucional', year: 5, semester: 1, cycleId: 'cfp', requiresToEnroll: [{ subjectId: 'salud', type: 'PASSED' }, { subjectId: 'grupos', type: 'PASSED' }] },
  { id: 'educa', code: '083', name: 'Psicología Educacional', year: 5, semester: 1, cycleId: 'cfp', requiresToEnroll: [{ subjectId: 'aprend', type: 'PASSED' }, { subjectId: 'adol', type: 'PASSED' }] },
  { id: 'slot_cfp_1', code: 'E-CFP', name: 'Electiva de Área (CFP)', year: 5, semester: 1, isSlot: true, type: 'ELECTIVE_CFP', cycleId: 'cfp', requiresToEnroll: [] },
  { id: 'slot_cfp_2', code: 'E-CFP', name: 'Electiva de Área (CFP)', year: 5, semester: 2, isSlot: true, type: 'ELECTIVE_CFP', cycleId: 'cfp', requiresToEnroll: [] },
  { id: 'prac_obli', code: 'OBL', name: 'Materia de Área (PRACTICE)', year: 5, semester: 1, type: 'PRACTICE', cycleId: 'cfp', requiresToEnroll: [{ subjectId: 'psicopat', type: 'PASSED' }, { subjectId: 'explora2', type: 'PASSED' }, { subjectId: 'salud', type: 'PASSED' }] },
  { id: 'slot_cfp_3', code: 'E-CFP', name: 'Electiva de Área (CFP)', year: 5, semester: 2, isSlot: true, type: 'ELECTIVE_CFP', cycleId: 'cfp', requiresToEnroll: [] },
  { id: 'trabajo', code: '040', name: 'Psicología del Trabajo', year: 5, semester: 2, cycleId: 'cfp', requiresToEnroll: [{ subjectId: 'psoc', type: 'PASSED' }, { subjectId: 'grupos', type: 'PASSED' }] },
  { id: 'clinica', code: '114', name: 'Clínica de Adultos', year: 5, semester: 2, cycleId: 'cfp', requiresToEnroll: [{ subjectId: 'psicopat', type: 'PASSED' }, { subjectId: 'explora1', type: 'PASSED' }] },
  { id: 'juridica', code: '768', name: 'Psicología Jurídica', year: 5, semester: 2, cycleId: 'cfp', requiresToEnroll: [{ subjectId: 'psoc', type: 'PASSED' }, { subjectId: 'psicopat', type: 'PASSED' }] },
  { id: 'emergencia', code: '070', name: 'Emerg. e Interconsultas', year: 6, semester: 1, cycleId: 'cfp', requiresToEnroll: [{ subjectId: 'salud', type: 'PASSED' }, { subjectId: 'psicopat', type: 'PASSED' }] },
  { id: 'tesis', code: 'TFI', name: 'Requisito Tesis', year: 6, semester: 1, type: 'THESIS', cycleId: 'cfp', requiresToEnroll: [{ subjectId: 'prac_obli', type: 'PASSED' }] }
];

const curriculum: Subject[] = originalCurriculum.map(subject => ({
  ...subject,
  durationLabel: subject.semester === 0 ? 'ANUAL' : 'CUATRIMESTRAL',
  requiresToExam: subject.requiresToEnroll.map(req => ({ ...req, type: 'PASSED' }))
}));



// 4. Catálogo de Materias Electivas (Agregado)
const electiveCatalog: ElectiveCatalogData = {
  CFG: [
    { code: '51', name: 'Psicoanálisis: Escuela Inglesa Cát. I', req: 'Psicoanálisis: Freud' },
    { code: '52', name: 'Psicoanálisis: Escuela Inglesa Cát. II', req: 'Psicoanálisis: Freud' },
    { code: '57', name: 'Psicoanálisis: Escuela Francesa Cát. I', req: 'Psicoanálisis: Freud' },
    { code: '122', name: 'Psicoanálisis: Escuela Francesa Cát. II', req: 'Psicoanálisis: Freud' },
    { code: '78', name: 'Psicología Fenomenológica y Existencial', req: 'Psicoanálisis: Freud - Historia de la Psicología' },
    { code: '79', name: 'Psicoanálisis: Psicología del Yo', req: 'Psicoanálisis: Freud' },
    { code: '80', name: 'Psicología de la Tercera Edad y Vejez', req: 'Psicopatología' },
    { code: '82', name: 'Psicodiagnóstico: Rorschach', req: 'Exploración II' },
    { code: '87', name: 'Problemas Sociológicos en Psicología', req: 'Ciclo Básico Común' },
    { code: '89', name: 'Problemas Antropológicos en Psicología', req: 'Ciclo Básico Común' },
    { code: '90', name: 'Biología del Comportamiento', req: 'Ciclo Básico Común' },
    { code: '96', name: 'Problemas Filosóficos en Psicología', req: 'Ciclo Básico Común' },
    { code: '780', name: 'Análisis y Modificación de la Conducta', req: 'Exploración II' },
    { code: '806', name: 'Psicoanálisis: Orientación Lacaniana. Clínica y Escritura.', req: 'Psicoanálisis: Freud' },
    { code: '798', name: 'Construcción de los Conceptos Psicoanalíticos', req: 'Psicoanálisis: Freud' },
    { code: '810', name: 'Psicología Política Cát. II', req: 'Psicología Social' },
    { code: '860', name: 'Psicología de la Personalidad', req: 'Proc. Psicológicos Básicos - Psicología Social' }
  ],
  CFP: [
    {
      area: 'Área Clínica',
      subjects: [
        { code: '43', name: 'Clínica de Niños y Adolescentes', req: 'Exploración II' },
        { code: '81', name: 'Fisiopatología y Enfermedades Psicosomáticas', req: 'Exploración II' },
        { code: '91', name: 'Neuropsicología', req: 'Neurofisiología' },
        { code: '158', name: 'Teoría y Técnica de la Clínica Sistémica', req: 'Exploración II' },
        { code: '616', name: 'Psicofarmacología', req: 'Exploración II' },
        { code: '654', name: 'Clínica Psicoanalítica Cát. I', req: 'Exploración II' },
        { code: '770', name: 'Clínica de las Toxicomanías y el Alcoholismo', req: 'Exploración II' },
        { code: '771', name: 'Teoría y Técnica de la Clínica Cognitivo Comportamental', req: 'Exploración II' },
        { code: '807', name: 'Usos del Síntoma', req: 'Exploración II' },
        { code: '808', name: 'Clínica de la Discapacidad y Problemas en el Desarrollo Infantil', req: 'Exploración II' },
        { code: '815', name: 'Clínica de las Anorexias, las Bulimias y la Obesidad', req: 'Exploración II' },
        { code: '635', name: 'Diagnóstico y Abordaje de las Crisis Infanto Juveniles', req: 'Exploración II' },
        { code: '658', name: 'Metodología Psicoanalítica Cát. II', req: 'Exploración II' },
        { code: '814', name: 'Clínica del Autismo y la Psicosis en la Infancia', req: 'Exploración II' }
      ]
    },
    {
      area: 'Área Educacional',
      subjects: [
        { code: '85', name: 'Psicopedagogía Clínica', req: 'Adolescencia - Salud Pública - Grupos' },
        { code: '86', name: 'Orientación Vocacional y Ocupacional', req: 'Adolescencia - Salud Pública - Grupos' },
        { code: '136', name: 'Psicología de la Discapacidad', req: 'Adolescencia - Salud Pública - Grupos' },
        { code: '660', name: 'Informática, Educación y Sociedad', req: 'Adolescencia - Salud Pública - Grupos' },
        { code: '831', name: 'Psicología de la Discapacidad Cát. II', req: 'Adolescencia - Salud Pública - Grupos' },
        { code: '848', name: 'Mediación Tecnológica en la Construcción de Conocimiento', req: 'Adolescencia - Salud Pública' }
      ]
    },
    {
      area: 'Área Trabajo',
      subjects: [
        { code: '662', name: 'Selección e Incorporación de Personal', req: 'Psicología del Trabajo' },
        { code: '719', name: 'Psicologia aplicada a las organizaciones', req: 'Psicología del Trabajo' },
        { code: '657', name: 'Proceso de Reinserción Laboral', req: 'Psicología del Trabajo' }
      ]
    },
    {
      area: 'Área Justicia',
      subjects: [
        { code: '191', name: 'Intervenciones Psicológico-Forenses en Patologías Familiares', req: 'Exploración II' },
        { code: '692', name: 'Psicología del Delito y del Delincuente', req: 'Exploración II' },
        { code: '781', name: 'Victimología', req: 'Exploración II' },
        { code: '782', name: 'Técnicas Psicológicas en el Ámbito Jurídico', req: 'Exploración II' },
        { code: '691', name: 'Niños y Adolescentes en Conflicto con la Ley Penal', req: 'Exploración II' },
        { code: '803', name: 'Criminología Cát. II', req: 'Exploración II' },
        { code: '119', name: 'Instituciones Forenses', req: 'Psicología Jurídica' },
        { code: '601', name: 'El Trabajo con Familias en el Ámbito Jurídico', req: 'Psicología Jurídica' },
        { code: '718', name: 'La Actividad Pericial en Psicología Jurídica', req: 'Psicología Jurídica' },
        { code: '847', name: 'Acogimiento y Adopción', req: 'Salud Pública y Mental' },
        { code: '858', name: 'El Rol del Psicólogo en el Ministerio Público Fiscal', req: 'Psicología Jurídica' }
      ]
    },
    {
      area: 'Área Social - Comunitaria',
      subjects: [
        { code: '67', name: 'Psicología Preventiva', req: 'Salud Pública - Grupos - Adolescencia' },
        { code: '84', name: 'Estrategias de Intervención Comunitaria', req: 'Salud Pública - Grupos - Adolescencia' },
        { code: '105', name: 'Introducción a los Estudios del Género', req: 'Salud Pública - Grupos - Adolescencia' },
        { code: '607', name: 'Psicología Aplicada al Deporte', req: 'Salud Pública - Grupos - Adolescencia' },
        { code: '816', name: 'El Rol del Psicólogo en el Equipo Interdisciplinario de Salud', req: 'Salud Pública - Grupos - Adolescencia' },
        { code: '189', name: 'Epidemiología', req: 'Salud Pública - Grupos - Adolescencia' },
        { code: '632', name: 'Ámbito Comunitario: Familia y Enfermedad Crónica', req: 'Salud Pública - Grupos' },
        { code: '638', name: 'Salud Mental y Desinstitucionalización', req: 'Salud Pública - Grupos' },
        { code: '698', name: 'Experiencia de Trabajo Interdisciplinario en Comunidad', req: 'Salud Pública - Grupos' },
        { code: '707', name: 'Adicciones. Un abordaje Clínico - Comunitario', req: 'Salud Pública - Grupos' },
        { code: '786', name: 'Psicólogo en Centros de Atención Primaria', req: 'Salud Pública - Grupos' },
        { code: '788', name: 'Promoción de la Salud en Adolescentes', req: 'Salud Pública - Grupos' },
        { code: '805', name: 'Violencia. Modos de Intervención Socio Comunitarios', req: 'Salud Pública - Grupos' },
        { code: '811', name: 'Psicología del Deporte y Actividad Física', req: 'Salud Pública - Grupos' },
        { code: '825', name: 'Promoción de la Salud Sexual y Reproductiva', req: 'Salud Pública - Grupos' },
        { code: '826', name: 'Intervenciones con Jóvenes en Vulnerabilidad', req: 'Salud Pública - Grupos' },
        { code: '842', name: 'Prevención de Violencias basadas en Género', req: 'Salud Pública - Grupos' },
        { code: '852', name: 'Abordaje Comunitario en Barrios Vulnerables', req: 'Salud Pública - Grupos' },
        { code: '829', name: 'Práctica Comunitaria con Adultos Mayores', req: 'Salud Pública - Grupos' }
      ]
    }
  ],
  PRACTICES: [
    { code: '109', name: 'Clínica de la Urgencia', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '125', name: 'Orientación Psicosomática. Hospital Durand.', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '126', name: 'La Clínica en la Emergencia', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '128', name: 'Variantes en la Consulta Ambulatoria', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '130', name: 'Clínica de Niños y Adolescentes: Formaciones del Síntoma', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '135', name: 'Hospital de Niños Dr. R. Gutiérrez', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '138', name: 'Clínica de las Adicciones: Abordaje Interdisciplinario', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '161', name: 'Clínica con Púberes y Adolescentes en el Hospital', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '639', name: 'Práctica Clínica Psicoanalítica de Niños (Comunitaria)', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '687', name: 'Fundamentos Clínicos del Acompañamiento Terapéutico', req: 'Psicopatología - Salud Pública - Grupos - Exploración I/II' },
    { code: '689', name: 'Atención Psicológica en un Hospital', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '703', name: 'Neuropsicología Práctica: Técnicas de Evaluación', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '721', name: 'Psicología Perinatal', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '722', name: 'El Juego en los Límites: Clínica en Problemas del Desarrollo', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '726', name: 'Problemática Clínica en Niñez, Adolescencia y Familia', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '772', name: 'Práctica Clínica en Anorexias, Bulimias y Obesidad', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '779', name: 'Una Perspectiva Antropológica en la Clínica', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '812', name: 'Clínica en las Instituciones Públicas', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '817', name: 'Abordaje de las Patologías del Acto: Clínica en los Bordes', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '820', name: 'Clínica de los Trastornos de la Personalidad y las Psicosis', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '822', name: 'Tratamiento el Padecimiento Subjetivo en Exp. Analítica', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '824', name: 'Psicólogo en Tecnologías de Reproducción Asistida', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '851', name: 'Psicología Aeronáutica y Factores Humanos', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '857', name: 'Diagnóstico y tratamiento en Trastorno del Espectro Autista', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '861', name: 'Clínica Sistémica: Familia y Pareja', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '862', name: 'Clínica Analítica de las Psicosis', req: 'Psicopatología - Salud Pública - Exploración I/II' },
    { code: '827', name: 'La Angustia en la Experiencia Analítica', req: 'Psicopatología - Salud Pública - Exploración I/II' }
  ],
  RESEARCH: [
    { code: '775', name: 'La Psicología en el Ámbito Jurídico. Estudio Cualitativo.', req: 'Salud Pública y Mental' },
    { code: '819', name: 'Evaluación Psicológica en Contexto.', req: 'Salud Pública y Mental' },
    { code: '844', name: 'Terapia Cognitivo Conductual e Investigación Clínica.', req: 'Salud Pública y Mental' },
    { code: '845', name: 'Investigación en Psicología del Envejecimiento.', req: 'Salud Pública y Mental' },
    { code: '846', name: 'Problemas Bioéticos en Educación Sexual Integral', req: 'Salud Sexual' },
    { code: '849', name: 'Bioética en Instituciones de Salud', req: 'Salud Pública y Mental' },
    { code: '850', name: 'Investigaciones en Salud Mental y Derechos.', req: 'Salud Pública y Mental' },
    { code: '856', name: 'Investigación Clínica y Prevención en Primera Infancia.', req: 'Salud Pública y Mental' },
    { code: '859', name: 'Cine y Psicología. Abordaje Metodológico.', req: 'Historia de la Psicología' }
  ]
};

// Objeto principal del Plan de Estudios
export const curriculumPsiUba: Syllabus = {
  id: "psi-uba-2023",
  name: "Plan de Estudios 2023 - Psicología UBA",
  institutionId: ubaInstitution.id,
  faculty: "Facultad de Psicología",
  curriculum: curriculum,
  cycles: cycles,
  electiveCatalog: electiveCatalog,
  config: {
    maxEnrolledLimit: 4,
    enrollmentLogic: 'UBA',
    requiresAllPassedForTesis: true,
  },
};



# Blueprint: PsicoPlan Admin

## Visión General

PsicoPlan Admin es una aplicación web que funciona como un sistema de gestión de contenido (CMS) para la base de datos de planes de estudio de psicología. Permite a los administradores ver, crear, editar y eliminar datos sobre instituciones, carreras, planes de estudio y materias, que luego serán consumidos por la aplicación principal PsicoPlan.

## Arquitectura y Diseño (Versión Actual)

*   **Framework:** React con Vite y TypeScript.
*   **Estructura de Datos:** Los tipos principales (`Institution`, `Syllabus`, `Subject`, etc.) están definidos en `src/types.ts`.
*   **Datos Temporales:** El proyecto utiliza datos de prueba estáticos ubicados en el directorio `src/temp_data/` para simular una base de datos.
*   **Componente Inicial:** La aplicación renderiza un componente `<Migrator />`, que parece ser una herramienta de desarrollo inicial.

## Plan de Desarrollo Actual

**Objetivo:** Transformar la aplicación base en un panel de administración funcional para los planes de estudio.

**Pasos:**

1.  **Reestructurar `App.tsx`:** Reemplazar el componente `<Migrator />` por un nuevo componente `Dashboard` que servirá como la interfaz principal de la aplicación.
2.  **Crear Componente `SyllabusList`:** Implementar un componente que obtenga y muestre una lista de los planes de estudio disponibles desde los datos temporales.
3.  **Aplicar Estilo Moderno:**
    *   Implementar un tema oscuro consistente en toda la aplicación.
    *   Utilizar CSS para crear un diseño limpio, con buen espaciado y una jerarquía visual clara.
    *   Mejorar la tipografía para una mejor legibilidad.
    *   Diseñar tarjetas interactivas para mostrar cada plan de estudios.
4.  **Crear Componente `Dashboard`:** Desarrollar el layout principal del panel de administración que contendrá la barra lateral de navegación y el área de contenido principal.


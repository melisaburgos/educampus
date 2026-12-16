# Hooks de React en EduCampus

## 1. Introducción

Los hooks son funciones de React que permiten gestionar
estados, efectos secundarios y otras funcionalidades
dentro de los componentes funcionales.

En EduCampus se utilizan para gestionar la información,
la interacción con el usuario y la optimización del código.

## 2. Hooks utilizados

| Hook | Función | Aplicación en EduCampus |
|---|---|---|
| useState | Gestiona el estado. | Formularios, buscador, modal y alumnos. |
| useEffect | Gestiona efectos secundarios. | Apertura y cierre del modal. |
| useMemo | Memoriza resultados de cálculos. | Filtrado de alumnos. |
| useCallback | Memoriza referencias de funciones. | Función de registro de alumnos. |
| useContext | Permite acceder al contexto. | Acceso al estado global de alumnos. |
| useRef | Mantiene una referencia a un elemento. | Acceso al elemento HTML dialog. |

## 3. Hook personalizado: useAlumnos

Ubicación: `frontend/src/hooks/useAlumnos.ts`

Se ha creado un hook personalizado que permite acceder
al contexto de los alumnos y reutilizar esta lógica
en diferentes componentes.

También comprueba que el contexto esté disponible
antes de devolver sus datos y funciones.

## 4. Optimización y reutilización

Se utiliza useMemo para evitar cálculos innecesarios
durante el filtrado de alumnos y useCallback para
mantener estable la referencia de la función de registro.

El hook personalizado permite reducir la repetición
de código y facilita el mantenimiento de la aplicación.

## 5. Comprobaciones

- Compilación mediante npm run build: correcta.
- Análisis mediante npm run lint: sin errores.
- Comprobación de los hooks mediante la interfaz gráfica.

## 6. Conclusión

El uso de hooks permite organizar mejor la lógica
de EduCampus, reutilizar funcionalidades y gestionar
el comportamiento de la interfaz de forma eficiente.
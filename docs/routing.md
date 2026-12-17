# Rutas y navegación de EduCampus

## 1. Introducción

Se utiliza React Router para navegar entre las
diferentes páginas sin recargar la aplicación.

## 2. Estructura de rutas

| Ruta | Página |
|---|---|
| / | Inicio |
| /alumnos | Gestión de alumnos |
| /profesores | Profesores |
| /matriculas | Matrículas |
| /asignaturas | Asignaturas |
| /calendario | Calendario académico |
| * | Página 404 |

## 3. Implementación

- BrowserRouter: habilita la navegación.
- Routes y Route: definen las rutas disponibles.
- useNavigate: permite cambiar de página.
- useLocation: identifica la ruta activa.
- Link: permite navegar entre páginas.

## 4. Página 404

Cuando el usuario accede a una ruta inexistente,
se muestra una página de error con un enlace
para regresar al inicio.

## 5. Conclusión

La navegación permite organizar EduCampus en
diferentes secciones, reutilizando la cabecera,
el menú lateral y el pie de página.

Las secciones de profesores, matrículas, asignaturas
y calendario están preparadas para su desarrollo posterior.

## 6. Lazy Loading

Se ha implementado la carga diferida de componentes mediante
React.lazy y Suspense para optimizar la carga inicial de EduCampus.

La página de Inicio se carga directamente, mientras que los
componentes Alumnos, Seccion y NotFound se cargan bajo demanda.

Se ha comprobado su funcionamiento mediante la pestaña Network
de las herramientas de desarrollo de Chrome, verificando que
los componentes secundarios se descargan al acceder a ellos.
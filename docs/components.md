# Componentes reutilizables de EduCampus

## 1. Introducción

En esta fase del desarrollo de EduCampus se han creado
componentes reutilizables utilizando React, TypeScript
y Tailwind CSS.

El objetivo es dividir la interfaz de la aplicación en
elementos independientes que puedan reutilizarse en
diferentes apartados, evitando la duplicación de código
y facilitando su mantenimiento.

Cada componente tiene una responsabilidad específica y
utiliza propiedades tipadas mediante TypeScript cuando
es necesario.

## 2. Componentes desarrollados

Se han desarrollado once componentes para construir la
interfaz de EduCampus, incluyendo botones, campos de
entrada, tarjetas, tablas, buscadores, formularios,
ventanas modales y elementos de navegación.

Los componentes se encuentran en la carpeta
`frontend/src/components/`.

A continuación, se documenta la finalidad, las propiedades
y las características de cada uno de ellos.

### 2.1. Button.tsx

**Ubicación:** `frontend/src/components/Button.tsx`

Componente reutilizable que permite crear botones con diferentes
estilos y funcionalidades mediante propiedades tipadas con
TypeScript.

#### Props del componente

| Propiedad | Tipo | Descripción |
|---|---|---|
| children | React.ReactNode | Contenido del botón. |
| onClick | Función opcional | Acción al pulsar el botón. |
| variant | primary, secondary, danger | Variante visual. |
| type | button, submit, reset | Tipo de botón. |
| disabled | boolean | Permite desactivar el botón. |

#### Estilos

Se utiliza Tailwind CSS para definir los colores, bordes,
espaciado, transiciones y estados del botón.

#### Reutilización

Este componente podrá utilizarse en formularios de alumnos,
profesores, matrículas, asignaturas y otras funcionalidades
de EduCampus, evitando la duplicación de código.

### 2.2. Input.tsx

**Ubicación:** `frontend/src/components/Input.tsx`

Componente reutilizable que permite crear campos de entrada
para los diferentes formularios de EduCampus.

#### Props del componente

| Propiedad | Tipo | Descripción |
|---|---|---|
| name | string | Identificador del campo. |
| label | string | Título visible del campo. |
| type | string (tipos permitidos) | Tipo de entrada de datos. |
| placeholder | string | Texto orientativo del campo. |
| value | string | Valor actual del campo. |
| onChange | Función | Actualiza el valor introducido. |
| required | boolean | Indica si el campo es obligatorio. |
| disabled | boolean | Permite desactivar el campo. |

#### Gestión del estado

Se utiliza el hook `useState` en el componente padre
para almacenar y actualizar el valor introducido.

#### Estilos

Se utiliza Tailwind CSS para definir los bordes, colores,
espaciado y estados de interacción.

#### Reutilización

Este componente podrá utilizarse en formularios de alumnos,
profesores, asignaturas, matrículas e inicio de sesión.

### 2.3. Card.tsx

**Ubicación:** `frontend/src/components/Card.tsx`

Componente reutilizable que permite mostrar información,
estadísticas y otros contenidos mediante tarjetas.

#### Props del componente

| Propiedad | Tipo | Descripción |
|---|---|---|
| title | string | Título de la tarjeta. |
| children | ReactNode | Contenido que se mostrará dentro de la tarjeta. |
| description | string (opcional) | Descripción adicional de la tarjeta. |

#### Composición de componentes

Mediante la propiedad `children`, el componente permite
incorporar diferentes contenidos, como textos, números,
botones, formularios u otros componentes de React.

Esto facilita la composición de componentes y permite
reutilizar una misma estructura para diferentes funcionalidades.

#### Renderizado condicional

La propiedad `description` es opcional, por lo que solamente
se mostrará cuando se proporcione un valor.

#### Estilos

Se utiliza Tailwind CSS para definir el fondo, los bordes,
las sombras, el espaciado y la apariencia de las tarjetas.

También se utiliza Grid para organizar las tarjetas mediante
un diseño responsive, adaptado a diferentes tamaños de pantalla.

#### Reutilización

Este componente podrá utilizarse en diferentes áreas de
EduCampus, especialmente en el panel de administración
y en el área del alumno.

Algunos ejemplos de uso son:

- Total de alumnos.
- Total de profesores.
- Matrículas activas.
- Matrículas pendientes.
- Información académica.
- Resumen de trámites administrativos.

#### Pruebas de funcionamiento

Para comprobar su funcionamiento, se han incorporado cuatro
tarjetas en App.tsx utilizando el mismo componente con
diferentes títulos y contenidos.

Los datos utilizados inicialmente son ficticios y serán
sustituidos posteriormente por información procedente
de la API o del estado global de la aplicación.

### 2.4. DataTable.tsx

**Ubicación:** `frontend/src/components/DataTable.tsx`

Componente reutilizable que permite mostrar información
mediante tablas dinámicas, utilizando tipos genéricos
de TypeScript.

#### Props del componente

| Propiedad | Tipo | Descripción |
|---|---|---|
| data | T[] | Array de registros que se mostrarán. |
| columns | Column<T>[] | Definición de las columnas de la tabla. |
| header | string | Título de cada columna. |
| render | (item: T) => ReactNode | Define el contenido de cada celda. |

#### Tipado de datos

Se utilizan tipos genéricos de TypeScript para permitir
que el componente trabaje con diferentes estructuras
de datos.

Para comprobar su funcionamiento, se ha creado la interfaz
Alumno en el archivo `frontend/src/types/Alumno.ts`.

#### Renderizado dinámico

Se utiliza el método map() para recorrer los registros
y generar automáticamente las filas y columnas de la tabla.

#### Estilos

Se utiliza Tailwind CSS para definir los colores, bordes,
espaciado y efectos visuales de las filas.

También se permite el desplazamiento horizontal de la tabla
en pantallas pequeñas.

#### Reutilización

El componente podrá utilizarse para mostrar:

- Alumnos.
- Profesores.
- Asignaturas.
- Matrículas.
- Trámites administrativos.

#### Pruebas de funcionamiento

Se ha comprobado el funcionamiento del componente
en App.tsx utilizando tres registros ficticios de alumnos
tipados mediante la interfaz Alumno.

Posteriormente, estos datos procederán del estado global
o de la API REST.

### 2.5. SearchBar.tsx

**Ubicación:** `frontend/src/components/SearchBar.tsx`

Componente reutilizable que permite realizar búsquedas
y filtrar dinámicamente la información de la aplicación.

#### Props del componente

| Propiedad | Tipo | Descripción |
|---|---|---|
| value | string | Texto introducido en el buscador. |
| onChange | (value: string) => void | Actualiza el valor de búsqueda. |
| placeholder | string (opcional) | Texto orientativo del campo. |

#### Composición de componentes

SearchBar reutiliza el componente Input.tsx, evitando
la duplicación de código y manteniendo un diseño uniforme.

#### Gestión del estado y filtrado

Se utiliza el hook useState para almacenar el texto
introducido por el usuario.

Mediante el método filter() se seleccionan los registros
que coinciden con la búsqueda.

También se utiliza una función de normalización que
permite realizar búsquedas sin distinguir entre
mayúsculas, minúsculas y acentos.

#### Estilos

Se utiliza Tailwind CSS para definir la anchura
y la organización visual del buscador.

#### Reutilización

Este componente podrá utilizarse para buscar alumnos,
profesores, asignaturas, matrículas y trámites administrativos.

#### Pruebas de funcionamiento

Se ha comprobado el funcionamiento del buscador junto
al componente DataTable.tsx, actualizando dinámicamente
los registros de alumnos sin recargar la página.

### 2.6. StatusBadge.tsx

**Ubicación:** `frontend/src/components/StatusBadge.tsx`

Componente reutilizable que permite identificar visualmente
los diferentes estados de los registros mediante etiquetas
de colores.

#### Props del componente

| Propiedad | Tipo | Descripción |
|---|---|---|
| status | Status | Estado que se mostrará en la etiqueta. |

#### Tipado de datos

Se utiliza un tipo personalizado de TypeScript denominado
Status, que define los valores permitidos.

También se utiliza Record<Status, string> para relacionar
cada estado con sus correspondientes clases de Tailwind CSS.

#### Estilos dinámicos

Los colores se aplican dinámicamente según el estado recibido.

- Verde: alta, activa y finalizado.
- Rojo: baja y cancelada.
- Amarillo: pendiente.
- Azul: en curso.

#### Composición de componentes

StatusBadge se integra dentro de DataTable mediante
la propiedad render, permitiendo mostrar etiquetas
de colores en las celdas de la tabla.

#### Reutilización

Este componente podrá utilizarse para identificar los
estados de alumnos, profesores, matrículas y trámites
administrativos.

#### Pruebas de funcionamiento

Se ha comprobado su funcionamiento en la tabla de alumnos,
mostrando los estados de alta y baja con sus correspondientes
colores y manteniendo el funcionamiento del buscador.

### 2.7. Modal.tsx

**Ubicación:** `frontend/src/components/Modal.tsx`

Componente reutilizable que permite mostrar ventanas
emergentes para formularios, confirmaciones y otras
operaciones de la aplicación.

#### Props del componente

| Propiedad | Tipo | Descripción |
|---|---|---|
| isOpen | boolean | Controla la apertura y el cierre. |
| title | string | Título de la ventana. |
| children | ReactNode | Contenido del modal. |
| onClose | () => void | Función que permite cerrar la ventana. |

#### Gestión del estado

Se utiliza useState en el componente padre para controlar
si la ventana está abierta o cerrada.

También se utilizan los hooks useRef y useEffect para
acceder al elemento dialog y sincronizar su estado.

#### Composición de componentes

Modal reutiliza el componente Button.tsx y permite
incorporar otros componentes mediante la propiedad children.

#### Estilos

Se utiliza Tailwind CSS para definir el tamaño, fondo,
bordes, sombras y espaciado de la ventana.

#### Reutilización

El componente podrá utilizarse para:

- Registrar alumnos y profesores.
- Editar información académica.
- Confirmar operaciones.
- Mostrar formularios de matrículas.
- Gestionar trámites administrativos.

#### Pruebas de funcionamiento

Se ha comprobado la apertura y el cierre del modal
desde App.tsx mediante botones y la tecla Escape.

### 2.8. AlumnoForm.tsx

**Ubicación:** `frontend/src/components/AlumnoForm.tsx`

Componente que permite registrar nuevos alumnos mediante
un formulario con campos tipados y validación de datos.

#### Props del componente

| Propiedad | Tipo | Descripción |
|---|---|---|
| onSave | (alumno: Omit<Alumno, 'id'>) => void | Envía los datos del alumno al componente padre. |
| onCancel | () => void | Cancela el registro y cierra el formulario. |

#### Tipado de datos

Se utiliza la interfaz Alumno definida en la carpeta types.

Mediante Omit<Alumno, 'id'> se excluye el identificador,
ya que será generado por el componente padre y,
posteriormente, por el backend.

#### Gestión del estado

Se utiliza el hook useState para gestionar los valores
de nombre, apellidos, estudios y estado del alumno.

#### Validación del formulario

- Comprobación de campos obligatorios.
- Eliminación de espacios innecesarios mediante trim().
- Prevención de la recarga mediante preventDefault().
- Selección de estados permitidos.

#### Composición de componentes

El formulario reutiliza los componentes Input.tsx y
Button.tsx y se integra dentro de Modal.tsx.

Una vez registrado el alumno, DataTable.tsx muestra
automáticamente la información actualizada.

#### Estilos

Se utiliza Tailwind CSS para organizar los campos,
los botones y el espaciado del formulario.

#### Pruebas de funcionamiento

- Apertura y cierre del formulario.
- Validación de campos obligatorios.
- Registro de nuevos alumnos.
- Generación de identificadores únicos dentro del listado.
- Actualización dinámica de la tabla.
- Búsqueda de los nuevos registros.
- Reinicio de los campos al volver a abrir el formulario.
- Cancelación del registro sin modificar los datos.

Actualmente, los datos se almacenan temporalmente en el
estado de React. La persistencia definitiva se realizará
mediante el backend y la base de datos.

### 2.9. Header.tsx

**Descripción:**
Componente reutilizable que representa la cabecera principal
de EduCampus y muestra la información del usuario.

**Props:**

| Prop | Tipo | Descripción |
|---|---|---|
| title | string | Nombre de la aplicación. |
| userName | string | Nombre del usuario. |
| role | administrador / alumno | Rol del usuario. |

**Características:**
- Utiliza props tipadas mediante TypeScript.
- Muestra la inicial del nombre del usuario.
- Identifica el rol del usuario.
- Utiliza Tailwind CSS para los estilos.
- Se adapta a diferentes tamaños de pantalla.

### 2.10. Sidebar.tsx

**Descripción:**

Componente reutilizable que representa el menú lateral
de navegación de EduCampus y permite seleccionar
los diferentes apartados de la aplicación.

**Props:**

| Prop | Tipo | Descripción |
|---|---|---|
| items | MenuItem[] | Lista de opciones del menú. |
| activePath | string | Identifica la opción seleccionada. |
| onNavigate | función | Gestiona la selección de una opción. |

**Características:**

- Utiliza interfaces de TypeScript.
- Genera dinámicamente las opciones mediante map().
- Destaca visualmente la opción seleccionada.
- Utiliza Tailwind CSS para los estilos.
- Se adapta a diferentes tamaños de pantalla.
- Preparado para su futura integración con React Router.

### 2.11. Footer.tsx

**Descripción:**

Componente reutilizable que representa el pie de página
de EduCampus. Muestra el nombre de la aplicación,
el año actual y la versión del proyecto.

**Props:**

| Prop | Tipo | Descripción |
|---|---|---|
| appName | string | Nombre de la aplicación. |
| version | string | Versión del proyecto. |

**Características:**

- Utiliza props tipadas mediante TypeScript.
- Obtiene automáticamente el año actual.
- Utiliza etiquetas semánticas HTML.
- Aplica estilos mediante Tailwind CSS.
- Se adapta a diferentes tamaños de pantalla.

## 3. Props e interfaces de TypeScript

Los componentes utilizan interfaces de TypeScript para
definir las propiedades que reciben, especificando su tipo
y si son obligatorias u opcionales.

Esto permite detectar errores durante el desarrollo y
facilita la reutilización de los componentes.


## 4. Composición de componentes

La composición permite construir componentes más complejos
a partir de otros componentes reutilizables.

En EduCampus se aplica en:

- SearchBar, que utiliza Input.
- AlumnoForm, que utiliza Input y Button.
- Modal, que contiene AlumnoForm.
- DataTable, que utiliza StatusBadge para mostrar estados.


## 5. Estilos mediante Tailwind CSS

Se utiliza Tailwind CSS para definir los colores, tamaños,
espaciados y distribución de los componentes.

También permite adaptar la interfaz a diferentes tamaños
de pantalla mediante clases responsive.


## 6. Gestión de datos tipados

Los datos de los alumnos se definen mediante la interfaz
Alumno de TypeScript.

Se ha incorporado Context API para compartir los datos
de los alumnos y la función de registro mediante un
estado global.

DataTable muestra los alumnos, SearchBar permite filtrarlos
y AlumnoForm permite registrar nuevos alumnos.

Actualmente se utilizan datos de prueba. Posteriormente,
se conectará la aplicación con el backend mediante una API REST.

## 7. Conclusión

La creación de componentes reutilizables permite mantener
una estructura más organizada, evitar la repetición de código
y facilitar el mantenimiento de EduCampus.

El uso de React, TypeScript y Tailwind CSS contribuye a
desarrollar una aplicación modular, adaptable y preparada
para incorporar nuevas funcionalidades
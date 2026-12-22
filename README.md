# Desarrollo de Interfaces con React <img src="https://cdn.simpleicons.org/react/61DAFB" width="28" height="28" alt="React" title="React"> + Tauri <img src="https://cdn.simpleicons.org/tauri/24C8DB" width="28" height="28" alt="Tauri" title="Tauri">

**Segundo curso de Desarrollo de Aplicaciones Multiplataforma**

>Este material no busca ser una guía exhaustiva de TypeScript y React, sino un recorrido directo por lo estrictamente necesario para aprender Tauri.

---

## IDEA

```mermaid
flowchart LR
    classDef inicial fill:#d1fae5,stroke:#10b981,stroke-width:2px,color:#000;
    classDef final fill:#dbeafe,stroke:#3b82f6,stroke-width:2px,color:#000;
    classDef intermedio fill:#ede9fe,stroke:#8b5cf6,stroke-width:2px,color:#000;
    A["👤 TÚ<br/>(alumno)"]:::inicial -->|"aprende TS (muy útil)"| B["FRONTEND<br/>React"]:::intermedio
    B -->|"aplica"| C["USABILIDAD"]:::intermedio
    B -->|"integra con"| D["TAURI<br/>Rust · IPC · Multiplataforma"]:::intermedio
    C -->|"guía el diseño"| D
    D -->|"produce"| E["APP Escritorio Multiplataforma<br/>(CREAR, ENTENDER y DEFENDER)"]:::final
    E -->|"complementa con"| G["📋 Documentación<br/>📦 Distribución<br/>🧪 Pruebas<br/>📄 Informes PDF"]:::final
```

---

## Índice / Navegación

- [Distribución Temporal y Contenidos (S00–S13)](#5-distribución-temporal-y-contenidos-s00s13) — guion de sesiones con teoría por sesión.
- [Instalación y configuración del entorno](sesiones/sesion00.md) — S0 · Node.js, nvm, NPM, Vite, React, Tailwind, Rust y Tauri
- [Ejercicios de TypeScript](ejerciciosTS/ejerciciosTS.md) — catálogo canónico de ejercicios (S02–S03)
- Proyecto final: AppCine

## 1. Contexto Teórico y Evolución de las Interfaces Web

Las interfaces web han evolucionado de un modelo servidor-céntrico hacia aplicaciones dinámicas ejecutadas en el cliente:

- **1.1 Modelo tradicional (Server-Side Rendering):** cada acción del usuario (un clic, el envío de un formulario) requería una petición HTTP completa; el servidor reconstruía el documento HTML desde cero y lo devolvía, provocando recargas totales de la página e interrumpiendo la experiencia. Ej: Provincia-->Localidad en las antiguas Webs con acceso a datos.
- **1.2 El DOM real:** el árbol de objetos con el que el navegador representa la página. Aunque los motores JavaScript son muy rápidos, modificarlo directamente es costoso y lento por los procesos de *reflow* y *repaint*.
![Texto alternativo](https://miro.medium.com/v2/resize:fit:420/format:webp/1*0UQkQTYmQnEmC9msapaKnw.png)
- **1.3 La revolución de React y el Virtual DOM:** React mantiene una copia ligera del DOM en memoria, compara el nuevo árbol con el anterior mediante un algoritmo de diferencias y aplica únicamente los cambios mínimos necesarios sobre el DOM real, garantizando fluidez y rendimiento óptimos.

### ¿Por qué la tecnología web es tan útil para crear aplicaciones de escritorio?

- **Multiplataforma:** el mismo código HTML/CSS/JS se ejecuta en Windows, macOS y Linux sin reescribir la interfaz para cada sistema operativo. Este tipo de Apps se llaman **híbridas**.
- **Ecosistema maduro:** acceso a miles de librerías (React, Tailwind CSS, routers, herramientas de testing) que aceleran el desarrollo de la interfaz. Además, la responsividad está asegurada.
- **Desarrollo rápido:** recarga en caliente (HMR) y depuración en el navegador agilizan el ciclo de diseño, implementación y prueba.
- **Experiencia fluida y ligera:** integrada con Tauri, la interfaz web se empaqueta en una carcasa nativa de Rust con bajo consumo de recursos.
- **Distribución sencilla:** el frontend se compila en instaladores nativos por plataforma mientras conserva el desarrollo web estándar.

### ¿Por qué no es necesario conocer todos los mecanismos que usa TypeScript para Web?

Un curso completo de TypeScript orientado a la Web dedicaría más de la mitad de sus horas a enseñar a construir aplicaciones interactivas "a mano" usando solo el navegador nativo. Al usar React, toda esa fontanería (DOM, eventos manuales, binding de formularios) se automatiza. Y al usar Tauri, la otra parte compleja (red, peticiones HTTP, seguridad de peticiones web) pasa a ser una llamada directa y limpia a Rust.

---

## 2. Asignatura de Desarrollo de Interfaces

La asignatura **Desarrollo de Interfaces** (DI) capacita al alumnado para construir aplicaciones multiplataforma completas, cubriendo el ciclo de vida de la interfaz de usuario:

- **Diseño con usabilidad de GUI y NUI:** planificar interfaces gráficas (GUI) y naturales (NUI) centradas en el usuario, aplicando principios de usabilidad y accesibilidad desde el diseño y el prototipado.
- **Desarrollo:** implementar la interfaz y su lógica mediante tecnologías web modernas —TypeScript, React y Tailwind CSS— integradas en una aplicación de escritorio real mediante Tauri.
- **Documentación:** documentar el diseño, el código y su uso para facilitar el mantenimiento y la evolución del software.
- **Distribución:** empaquetar y distribuir la aplicación final en entornos multiplataforma (Windows, macOS, Linux).
- **Pruebas:** verificar el comportamiento de la interfaz y la lógica con pruebas unitarias (Vitest), de componentes (Testing Library) y de extremo a extremo (Playwright).

---

## 3. Ecosistema de Tecnologías e Integración

Para construir una aplicación de escritorio moderna y ligera, se entrelazan herramientas del ecosistema frontend y del ecosistema de sistemas:

| Tecnología | Descripción |
|---|---|
| <img src="https://cdn.simpleicons.org/nodedotjs/339933" width="24" height="24" alt="Node.js" title="Node.js"> **Node.js** | El entorno de ejecución de JavaScript en el lado del servidor, necesario para ejecutar las herramientas de desarrollo. |
| <img src="https://cdn.simpleicons.org/npm/CB3837" width="24" height="24" alt="NPM" title="NPM"> **NPM** | El gestor que administra e instala todas las librerías, dependencias y paquetes del proyecto. |
| <img src="https://cdn.simpleicons.org/vite/646CFF" width="24" height="24" alt="Vite" title="Vite"> **Vite** | El empaquetador y servidor de desarrollo moderno que ofrece recargas instantáneas. |
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="24" height="24" alt="TypeScript" title="TypeScript"> **TypeScript** | El lenguaje de programación que añade tipado estático a JavaScript, aportando seguridad y mantenibilidad al código. |
| <img src="https://cdn.simpleicons.org/react/61DAFB" width="24" height="24" alt="React" title="React"> **React** | La librería encargada de la lógica de la interfaz, el estado de los componentes y la reactividad visual utilizando TypeScript. React NO ES UN LENGUAJE! |
| <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" width="24" height="24" alt="Tailwind CSS" title="Tailwind CSS"> **Tailwind CSS** | Un framework de CSS utilitario que permite diseñar interfaces rápidas y consistentes aplicando clases directamente en el HTML o JSX. |
| <img src="https://cdn.simpleicons.org/rust/DEA584" width="24" height="24" alt="Rust" title="Rust"> **Rust** | El lenguaje que da soporte al backend de Tauri, destacando por su seguridad en memoria y su velocidad. |
| <img src="https://cdn.simpleicons.org/tauri/24C8DB" width="24" height="24" alt="Tauri" title="Tauri"> **Tauri** | El puente que une todo, exponiendo una API segura en Rust para comunicarse con el sistema operativo. |

---

## 4. Hoja de Ruta del Curso

**De TypeScript a una aplicación de escritorio multiplataforma.** El curso encadena cuatro bloques (fundamentos → UI → app de escritorio → producto final): primero se aprende TypeScript, con ello se construyen componentes React (incluido el estado global con Context/Zustand), sobre esos componentes se montan los extras web — informes PDF que consumen los datos y la batería de pruebas — y el resultado se monta como app de escritorio multiplataforma con Tauri. Esa App se documenta, prueba y distribuye.

```mermaid
flowchart TD
    ENV["🗂️ S00–S01 · Entorno y scaffolding<br/>(Node · Vite · React · Rust · Tauri)"]
    TS["✅ S02–S03 · Aprender TypeScript<br/>(tipos · generics · uniones · módulos · async)"]
    REACT["⚛️ S04–S05 · Componentes React<br/>(FC · props · estado · formularios)"]
    CUSTOM["🧩 S06 · Componentes personalizados<br/>(Botones · Modales · Tabla genérica · etc)"]
    STYLE["🎨 S10 · Estilización avanzada<br/>(Tailwind · responsive)"]
    GLOBAL["🗃️ S07 · Estado global y enrutado<br/>(Context · Zustand · React Router)"]
    PDF["📄 S08 · Informes PDF<br/>(@react-pdf — beben de los datos)"]
    TEST["🧪 S09 · Pruebas<br/>(Vitest · Testing Library · Playwright)"]
    TAURI["🪟 S11 · Tauri como app de escritorio<br/>(ventanas · ciclo de vida · capabilities · ficheros · eventos)"]
    NATIVO["🖥️ S12 · Tauri en el SO<br/>(ficheros nativos · notificaciones · CORS · periféricos)"]
    DIST["📦 S13 · Distribución multiplataforma<br/>(Windows · macOS · Linux)"]

    ENV --> TS
    TS --> REACT
    REACT --> CUSTOM
    CUSTOM --> STYLE
    CUSTOM --> GLOBAL
    STYLE --> GLOBAL
    GLOBAL --> PDF
    PDF --> TEST
    TEST --> TAURI
    TAURI --> NATIVO
    NATIVO --> DIST
```

### Evaluación

La evaluación de la asignatura se basará en:

- **Trabajo en clase:** seguimiento continuo de las prácticas y actividades realizadas en el aula.
- **Examen de TypeScript:** prueba escrita y/o práctica sobre los contenidos de las sesiones 2 y 3.
- **Examen de React:** prueba escrita y/o práctica sobre componentes y gestión de estado (sesiones 4 a 6).
- **Miniproyecto de Tauri:** desarrollo de una aplicación de escritorio completa integrando todo lo aprendido durante el curso.
- **Ampliación de proyecto de Tauri**

---

## 5. Distribución Temporal y Contenidos (S00–S13)

Cada sesión empleará aproximadamente **3 horas** de clase, dedicando el resto del tiempo a la realización de **prácticas** y a la resolución de **dudas**.

#### INSTALACIÓN (S0–S1)

| # | RA | Sesion | Titulo | Contenido |
|---|----|--------|--------|-----------|
| 0 | - | [S00](sesiones/sesion00.md) | Fundamentos de Arquitectura y Configuración del Entorno | nvm, Node.js, NPM, Vite, React, Tailwind CSS, Rust, Tauri (panorámica) |
| 1 | - | [S01](sesiones/sesion01.md) | Instalación del Entorno de Desarrollo | Windows, Ubuntu/Debian, macOS, Fedora/Arch, desinstalación |

#### TYPESCRIPT (S2–S3)

| # | RA | Sesion | Titulo | Contenido |
|---|----|--------|--------|-----------|
| 2 | RA1 | [S02](sesiones/sesion02.md) | Introducción a TypeScript desde cero (Parte 1) | Introducción a JS/TS, sintaxis básica, conversión de tipos, operadores, funciones, control de flujo, ámbito y scope |
| 3 | RA1 | [S03](sesiones/sesion03.md) | Introducción a TypeScript desde cero (Parte 2) | Arrays, objetos, módulos (import/export), npm/Vite, asincronismo (callbacks, promesas, async/await) |

#### REACT (S4–S6)

| # | RA | Sesion | Titulo | Contenido |
|---|----|--------|--------|-----------|
| 4 | RA1 | [S04](sesiones/sesion04.md) | Anatomía de Componentes y Funciones con TypeScript | Componentes FC, props, useState, useEffect, closures, composición |
| 5 | RA1 | [S05](sesiones/sesion05.md) | Gestión de Estado Básico y Tipado de Formularios | Formularios, validacion, localStorage, patrones de estado |
| 6 | RA3 | [S06](sesiones/sesion06.md) | Creación de Componentes Personalizados | ButtonHTMLAttributes, Tabla genérica, Modal, composición |

#### PROYECTO: ESTADO GLOBAL, TAURI Y PUBLICACIÓN (S7–S13)

| # | RA | Sesion | Titulo | Contenido |
|---|----|--------|--------|-----------|
| 7 | RA1 | [S07](sesiones/sesion07.md) | Estado Global (Context · Zustand) y Enrutado | Context API, Zustand, persist, React Router v7 |
| 8 | RA5 | 🤖 [S08](sesiones/sesion08.md) | Creación de Informes en PDF con React | @react-pdf/renderer, Document/Page/Text, PDFViewer |
| 9 | RA6 y RA8 | 🤖 [S09](sesiones/sesion09.md) | Documentación y Pruebas | Vitest, Testing Library, Playwright E2E, ejercicios TS |
| 10 | RA4 | 🤖 [S10](sesiones/sesion10.md) | Usabilidad. Estilización Avanzada y Diseño de Interfaces con Tailwind CSS | Responsive, grid, hamburger menu, animaciones |
| 11 | RA1 | [S11](sesiones/sesion11.md) | Tauri como app de escritorio | Ventanas y ciclo de vida, capabilities v2, ficheros nativos (dialog/std::fs/base64), eventos IPC, empaquetado local |
| 12 | RA1 | [S12](sesiones/sesion12.md) | Tauri en el SO: lo que la web no permite | Ficheros reales, CORS evitado con proxy Rust, ventanas, notificaciones/opener; ampliaciones (SQLite offline, keyring, atajos, procesos, periféricos) |
| 13 | RA7 | 🤖 [S13](sesiones/sesion13.md) | Distribución Multiplataforma con Tauri | Bundle (tauri.conf.json), instaladores MSI/NSIS, DMG, DEB/RPM/AppImage, GitHub Actions, Updater |

#### Ampliación Proyecto (S14)

| # | RA | Sesion | Titulo | Contenido |
|---|----|--------|--------|-----------|
| 14 | RA2 | 🤖 S14 ~ | Proyecto NUI | Ampliación de miniproyecto. Diseño e implementación de una interfaz natural de usuario (NUI) |

---

## 6. Atribución

Contenido creado para la asignatura **Desarrollo de Interfaces**. 

Repositorio creado y mantenido por **José María Molina**: Profesor de Informática en el IES Hermenegildo Lanz (Granada). 

Parte de la teoría TypeScript y React del curso  han sido adaptados a partir del material de JavaScript *"Apuntes DWEC"* perteneciente a **Isaías Fernández Lozano (Isaias FL)** distribuido bajo **Creative Commons CC BY 4.0**

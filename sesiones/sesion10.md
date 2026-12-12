# Sesión 10: Usabilidad. Estilización Avanzada y Diseño de Interfaces con Tailwind CSS

Nos olvidamos momentáneamente de la funcionalidad y nos centramos en el **DISEÑO**.

***Históricamente Diseño = CSS** peeero: **CSS acarrea problemas**: Exige crear y aplicar nombres de clases, pseudoclases y demás, genera hojas de estilo enormes, no quita lo que no se use y además puede provocar conflictos entre reglas. **Tailwind** soluciona esto, optimizando al máximo la CSS, pero el *precio a pagar es un HTML lleno de clases*.

Vamos a darle un repaso rápido a los funcamentos de **Tailwind CSS** con el objetivo de entender de forma general su estructura. Es una Framework CSS basado en **clase atómicas/utilitarias** (1 clase se encarga de  1 única cosa visual) con el que obtenemos layouts **responsive, animaciones y componentes estilizados**. Ej: clase atómica: `pt-4` significa padding-top y el 4 es 1rem (16 píxeles). `bg-gray-50` es un gris claro de fondo (el valor 50 es el más bajo, el más alto es 950), sería similar a `background-color: #f9fafb` en css normal.

En concreto, **Las 3 VENTAJAS de Tailwind** son:

- **Vemos resultado MÁS RÁPIDO porque ponemos el estilo directamente en la etiqueta**: En vez de crear otro/s archivo/s aparte e inventarnos nombres para cada caja o botón, vamos pegando piezas cortas de diseño (flex, p-4, text-blue-500) justo donde está el elemento.  

- **COHERENCIA VISUAL**: Al traer medidas, espacios y colores pensados para encajar entre sí ( **clases ATÓMICAS**), si se siguen las mismas reglas para una APP todo será más homogéneo y además *SIN que unas reglas pisen a otras por accidente* (como sí ocurre con CSS).

- **SOLO SE USA LO QUE SE APLICA: Archivo final limpio y ligero**: Al preparar la web para publicarla, el motor JIT guarda *solo las piezas que de verdad usamos* (y no la CSS entera como pasaba antiguamente). Deja fuera lo que sobra, para que la página cargue más ligera.

Como **INCONVENIENTES**:
-   Emborrona y pobla más el código
- Exige aprender la nomenclatura de las etiquetas (esta desventaja no la vamos a sufrir 😄 )
- --

El **Objetivo NO** es estudiar las etiquetas, simplemente conocer su estructura y ventajas. No escribiremos nada a mano, usaremos herramientas automatizadas para el diseño. De todas formas, si alguien tiene curiosidad, se puede consultar la doc oficial desde: https://tailwindcss.com/. Ej: https://tailwindcss.com/docs/colors

En esta sesión usamos una versión estilizada de la AppCine del los [apuntes 16](apuntes/s06/16_React_Creacion_de_Componentes_Personalizados.md).** La app CRUD de `repos/02-react-ejemplo-pelis-componentes` se rehace con **Tailwind CSS** y las pautas de usabilidad en [`repos/02-react-ejemplo-pelis-tailwind`](../repos/02-react-ejemplo-pelis-tailwind/).  

> 📦 **Base AppCineV2:** la app concreta de s07→s11 es `AppCineV2`. Aquí (s10) ya trae **Tailwind v4** (`@tailwindcss/vite`, `@import "tailwindcss"`, `styles/global.css`, sin `tailwind.config`/`postcss`), `Record<Variante,string>`, componentes `Boton`/`Spinner`/`Modal`/`TablaGenerica`/`PeliculaCard`, layout `pages/Layout.tsx`, paleta propia (`bg-*`/`text-*`/`rounded-*`, `border-line`, `text-ink-soft`, `accent`…), responsive (`sm:`/`md:`/`lg:`, `flex-wrap`, `grid`, `overflow-x-auto`). **Sobre Tauri** (s08): añadir `@tailwindcss/vite` no cambia `src-tauri`; `frontendDist` `../dist`, `devUrl` `:1420`. Verificar `tsc --noEmit` + `vite build`. (Sesión sobre diseño; en AppCineV2 el hilo s07→s11 sigue.)

Además, veremos parte de un repositorio perteneciente a sesiones posteriores  [`repos/04-react-avanzado`](../repos/04-react-avanzado/)). Es IMPORTANTE señalar que ese repositorio contiene conceptos que aún no se han visto, como `React Router`. Solo lo consultaremos para comprobar el uso de 4 componentes visuales: *NavBar, DashBoard, Badges y Animaciones*.

No cambia la lógica (json-server + `fetch`): solo los estilos.

| Qué cambia en S10 | Antes (S06 · `pelis-componentes`) | Ahora (S10 · `pelis-tailwind`) |
|---|---|---|
| **Estilos** | Estilos escritos directamente en cada componente (`style={{ ... }}`) | Clases Tailwind (`bg-*`, `text-*`, `rounded-*`…) |
| **Layout** | Sin estructura de página: todo fluye de arriba a abajo | Cuerpo mejor estructurado y ancho máximo (`max-w-5xl`) |
| **Tabla** | Borde negro simple | Tarjeta con sombra, cabecera gris oscura / pizarra (`bg-slate-200`) y filas alternadas en azul claro (*zebra*) |
| **Género** | Color inline según el género | Badge con buen contraste y forma redondeada |
| **Feedback** | Botón estático, sin estados visuales | Hover, transición de color, estado deshabilitado y `aria-busy` |
| **Accesibilidad** | Solo `aria-label` en el modal, que por sí sola no hace nada salvo indicar "Abriendo modal" | `role="dialog"`(indicando que es ventana de diálogo), `scope="col"` (columna), `role="alert"` (mensaje de alerta) y foco visible al navegar con teclado |
| **Responsive** | Se adapta un poco: los botones de fila "salen" a otra línea y las tarjetas se apilan solas, pero la tabla no tiene scroll y puede desbordarse en pantallas estrechas (móvil) | `flex-wrap` en la BARRA DE ACCIONES (`App.tsx:163`), que hace saltar el buscador y los botones a otra línea cuando no hay espacio. EN CARDS tenemos `grid` 1→2→3 columnas con breakpoints (puntos de corte según ancho pantalla y a partir del cual hace saltar de un diseño a otro: 1 columna en pantallas estrechas (sm-móvil), 2 columnas en medianas (md-tablet) y 3 columnas en anchas (lg-escritorio)). Esto se puede ver en la línea 205 `App.tsx`: `<div className="grid gap-4 sm:grid-cols-1  md:grid-cols-2 lg:grid-cols-3">`. `sm:grid-cols-1` no habría que ponerlo porque por descarte ya la cogería. Por último también usa tabla con scroll horizontal.  |

> 📌 **Etiquetas ARIA:** Las etiquetas ARIA (role, aria-label, aria-busy, etc.) son atributos del HTML que explican a los lectores de pantalla qué función o estado tiene un elemento de la interfaz. No cambian el aspecto visual, pero ayudan a que personas con discapacidad visual o que usan teclado entiendan qué ocurre en la página.

> 📌 **EMULACIÓN Responsive**: Desde la depuración de cualquier navegador, podemos ver cómo quedaría el diseño responsive en un dispositivo más pequeño. Ej: Firefox --> F12, y luego buscamos icono que representa tablet-móvil.

> 📌 **Prueba Responsive**: A) Lanzar `pelis-componentes` y probar su respuesta al responsive ¿hay barra de scroll en tabla?.  Ahora lanzar `pelis-tailwind` y probar de nuevo.

> 📌 **Prueba Narrador**: A) Lanzar `pelis-componentes` y probar su respuesta al narrador (Windows+Ctrl+Enter) Abrir el modal (Nueva Película) ¿Avisa de algo?. B) Ahora lanzar `pelis-tailwind` y probar de nuevo. 

---

## ¿Cómo se hace? De `pelis-componentes` a `pelis-tailwind`: paso a paso

El repo `pelis-tailwind` es la misma app que hemos visto pero con los estilos inline convertidos a **Tailwind CSS**. Esto es lo que se hizo, paso a paso:

**Paso 0 · Punto de partida.** Copy/Paste de la app de `pelis-componentes`

**Paso 1 · Instalar Tailwind v4.** Antiguamente había que configurar dos ficheros `tailwind.config.js` ni `postcss.config.js`. Hoy en día basta con utilizar el plugin de Vite.

```bash
npm install -D tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
// Se añade esto:
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

```css
/* src/index.css (nuevo) 
Aplica a todo: Fondo gris claro, texto gris casi negro y suavizado de bordes
*/
@import "tailwindcss";

@layer base {
  body {
    @apply bg-slate-100 text-slate-900 antialiased;
  }
}
```

Y se importa en `main.tsx`:

```tsx
import "./index.css";
```

**Paso 2 · Convertir estilos inline → clases, componente a componente.** El patrón general: cada `Record<Variante, CSSProperties>` (utilizado por ejemplo en Boton.tsx para registrar las VARIANTES de botón) pasa a `Record<Variante, string>` con clases, y cada `style={{ ... }}` a `className` (preferimos usar `className` en vez de `class` (aunque se lo tragaría) pero la segunda también se usa para generar objetos en JS).

| Fichero | Antes (inline) | Ahora (Tailwind) |
|---|---|---|
| `colorGenero.ts` | Colores en hexadecimal asociados a cada género (`colorDeGenero()`) | Clases de badge con buen contraste asociadas a cada género (`claseDeGenero()`) |
| `Boton.tsx` | Variantes y tamaños definidos con estilos inline (`style`) | Variantes y tamaños definidos con clases (`className`), transición de color, foco visible al navegar con teclado y spinner animado cuando está cargando |
| `Spinner.tsx` | Texto “Cargando…” con `role="status"` | Spinner animado que avisa de forma accesible del estado de carga (`role="status"` + `aria-live="polite"`) polite indica respeto, no molestará al componente hasta que no acabe su función. |
| `Modal.tsx` | Overlay y panel con estilos inline | Overlay oscuro fijo y panel redondeado con sombra; además se indica que es un diálogo accesible (`role="dialog"`, `aria-modal`) |
| `PeliculaRow.tsx` | Género pintado con un color inline | Género pintado como badge redondeado usando la clase adecuada para cada género. Linea 22 `PeliculaRow.tsx` |
| `PeliculaTable.tsx` / `TablaGenerica.tsx` | Tabla simple con borde negro | Tabla dentro de una tarjeta con sombra, cabecera gris oscura (`bg-slate-200`) bien diferenciada de las filas alternadas en azul claro, cabeceras accesibles (`scope="col"`) y scroll horizontal en pantallas estrechas (`overflow-x-auto`) |
| `PeliculaForm.tsx` | Etiqueta envolviendo el campo (`<label>`) | Etiqueta ligada al campo (`htmlFor`), campos alineados en rejilla (1 columna en móvil, 2 en pantallas grandes), errores avisados de forma accesible (`role="alert"`) y validación del navegador desactivada (`noValidate`) para usar la propia del formulario |
| `PeliculaCard.tsx` | Tarjeta con estilos inline y rejilla definida en la app principal | Tarjeta redondeada con borde y sombra, badge de género alineado arriba y rejilla de 1→2→3 columnas según el tamaño de pantalla (`sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) |

**Paso 3 · Layout de la pantalla.** `App.tsx` pasa de `<main style={{ ... }}>` a una página con cabecera, contenedor centrado y secciones etiquetadas:

```tsx
<div className="min-h-screen bg-slate-100 text-slate-900">
  <header className="border-b border-slate-200 bg-white shadow-sm">{/* marca */}</header>
  <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6">
    <section aria-label="Acciones" className="flex flex-wrap items-center gap-3">
      <Buscador onBuscar={setBusqueda} />
      {/* botones */}
    </section>
    {/* error (role="alert"), listado, resumen */}
  </main>
</div>
```

> 📌 En el código real, esa barra de acciones está en [`App.tsx:163`](../repos/02-react-ejemplo-pelis-tailwind/src/App.tsx): `<section aria-label="Acciones" className="flex flex-wrap items-center gap-3">`.

**Paso 4 · Accesibilidad y pautas de usabilidad.** Además de las clases, se añaden atributos que ayudan a que la interfaz sea más usable y accesible:

- `role="dialog"` y `aria-modal` en el Modal: indican a los lectores de pantalla que se ha abierto una ventana emergente.
- `role="alert"` en los errores: avisa de forma inmediata al usuario de que ha ocurrido un error.
- `scope="col"` en las cabeceras de tabla: ayuda a que los lectores de pantalla sepan a qué columna pertenece cada celda.
- `aria-describedby` en la ayuda del formulario: asocia el texto de ayuda al campo correspondiente. Líneas 149 y 157 de `PeliculaForm.tsx`
- `aria-hidden` en lo decorativo: oculta elementos que no aportan información (iconos, adornos) a los lectores de pantalla.
- Foco visible con `focus-visible:outline-*`: muestra un contorno claro cuando un elemento está seleccionado con el teclado.

**Paso 5 · Ejecutar y verificar.** Dos terminales: `npx json-server peliculas.json` (json-server en `http://localhost:3000/peliculas`) y `npm run dev` (Vite en `http://localhost:5176`); además `tsc --noEmit` sin errores.

---

## Layouts y Diseño con Tailwind

> 📦 **Este componente está en el repositorio:** `repos/04-react-avanzado/src/styles/Dashboard.tsx`

```tsx
function DashboardLayout() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
                    <nav className="flex gap-6">
                        <a href="#" className="text-gray-600 hover:text-blue-600 transition">Inicio</a>
                        <a href="#" className="text-gray-600 hover:text-blue-600 transition">Reportes</a>
                        <a href="#" className="text-gray-600 hover:text-blue-600 transition">Configuracion</a>
                    </nav>
                </div>
            </header>

            {/* Grid de tarjetas */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                        <p className="text-sm text-gray-500">Usuarios</p>
                        <p className="text-3xl font-bold text-gray-800">1,234</p>
                        <p className="text-xs text-green-500 mt-2">+12% vs mes anterior</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                        <p className="text-sm text-gray-500">Ventas</p>
                        <p className="text-3xl font-bold text-gray-800">$45,678</p>
                        <p className="text-xs text-red-500 mt-2">-3% vs mes anterior</p>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default DashboardLayout;
```

## Responsive Design

> 📦 **Este componente está en el repositorio:** `repos/04-react-avanzado/src/styles/Navbar.tsx`

Importante señalar, el menú hamburguesa, solo aparecerá en móviles cuando pasa de lg a md o inferiores (por debajo de 768px). Podemos probarlo con F12 desde el visor de móviles de cualquier navegador. Además, la barra se distribuye de forma flexible, centrando los elementos y justificándolos según ancho disponible (h16*0,25rem fija una altura de 4rem):`flex items-center justify-between h-16`

```tsx
import { useState } from 'react';

function ResponsiveNav() {
    const [menuAbierto, setMenuAbierto] = useState(false);

    return (
        <nav className="bg-gray-800 text-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <span className="text-xl font-bold">Logo</span>

                    {/* Menu desktop */}
                    <div className="hidden md:flex space-x-8">
                        <a href="#" className="hover:text-blue-400 transition">Inicio</a>
                        <a href="#" className="hover:text-blue-400 transition">Servicios</a>
                        <a href="#" className="hover:text-blue-400 transition">Contacto</a>
                    </div>

                    {/* Boton hamburguesa (movil). Oculto para md o superiores */}
                    <button className="md:hidden" onClick={() => setMenuAbierto(!menuAbierto)}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d={menuAbierto ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                        </svg>
                    </button>
                </div>

                {/* Menu movil */}
                {menuAbierto && (
                    <div className="md:hidden pb-4 space-y-2">
                        <a href="#" className="block px-3 py-2 rounded hover:bg-gray-700">Inicio</a>
                        <a href="#" className="block px-3 py-2 rounded hover:bg-gray-700">Servicios</a>
                        <a href="#" className="block px-3 py-2 rounded hover:bg-gray-700">Contacto</a>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default ResponsiveNav;
```


## Animaciones y Transiciones

> 📦 **Este componente (y el `Badge` que se usa debajo) está en el repositorio:** `repos/04-react-avanzado/src/styles/Animations.tsx`. Las animaciones `animate-bounce`, `animate-spin` o `transition-opacity`  vienen por defecto en Tailwind.

```tsx
import { useState } from 'react';

function AnimacionesEjemplo() {
    const [visible, setVisible] = useState(false);

    return (
        <div className="space-y-8 p-8">

            {/* Transicion de opacidad */}
            <button onClick={() => setVisible(!visible)}
                className="bg-blue-500 text-white px-4 py-2 rounded">
                Toggle
            </button>
            <div className={`transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
                <p className="bg-blue-100 p-4 rounded">Contenido con fade</p>
            </div>

            {/* Escala al hover */}
            <div className="flex gap-4">
                <div className="w-24 h-24 bg-red-400 rounded-lg
                    transition-transform duration-300 hover:scale-110
                    hover:shadow-xl cursor-pointer">
                </div>
                <div className="w-24 h-24 bg-green-400 rounded-lg
                    transition-all duration-300 hover:rotate-12
                    hover:shadow-xl cursor-pointer">
                </div>
                <div className="w-24 h-24 bg-purple-400 rounded-lg
                    transition-all duration-300 hover:skew-x-6
                    hover:shadow-xl cursor-pointer">
                </div>
            </div>

            {/* Animacion con keyframes (via Tailwind config) */}
            <div className="animate-bounce bg-yellow-400 w-16 h-16 rounded-full
                flex items-center justify-center text-white font-bold">
                Bounce
            </div>

            {/* Spinner personalizado */}
            <div className="animate-spin rounded-full h-12 w-12
                border-b-2 border-blue-500 mx-auto"></div>
        </div>
    );
}
```

## Componentes con Estilos Condicionales

```tsx
function Badge({ estado }: { estado: "activo" | "inactivo" | "pendiente" }) {
    const colores = {
        activo: "bg-green-100 text-green-800 border-green-300",
        inactivo: "bg-red-100 text-red-800 border-red-300",
        pendiente: "bg-yellow-100 text-yellow-800 border-yellow-300",
    };

    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full
            text-sm font-medium border ${colores[estado]}`}>
            <span className={`w-2 h-2 rounded-full mr-2
                ${estado === "activo" ? "bg-green-500" :
                  estado === "inactivo" ? "bg-red-500" : "bg-yellow-500"}`}>
            </span>
            {estado}
        </span>
    );
}

export { AnimacionesEjemplo, Badge };

// Uso
<Badge estado="activo" />
<Badge estado="pendiente" />
<Badge estado="inactivo" />
```

> 📦 **En el proyecto:** [`colorGenero.ts`](../repos/02-react-ejemplo-pelis-tailwind/src/colorGenero.ts) mapea cada género a clases Tailwind y [`PeliculaRow.tsx`](../repos/02-react-ejemplo-pelis-tailwind/src/components/PeliculaRow.tsx) las aplica como badge; [`Boton.tsx`](../repos/02-react-ejemplo-pelis-tailwind/src/components/Boton.tsx) hace lo mismo con variantes y tamaños.

---

## Usabilidad y Pautas de Diseño

Antes de escribir una sola línea de Tailwind hay que pensar en el usuario. La **usabilidad** determina lo fácil e intuitivo que resulta usar una interfaz, y las **pautas de diseño** son las reglas que garantizan interfaces claras, consistentes y accesibles.

Las siguientes pautas NO son ni las únicas ni las mejores: se pueden detallar, personalizar y organizar de distintas formas: 

- **Consistencia:** mantener los mismos patrones, colores, tipografías y comportamientos en toda la aplicación.
- **Jerarquía visual:** destacar la información importante con tamaño, color y espacio.
- **Feedback:** toda acción del usuario debe tener respuesta visible (hover, transiciones, mensajes, estados de carga).
- **Accesibilidad:** contraste suficiente, tamaños legibles, soporte de teclado y textos alternativos.
- **Simplicidad:** evitar sobrecargar las pantallas; menos elementos, menos errores.
- **Responsive:** adaptar el diseño a distintos tamaños de pantalla.

De hecho, podemos ver un ejemplo de pautas de diseño web/escritorio en los **apuntes de Moodle**.

Más adelante volveremos a estas pautas.

> 📦 **En el proyecto:** [`App.tsx`](../repos/02-react-ejemplo-pelis-tailwind/src/App.tsx) aplica las seis pautas: paleta consistente (slate/blue), jerarquía (título → secciones → tabla), feedback (hover, spinner, `role="alert"`), foco visible (`focus-visible:outline-*`), simplicidad (una acción primaria por zona) y responsive (`flex-wrap` en `App.tsx:163`, `grid` y `overflow-x-auto`).

---

## Agente de Programación: OPENCODE

**OpenCode** es un agente de programación de código abierto que se ejecuta en la terminal: entiende el código del proyecto, propone cambios y los aplica (o solo los propone, según el modo). Se lanza desde la carpeta del proyecto con el comando `opencode` y se conecta al proveedor de IA con `/connect`.

**Instalación en Windows** (no hay soporte para gestores de paquetes de Windows):

```bash
npm install -g @opencode/cli
```

Alternativa: descargar el binario standalone x64 desde [opencode.ai](https://opencode.ai) y añadirlo al `PATH`.

**Instalación en Linux:**

```bash
curl -fsSL https://opencode.ai/v2/install | bash
```

Alternativa: `npm install -g @opencode/cli`.

**Comandos básicos:**

| Comando | Descripción |
|---|---|
| `opencode` | Arranca el agente en la carpeta del proyecto. Si se llama desde fuera con `continue` seguirá con la sesión anterior|
| `TAB` | Alterna entre el modo **Plan** (propone cambios, no escribe) y el modo **Build** (aplica los cambios al código). |
| `/init` | Genera el fichero `AGENTS.md` con las instrucciones y el contexto del proyecto (estructura, convenciones, reglas). |
| `/models` | Lista los modelos disponibles y permite cambiar entre ellos. |
| `/compact` | Resume la conversación para liberar contexto cuando esta se hace muy larga. |

---

## DISEÑO ÁGIL DE GUI - Práctica

Práctica guiada de diseño ágil apoyada en el agente de programación:

- Antes de hacer nada, **ENSEÑAR el miniproyecto personalizado de CRUD, funcionando y sin diseño** (el profesor ha de marcar que todo funciona sin NINGÚN TIPO DE DISEÑO).
- A partir de ahí, realizar una copia del proyecto. Crear un fichero `usabilidad_nombrealumno.md` en la raiz del proyecto. 
- A partir de la lista de PAUTAS de más arriba: 1) Comprender 2) Ampliar detallando y 3) Personalizar aplicando al miniproyecto. 
- Añadir las reglas de diseño y usabilidad del proyecto al fichero `usabilidad_nombrealumno.md`. 
- Utilizar **opencode** para que lo **interprete y siga ese fichero** para generar el diseño.

El fichero `usabilidad_nombrealumno.md` ha de tener obligatoriamente estas reglas:

```md
- Aplica etiquetas de diseño al proyecto de esta carpeta mediante la última versión de TailWindCSS.  
Aplica las siguientes reglas de usabilidad y pautas de diseño:
- regla1
- regla2
...
- reglan
```
**CÓMO DEFINIR REGLAS**:
- Los agentes no funcionan bien con prohibiciones, en su lugar da alternativas (intenta no pensar en *elefantes rosas volando*). Está mal si decimos *Prohibido hacer esto*, en su lugar hay que poner: *Rechaza esto, en su lugar Permite esto otro* 
- Hacemos una prueba con el proyecto de componentes y 3 reglas.

**EVALUACIÓN**: 
- Crear un repositorio privado en GIT y añadir al profesor como colaborador (o directamente hacerlo público). Crear 2 carpetas: `Miniproyecto_CRUD` y `Miniproyecto_CRUD_Tailwind` y un fichero de texto sencillo con: DOMINIO, campos y tipos utilizados.
- Habrá 2 entregas: A y B. 
- A) Es **OBLIGATORIO ENSEÑAR, DEFENDER y ENTREGAR el miniproyecto personalizado de CRUD, funcionando y sin diseño**. Este proyecto irá a la carpeta `MiniProyecto_CRUD`.
- Si no se entrega o la defensa resulta en **NO APTO** se irá a la recuperación. Si la defensa es **APTO** se podrá evaluar. Para esta práctica se evaluará el resultado, comprobando si se ha aplicado el patrón de diseño al dominio escogido por el alumno. 
- Este repositorio se descargará de GIT el día de la entrega. Si no se ha compartido (vía colaboración) o no hay nada en dicha carpeta, como mucho se podrá obtener un APTO en la siguiente entrega. Se necesita comprobar la evolución y defensa del trabajo.
- Se da una semana desde que se impartan estos apuntes
- B) Una vez DEFENDIDA, se podrá entregar el miniproyecto con diseño más el fichero utilizado para ello: `usabilidad_nombrealumno.md`. Este proyecto irá a la carpeta `MiniProyecto_CRUD_Tailwind`. 
- La parte B de la práctica no consiste en evaluar el resultado, sino *la forma de pedir que se haga*. Un fichero prácticamente vacío de reglas, sin ninguna indicación, con el texto "Haz el diseño" (o similares), implicará la obtención de un  NO APTO en esta práctica, no superando el RA asociado a este tema.
- Añadir automatización para que cargue VITE+JSON-SERVER ([Vite+JSON-SERVER](/apuntes/s10/Instrucciones_Automatizaci%C3%B3n_VITE%2BJSONSERVER.md) )

[Índice](../README.md#5-distribución-temporal-y-contenidos-s00s13) [S0](sesion00.md) [S1](sesion01.md) [S2](sesion02.md) [S3](sesion03.md) [S4](sesion04.md) [S5](sesion05.md) [S6](sesion06.md) [S7](sesion07.md) [S8](sesion08.md) [S9](sesion09.md) [S10](sesion10.md) [S11](sesion11.md) [S12](sesion12.md) [S13](sesion13.md)

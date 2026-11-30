# 02 · React ejemplo pelis · Tailwind (AppCine · S10)

![Sesiones](https://img.shields.io/badge/Sesiones-S06--S10-blue)

AppCine del apunte 16 (`02-react-ejemplo-pelis-componentes`) **estilizada con Tailwind CSS** y
revisada con las pautas de usabilidad de la **sesión 10**: jerarquía visual,
consistencia, feedback, accesibilidad y diseño responsive.

Es la misma app CRUD (json-server + `fetch`), sin cambios de lógica: solo se
sustituyen los estilos inline por clases de Tailwind y se refuerzan los estados.

## Qué añade respecto a `02-react-ejemplo-pelis-componentes`

| Aspecto | Antes (S06 · `pelis-componentes`) | Ahora (S10 · `pelis-tailwind`) |
|---|---|---|
| Estilos | `style={{ ... }}` inline | Clases Tailwind (`bg-*`, `text-*`, `rounded-*`…) |
| Layout | `max-width` simple | Contenedor `max-w-5xl`, cabecera fija de marca, secciones |
| Tabla | Borde negro 1px | Tarjeta con `shadow-sm`, cabecera `bg-slate-50`, filas zebra |
| Género | Color inline por género | Badge (`inline-flex`, `rounded-full`, contraste AA) |
| Feedback | Botón estático | Hover, `transition-colors`, `disabled`, `aria-busy` |
| Accesibilidad | `aria-label` en modal | `role="dialog"`, `aria-modal`, `scope="col"`, `role="alert"`, foco visible |
| Formulario | `label` envolvente | `label htmlFor` + `aria-describedby` en la ayuda |
| Carga | Texto "Cargando…" | `Spinner` animado con `role="status"` |
| Responsive | — | `flex-wrap`, `grid` 1→2 columnas, tabla con scroll horizontal |

## Ejecutar

```bash
npm install
npm run api    # json-server en http://localhost:3000
npm run dev    # Vite en http://localhost:5176
```

Puertos: **5176** (Vite) y **3000** (json-server, fichero `peliculas.json`).

## Estructura

```
src/
├── App.tsx                  # composición + carga + CRUD + debounce
├── api.ts                   # cliente fetch (listar/crear/actualizar/eliminar)
├── tipos.ts                 # Pelicula, NuevaPelicula…
├── colorGenero.ts           # clases Tailwind por género (badges)
├── index.css                # @import "tailwindcss" + base
└── components/
    ├── Boton.tsx            # variantes + tamaños con clases
    ├── Buscador.tsx         # input controlado + foco visible
    ├── Modal.tsx            # overlay + panel, cierre accesible
    ├── PeliculaForm.tsx     # formulario controlado en grid
    ├── PeliculaRow.tsx      # fila + badge de género + acciones
    ├── PeliculaTable.tsx    # tabla responsive con scroll horizontal
    ├── Spinner.tsx          # feedback de carga animado
    └── TablaGenerica.tsx    # tabla genérica <T> reutilizada
```

## Pautas de usabilidad aplicadas (§S10)

- **Consistencia:** misma paleta (slate/blue), mismos radios y sombras en toda la app.
- **Jerarquía visual:** título de página, cabecera de sección y tabla con contraste de tamaños.
- **Feedback:** hover en filas y botones, transiciones suaves, spinner de carga y mensaje de error visible.
- **Accesibilidad:** foco visible (`focus-visible:outline-*`), contraste AA, `aria-live` en carga, etiquetas asociadas.
- **Simplicidad:** una sola acción primaria por zona; acciones destructivas en rojo.
- **Responsive:** barra de acciones con `flex-wrap`, formulario 1→2 columnas y tabla con `overflow-x-auto`.

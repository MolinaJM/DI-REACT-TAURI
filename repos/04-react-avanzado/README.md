# React Avanzado: Estado Global, Routing, API y PDF

![Sesiones](https://img.shields.io/badge/Sesiones-S07--S11-blue)
![Zustand](https://img.shields.io/badge/Zustand-Estado-2D2D2D?logo=zustand&logoColor=white)
![Router](https://img.shields.io/badge/React--Router-v7-CA4245?logo=reactrouter&logoColor=white)
![PDF](https://img.shields.io/badge/@react--pdf/renderer-PDF-FF6B35)
![Tailwind](https://img.shields.io/badge/Tailwind--CSS-Estilos-06B6D4?logo=tailwindcss&logoColor=white)
![Curso](https://img.shields.io/badge/Curso-DI--RT-FF6B35)

Proyecto Vite + React con Context API, Zustand, React Router v7, servicio CRUD generico, estilos con Tailwind CSS y generacion de PDF.

## Estructura

```
├── src/
│   ├── context/
│   │   └── AuthProvider.tsx        S07 - Context + useState (auth)
│   ├── store/
│   │   └── carritoStore.ts         S07 - Zustand store con persist
│   ├── api/
│   │   └── crud.tsx                S09 - CRUD con comandos Tauri (listar/crear/actualizar/borrar)
│   ├── styles/
│   │   ├── Dashboard.tsx           S10 - Layout responsive (Tailwind)
│   │   ├── Navbar.tsx              S10 - Navbar + hamburger menu
│   │   └── Animations.tsx          S10 - Animaciones y transiciones
│   ├── pdf/
│   │   ├── InformePDF.tsx          S11 - Documento PDF con @react-pdf/renderer
│   │   └── PDFViewer.tsx           S11 - Visor y descarga de PDF
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Ejecutar

```bash
npm install
npm run dev
```

## Dependencias

- `react`, `react-dom`
- `zustand` - Estado global
- `react-router-dom` - Enrutado
- `@react-pdf/renderer` - Generacion de PDF
- `tailwindcss` - Estilos
- `vite`, `@vitejs/plugin-react`
- `typescript`

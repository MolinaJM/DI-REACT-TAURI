# Instrucciones despliegue App+Json Server

## Requisitos previos

- Node.js instalado
---

## Pasos

### Paso 1: Coloca tu archivo de datos

Pon tu archivo `.json` dentro de la carpeta `datos/`. Debe ser el **único** `.json` que haya ahí.

```
datos/
└── mi_juego.json
```

---

### Paso 2: Modifica `package.json`

Abre el archivo `package.json` y haz **dos cambios**:

**Cambio A** — En la sección `"scripts"`, sustituye el valor de `"dev"`:

```diff
- "dev": "vite",
+ "dev": "node scripts/start-dev.mjs",
```

**Cambio B** — En la sección `"devDependencies"`, añade `concurrently`:

```diff
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.0",
+   "concurrently": "^9.1.0",
    "typescript": "^5.7.0",
    "vite": "^6.0.0"
  }
```

Tu `package.json` debería quedar así:

```json
{
  "name": "react-ejemplo-minimo",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node scripts/start-dev.mjs",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "json-server": "^0.17.4",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "concurrently": "^9.1.0",
    "typescript": "^5.7.0",
    "vite": "^6.0.0"
  }
}
```

---

### Paso 3: Crea el script de arranque automático

Crea una carpeta `scripts/` en la raíz del proyecto y dentro un archivo llamado `start-dev.mjs`:

```bash
mkdir scripts   # si no existe ya la carpeta
```

Contenido de `scripts/start-dev.mjs`:

```javascript
import { readdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import concurrently from "concurrently";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const datosDir = path.join(rootDir, "datos");

// Buscar archivos .json en datos/
const archivos = readdirSync(datosDir).filter(f => f.endsWith(".json"));

if (archivos.length === 0) {
  console.error("❌ No se encontró ningún archivo .json en la carpeta 'datos/'.");
  console.error("   Asegúrate de colocar tu archivo JSON ahí.");
  process.exit(1);
}

if (archivos.length > 1) {
  console.error("❌ Hay más de un .json en 'datos/'. Deja solo el tuyo:");
  archivos.forEach(a => console.error(`   - ${a}`));
  process.exit(1);
}

const jsonFile = path.join(datosDir, archivos[0]);
console.log(`Usando: datos/${archivos[0]}`);

concurrently([
  { name: "vite", command: "vite", prefixColor: "cyan" },
  { name: "api", command: `json-server --watch "${jsonFile}" --port 3000`, prefixColor: "green" }
]);
```

---

### Paso 4: Instala las dependencias

```bash
npm install
```

---

### Paso 5: Arranca el proyecto

```bash
npm run dev
```

Verás que arrancan dos procesos a la vez:

- **vite** → frontend en `http://localhost:5173` (o el puerto que muestre)  
- **api** → json-server con tus datos en `http://localhost:3000` (o el puerto que muestre)  

---

## Solución de problemas

| Problema | Causa | Solución | 
|----------|-------|----------| 
| `❌ No se encontró ningún archivo .json` | No hay ningún `.json` en `datos/` | Coloca tu archivo ahí | 
| `❌ Hay más de un .json en datos/` | Sobran archivos | Deja solo el tuyo en esa carpeta | 
| Puerto en uso | Otra app usa el puerto | Cierra la otra app o cambia el puerto en el script | 
| `concurrently not found` | No se instaló bien | Ejecuta `npm install` de nuevo | 
export {};
import type { Planeta, RespuestaAPI } from "./tipos.ts";
//JMM: ============================================================
//JMM: BLOQUE 19 - Utility Types (optativo)
//JMM: ============================================================

//JMM: (1) Planeta con Partial, Omit, Pick
//JMM: Datos reales de swapi.info/api/planets (hardcodeados: no se hace fetch,
//JMM: la asincronía se imparte en la sesión 9)
//JMM: El interface Planeta vive en tipos.ts (modularidad).
console.log("=== Ejercicio 1: Partial, Omit, Pick ===");

//JMM: PlanetaParcial: todas las propiedades opcionales
//JMM: Partial<T> convierte todas las propiedades de T en opcionales
type PlanetaParcial = Partial<Planeta>;

const nuevoPlaneta: PlanetaParcial = {
  name: "Tatooine",
  //JMM: population, climate y films son opcionales — no hace falta ponerlos
};
console.log("PlanetaParcial (solo name):", nuevoPlaneta);

const planetaParcialCompleto: PlanetaParcial = {
  name: "Alderaan",
  population: 2000000000,
  climate: "temperate",
  films: ["films/1", "films/6"],
};
console.log("PlanetaParcial (completo):", planetaParcialCompleto);

//JMM: PlanetaSinFilms: omitimos la propiedad 'films'
//JMM: Omit<T, K> quita las propiedades listadas en K
type PlanetaSinFilms = Omit<Planeta, "films">;

const planetaSinFilms: PlanetaSinFilms = {
  name: "Hoth",
  population: 0,
  climate: "frozen",
  //JMM: films no existe — TypeScript nos avisa si la ponemos
};
console.log("\nPlanetaSinFilms:", planetaSinFilms);

//JMM: ResumenPlaneta: solo name y population
//JMM: Pick<T, K> selecciona solo las propiedades listadas en K
type ResumenPlaneta = Pick<Planeta, "name" | "population">;

const resumen: ResumenPlaneta = {
  name: "Dagobah",
  population: 0,
  //JMM: climate y films no existen — si las ponemos, error
};
console.log("ResumenPlaneta:", resumen);

//JMM: Cuidado: Pick y Omit solo funcionan a nivel de tipo, no mutan el objeto en runtime
//JMM: Si tenéis un Planeta completo y queréis quitar films en runtime, tenéis que hacerlo a mano:
const { films: _, ...resumenRuntime } = { ...planetaParcialCompleto };
console.log("Resumen con destructuring runtime:", resumenRuntime);


//JMM: ============================================================
//JMM: (2) Record — agenda semanal
//JMM: ============================================================
console.log("\n=== Ejercicio 2: Record ===");

//JMM: Record<Keys, Value> crea un tipo con las claves indicadas y un valor fijo
type DiaSemana = "lunes" | "martes" | "miércoles" | "jueves" | "viernes" | "sábado" | "domingo";

type Semana = Record<DiaSemana, string>;

//JMM: Fijaos: TypeScript os obliga a poner TODOS los días
const agenda: Semana = {
  lunes: "Reunión de equipo",
  martes: "Code review",
  miércoles: "Sprint planning",
  jueves: "Workshop TS",
  viernes: "Demo del sprint",
  sábado: "Descanso",
  domingo: "Descanso",
};

console.log("Agenda semanal:");
for (const [dia, actividad] of Object.entries(agenda)) {
  console.log(`  ${dia}: ${actividad}`);
}

//JMM: Record también es útil para mapeos simples
type ContadorDePalabras = Record<string, number>;

function contarPalabras(texto: string): ContadorDePalabras {
  const palabras = texto.toLowerCase().split(/\s+/);
  const conteo: ContadorDePalabras = {};
  for (const palabra of palabras) {
    conteo[palabra] = (conteo[palabra] ?? 0) + 1;
  }
  return conteo;
}

const texto = "hola hola mundo mundo mundo";
console.log("\nConteo de palabras:", contarPalabras(texto));


//JMM: ============================================================
//JMM: (3) Parameters y ReturnType — derivar tipos de una función
//JMM: ============================================================
console.log("\n=== Ejercicio 3: Parameters, ReturnType ===");

//JMM: Función existente con la que queremos derivar tipos
function procesarUsuario(
  id: number,
  nombre: string,
  roles: string[],
  activo: boolean
): { id: number; nombre: string; rolesCount: number; activo: boolean } {
  return { id, nombre, rolesCount: roles.length, activo };
}

//JMM: Parameters<T> -> tupla con los tipos de los parámetros
type Params = Parameters<typeof procesarUsuario>;
//JMM: Params = [id: number, nombre: string, roles: string[], activo: boolean]

const paramsEjemplo: Params = [1, "Ana", ["admin", "editor"], true];
console.log("Parámetros derivados:", paramsEjemplo);

//JMM: ReturnType<T> -> tipo de lo que devuelve la función
type Resultado = ReturnType<typeof procesarUsuario>;
//JMM: Resultado = { id: number; nombre: string; rolesCount: number; activo: boolean }

const resultado: Resultado = procesarUsuario(...paramsEjemplo);
console.log("Resultado derivado:", resultado);

//JMM: Truco: podéis combinarlos para crear tipos intermedios
type ProcesarUsuarioInput = Parameters<typeof procesarUsuario>[0] & Parameters<typeof procesarUsuario>[1];
//JMM: Esto es: number & string — que es never, pero muestra el poder de combinar

//JMM: Más útil: derivar solo el primer parámetro
type IdTipo = Parameters<typeof procesarUsuario>[0];
console.log("Tipo del primer parámetro (id):", 42 satisfies IdTipo);


//JMM: ============================================================
//JMM: (4) NonNullable — eliminar null | undefined de un union type
//JMM: ============================================================
console.log("\n=== Ejercicio 4: NonNullable ===");

type PosibleValor = string | number | null | undefined;

//JMM: NonNullable<T> elimina null y undefined de T
type ValorSeguro = NonNullable<PosibleValor>;
//JMM: ValorSeguro = string | number

function procesarValor(valor: PosibleValor): ValorSeguro {
  //JMM: Con NonNullable, después de filtrar, sabéis que no puede ser null/undefined
  const seguro: ValorSeguro = valor as ValorSeguro;
  return seguro;
}

//JMM: Demostración práctica: array de valores que pueden ser null
//JMM: El interface RespuestaAPI vive en tipos.ts (modularidad).

const respuesta: RespuestaAPI = {
  id: 1,
  nombre: "Carlos",
  email: null,
  edad: 30,
};

//JMM: NonNullable aplicado a cada campo
type RespuestaLimpia = {
  [K in keyof RespuestaAPI]: NonNullable<RespuestaAPI[K]>;
};

//JMM: Fijaos: email pasa de string | null a string (aunque en runtime sea null, el tipo ya no lo refleja)
//JMM: Esto es peligroso si no filtráis antes — NonNullable es un tipo, no un filtro runtime
console.log("\nRespuesta original:", respuesta);

//JMM: Lo correcto: filtrar en runtime y luego usar NonNullable para que TypeScript lo sepa
function limpiarRespuesta(resp: RespuestaAPI): RespuestaLimpia {
  return { id: resp.id, nombre: resp.nombre ?? "", email: resp.email ?? "", edad: resp.edad ?? 0 };
}

const limpia = limpiarRespuesta(respuesta);
console.log("Respuesta limpia:", limpia);

//JMM: Otra forma más elegante con mapped type + condicional
type SinNull<T> = {
  [K in keyof T]: NonNullable<T[K]>;
};

type PlanetaLimpio = SinNull<Planeta>;
//JMM: PlanetaLimpio: { name: string; population: number; climate: string; films: string[] }
//JMM: (films pasa de string[] | undefined a string[])

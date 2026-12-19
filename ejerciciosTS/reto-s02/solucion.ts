export {};
import type { ConfigRaw, Config, Action } from "./tipos.ts";
//JMM: Reto Final S2
//JMM: Integra TODO lo visto en S2 en un único programa:
//JMM: uniones de literales, narrowing con type guards (predicates),
//JMM: default parameters, ternario y ??, for...of,
//JMM: switch exhaustivo con never, closures, assertions.
//JMM: Piensa en ello como el esqueleto de un useReducer de React.

//JMM: 1) Uniones de literales — estado del formulario
type EstadoFormulario = "vacío" | "llenando" | "validando" | "enviando" | "completado";

//JMM: 2) Type guards con predicados — narrowing seguro
//JMM: Un type guard con predicado (x is T) permite que TS entienda
//JMM: que dentro del if, el tipo se ha reducido.
//JMM: Cuidado: si el predicado es incorrecto, TS te cree ciegamente.

function esString(v: unknown): v is string {
  return typeof v === "string";
}

function esNumero(v: unknown): v is number {
  return typeof v === "number";
}

//JMM: 3) Default parameters — valores por defecto
function enviarFormulario(
  estado: EstadoFormulario,
  datos: Record<string, unknown> = {},
  reintentos: number = 3
): string {
  //JMM: ternario + ?? combinados
  const mensaje =
    estado === "enviando"
      ? `Enviando con ${reintentos} reintentos...`
      : `Estado: ${estado} — datos: ${JSON.stringify(datos) ?? "{}"}`;

  return mensaje;
}

//JMM: 4) for...of — iterar sobre objetos con Object.entries
function resumirDatos(datos: Record<string, unknown>): string {
  let resumen = "Campos del formulario:\n";
  for (const [clave, valor] of Object.entries(datos)) {
    //JMM: narrowing con type guard
    if (esString(valor)) {
      resumen += `  ${clave}: "${valor}" (string)\n`;
    } else if (esNumero(valor)) {
      resumen += `  ${clave}: ${valor} (número)\n`;
    } else {
      resumen += `  ${clave}: [tipo desconocido]\n`;
    }
  }
  return resumen;
}

//JMM: 5) Switch exhaustivo con never — catch-all seguro
//JMM: Esto es MUY importante: si añadís un nuevo literal a EstadoFormulario
//JMM: pero no lo añadís al switch, TS os dará error en el `default`.
//JMM: El `throw` con `never` fuerza que el switch sea exhaustivo.

function procesarEstado(estado: EstadoFormulario): string {
  switch (estado) {
    case "vacío":
      return "El formulario está vacío";
    case "llenando":
      return "El usuario está rellenando campos";
    case "validando":
      return "Validando campos...";
    case "enviando":
      return "Enviando datos al servidor";
    case "completado":
      return "¡Formulario enviado con éxito!";
    default: {
      //JMM: Esto es clave: never obliga a cubrir todos los casos.
      //JMM: Si olvidáis un caso, TS os da error aquí.
      const _check: never = estado;
      throw new Error(`Estado no esperado: ${_check}`);
    }
  }
}

//JMM: 6) Closures — factory que captura estado
//JMM: Un closure es una función que "recuerda" variables de su ámbito externo.
//JMM: Esto es la base de hooks como useState/useReducer.

function crearContador(inicio: number = 0) {
  let cuenta = inicio;

  //JMM: La función devuelta "captura" la variable `cuenta`.
  //JMM: Cada llamada a crearContador crea SU PROPIA cuenta.
  return function(): { get: () => number; inc: () => number; reset: () => number } {
    return {
      get: () => cuenta,
      inc: () => {
        cuenta++;
        return cuenta;
      },
      reset: () => {
        cuenta = inicio;
        return cuenta;
      },
    };
  }();
}

//JMM: 7) Assertions — decirle a TS "yo sé más que tú"
//JMM: Cuidado: las assertions NO validan datos en runtime.
//JMM: Solo le dicen a TS que confíe. Si te equivocas, runtime error.
//JMM: Los interfaces ConfigRaw, Config y el type Action viven en tipos.ts.

function parsearConfig(raw: ConfigRaw): Config {
  //JMM: Assertion: le decimos a TS que timeout ES number aunque raw diga string.
  //JMM: En producción usarías una validación real, pero para el ejercicio:
  return {
    url: raw.url,
    timeout: raw.timeout as number, //JMM:// assertion  ENTONCES  podría ser NaN en runtime
  };
}

//JMM: Otra forma: non-null assertion (!)
function obtenerUrl(raw: ConfigRaw | null): string {
  //JMM: Si sabemos que no es null, podemos usar ! para evitar el error.
  return raw!.url;
}

//JMM: 8) Integración: esqueleto tipo useReducer
//JMM: Todo junto: esto es básicamente lo que hace un useReducer de React.
//JMM: El type Action vive en tipos.ts.

function formularioReducer(
  estado: EstadoFormulario,
  accion: Action,
  datos: Record<string, unknown> = {}
): { estado: EstadoFormulario; datos: Record<string, unknown>; log: string } {
  let nuevoEstado = estado;
  let nuevosDatos = { ...datos };
  let log = "";

  switch (accion.tipo) {
    case "llenar":
      //JMM: narrowing: sabemos que accion tiene campo y valor
      nuevosDatos[accion.campo] = accion.valor;
      nuevoEstado = "llenando";
      log = `Campo "${accion.campo}" = ${accion.valor}`;
      break;

    case "validar":
      nuevoEstado = "validando";
      log = "Validando formulario...";
      break;

    case "enviar":
      nuevoEstado = "enviando";
      log = enviarFormulario("enviando", nuevosDatos);
      //JMM: Simulamos éxito
      setTimeout(() => {
        nuevoEstado = "completado";
        log += "\n¡Enviado!";
      }, 0);
      break;

    case "reset":
      nuevoEstado = "vacío";
      nuevosDatos = {};
      log = "Formulario reseteado";
      break;

    default: {
      //JMM: Exhaustividad: TS fuerza que cubras todos los tipos de Action.
      const _check: never = accion;
      throw new Error(`Acción no esperada: ${JSON.stringify(_check)}`);
    }
  }

  return { estado: nuevoEstado, datos: nuevosDatos, log };
}

//JMM: EJECUCIÓN — demostración completa

console.log("========== RETO FINAL S2 ==========\n");

//JMM: 1) Switch exhaustivo
console.log("--- Switch exhaustivo con never ---");
for (const estado of ["vacío" as EstadoFormulario, "llenando", "validando", "enviando", "completado"]) {
  console.log(`  ${estado}: ${procesarEstado(estado)}`);
}

//JMM: 2) Default params + ternario + ??
console.log("\n--- Default params + ternario + ?? ---");
console.log(enviarFormulario("llenando", { nombre: "Ana", edad: 25 }));
console.log(enviarFormulario("enviando", { email: "ana@test.com" }, 5));
console.log(enviarFormulario("completado")); //JMM:// usa defaults

//JMM: 3) for...of + type guards
console.log("\n--- for...of + type guards ---");
console.log(resumirDatos({ nombre: "Carlos", edad: 30, activo: true }));

//JMM: 4) Closures — cada contador es independiente
console.log("--- Closures ---");
const contador1 = crearContador(10);
const contador2 = crearContador(100);
console.log(`Contador 1: ${contador1.get()}`); //JMM:// 10
console.log(`Contador 1 inc: ${contador1.inc()}`); //JMM:// 11
console.log(`Contador 2: ${contador2.get()}`); //JMM:// 100 (no se vio afectado)
console.log(`Contador 1 inc: ${contador1.inc()}`); //JMM:// 12
console.log(`Contador 2 inc: ${contador2.inc()}`); //JMM:// 101

//JMM: 5) Assertions
console.log("\n--- Assertions ---");
const configRaw: ConfigRaw = { url: "https://JMM://api.ejemplo.com", timeout: "5000" };
const config = parsearConfig(configRaw);
console.log(`Config: url=${config.url}, timeout=${config.timeout} (tipo: ${typeof config.timeout})`);
console.log(`URL segura: ${obtenerUrl(configRaw)}`);

//JMM: 6) Integración: reducer tipo useReducer
console.log("\n--- Integración: formularioReducer (tipo useReducer) ---");
let estadoActual: EstadoFormulario = "vacío";
let datosActuales: Record<string, unknown> = {};

const acciones: Action[] = [
  { tipo: "llenar", campo: "nombre", valor: "Ana" },
  { tipo: "llenar", campo: "email", valor: "ana@test.com" },
  { tipo: "llenar", campo: "edad", valor: 25 },
  { tipo: "validar" },
  { tipo: "enviar" },
  { tipo: "reset" },
];

for (const accion of acciones) {
  const resultado = formularioReducer(estadoActual, accion, datosActuales);
  estadoActual = resultado.estado;
  datosActuales = resultado.datos;
  console.log(`  [${accion.tipo}]  ENTONCES  estado: ${estadoActual} | ${resultado.log}`);
}

console.log("\nReto Final S2 completado: integración total de S2.");

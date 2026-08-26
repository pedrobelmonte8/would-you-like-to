console.log("storage.js cargado correctamente");

const STORAGE_KEY = "formulario_datos";

export function guardarPaso(nombrePaso, datos) {
  const actual = obtenerTodo();
  actual[nombrePaso] = datos;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(actual));
}

export function obtenerTodo() {
  const raw = sessionStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : {};
}

export function limpiarStorage() {
  sessionStorage.removeItem(STORAGE_KEY);
}

console.log("validation.js cargado correctamente");

export function mostrarError(inputEl, mensaje) {
  const errorEl = inputEl.nextElementSibling;
  errorEl.textContent = mensaje;
  inputEl.classList.add("input-error");
}

export function limpiarError(inputEl) {
  const errorEl = inputEl.nextElementSibling;
  errorEl.textContent = "";
  inputEl.classList.remove("input-error");
}

// Validación del formulario de contacto (web estática: no se envía ni se guarda nada)
const form = document.getElementById("form-contacto");
const aviso = form.querySelector(".msg");

form.addEventListener("submit", e => {
  e.preventDefault();
  const f = form.elements;
  let texto;
  if (!f.nombre.value.trim() || !f.email.value.trim() || !f.mensaje.value.trim()) {
    texto = "Rellena nombre, correo y mensaje.";
  } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) {
    texto = "Revisa el correo electrónico.";
  } else if (!f.acepta_privacidad.checked) {
    texto = "Es obligatorio aceptar la política de privacidad.";
  } else {
    texto = "Consulta validada (envío simulado)" + (f.acepta_comercial.checked ? " con suscripción a novedades." : " sin suscripción a novedades.");
    form.reset();
  }
  aviso.textContent = texto;
  aviso.hidden = false;
});

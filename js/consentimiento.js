// Bloqueo de cookies analíticas hasta que haya consentimiento
document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const banner = $("banner"), modal = $("modal"), chk = $("chk-analiticas");

  const getCookie = n => document.cookie.split("; ").find(c => c.startsWith(n + "="))?.split("=")[1];
  const setCookie = (n, v, s) => { document.cookie = `${n}=${v};max-age=${s};path=/;SameSite=Lax`; };

  // Único sitio donde se crean las cookies analíticas (Matomo simulado)
  const activarAnalitica = () => {
    setCookie("_pk_id.1.servibar", Math.random().toString(36).slice(2), 395 * 86400);
    setCookie("_pk_ses.1.servibar", "1", 1800);
  };
  const desactivarAnalitica = () => {
    document.cookie.split("; ").map(c => c.split("=")[0])
      .filter(n => n.startsWith("_pk_")).forEach(n => setCookie(n, "", 0));
  };
  const mostrarBanner = () => { banner.hidden = false; };

  const decidir = acepta => {
    setCookie("servibar_cookies", acepta ? "aceptadas" : "rechazadas", 365 * 86400);
    acepta ? activarAnalitica() : desactivarAnalitica();
    banner.hidden = true;
    if (modal.open) modal.close();
  };
  const configurar = () => { chk.checked = getCookie("servibar_cookies") === "aceptadas"; modal.showModal(); };

  $("aceptar").onclick = () => decidir(true);
  $("rechazar").onclick = () => decidir(false);
  $("configurar").onclick = configurar;
  $("footer-config-cookies").onclick = configurar;
  $("guardar").onclick = () => decidir(chk.checked);

  const eleccion = getCookie("servibar_cookies");
  if (eleccion === "aceptadas") activarAnalitica();
  else { desactivarAnalitica(); if (!eleccion) mostrarBanner(); }
});

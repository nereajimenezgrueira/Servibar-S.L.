# E. Cookies: política y banner

[← Volver al índice](../README.md)


### **Qué exige la ley y qué se evalúa**

El **artículo 22.2 de la LSSI-CE** y la **Guía sobre el uso de las
cookies de la AEPD** prohíben instalar cookies no técnicas (como las de
analítica) antes de que el usuario dé su consentimiento expreso. En la
revisión en directo, la profesora abrirá la web en modo incógnito con
**F12** para comprobar que **el bloqueo es real**, no solo un cartel
informativo.

### **1. La política de cookies (cookies.html)**

Incluye una tabla clara con las 5 cookies que utiliza la web (sin
cookies publicitarias ni de terceros, porque no hay vídeos de YouTube,
mapas ni plugins de redes sociales incrustados):

- **Técnicas / exentas de consentimiento:** servibar_session (mantener
  la sesión en el área de clientes), csrf_token (seguridad frente a
  peticiones falsificadas en formularios) y servibar_cookies (recordar
  si el usuario pulsó aceptar o rechazar durante 12 meses).

- **Analíticas / requieren consentimiento:** \_pk_id.1.servibar (Matomo
  autoalojado, 13 meses, distingue visitantes) y \_pk_ses.1.servibar
  (Matomo autoalojado, 30 minutos, identifica la visita actual).

### **2. Cómo funciona el código de bloqueo (js/consentimiento.js)**

En la revisión final cualquiera del equipo tiene que saber explicar cómo
bloquea el JavaScript. Su lógica es muy sencilla y limpia:

1.  **Lectura de la preferencia:** Al cargar la página
    (DOMContentLoaded), el script busca la cookie servibar_cookies con
    getCookie("servibar_cookies").

2.  **Tres posibles escenarios:**

    1.  **Primera visita (no existe servibar_cookies):** Llama
        inmediatamente a desactivarAnalitica() (que borra cualquier
        cookie \_pk\_\* si existiera) y ejecuta mostrarBanner(). **No se
        crea ninguna cookie de analítica.**

    2.  **Usuario rechazó (servibar_cookies=rechazadas):** Llama a
        desactivarAnalitica() y mantiene el banner oculto.

    3.  **Usuario aceptó (servibar_cookies=aceptadas):** Llama a
        activarAnalitica(), que es el único sitio del código donde se
        crean \_pk_id.1.servibar (con max-age de 395 días ≈ 13 meses) y
        \_pk_ses.1.servibar (max-age de 1800 segundos = 30 minutos).

3.  **Igual visibilidad y ausencia de casillas premarcadas:** En el HTML
    del banner, los botones **Aceptar todas** (#aceptar) y **Rechazar
    todas** (#rechazar) comparten la misma clase CSS .btn-cookie,
    garantizando el mismo tamaño, color y protagonismo. En el modal
    **Configurar**, las técnicas salen marcadas y deshabilitadas
    (checked disabled), mientras que las analíticas (#chk-analiticas)
    salen desmarcadas por defecto.

4.  **Retirada del consentimiento:** En el pie de página de todos los
    HTML hay un botón fijo **«Configurar cookies»**
    (#footer-config-cookies). Al pulsarlo, se abre el modal y, si el
    usuario desmarca las analíticas y pulsa *Guardar elección*, el
    script cambia servibar_cookies a "rechazadas" y ejecuta
    desactivarAnalitica(), eliminando las cookies \_pk\_\* al instante
    (max-age=0).

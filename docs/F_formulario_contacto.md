# F. Formulario de contacto

[← Volver al índice](../README.md)


### 1. Qué exige la ley y qué se evalúa

De acuerdo con el artículo 11 de la LOPDGDD, todo formulario que recoja
datos personales debe incluir una primera capa de información clara
junto al propio formulario (responsable, finalidad, legitimación,
destinatarios, derechos y enlace a la política de privacidad). Además,
la casilla de aceptación de la privacidad debe estar sin marcar por
defecto e impedir el envío si no se selecciona. Si se ofrece envío de
publicidad o boletín (*newsletter*), debe ir en una casilla aparte y
opcional (art. 21 LSSI-CE). Por último, en aplicación del principio de
minimización (art. 5.1.c RGPD), solo se piden los campos estrictamente
necesarios que están justificados en el Registro de Actividades de
Tratamiento (bloque B).

### 2. Campos y justificación (coherencia con el bloque B)

En el formulario de contacto de index.html se recogen únicamente los
siguientes datos:

- Nombre *(obligatorio)*: necesario para saber a quién nos dirigimos al
  responder.

- Correo electrónico *(obligatorio)*: canal principal para enviar la
  respuesta o el presupuesto.

- Teléfono *(opcional)*: permite llamar al cliente si prefiere atención
  telefónica.

- Establecimiento *(opcional)*: ayuda a adaptar el presupuesto al tipo
  de local de hostelería.

- Tipo de servicio *(opcional, desplegable)*: orienta la consulta
  (Soporte técnico, Redes y Wi-Fi, TPV y software u Otro).

- Mensaje *(obligatorio)*: contenido de la consulta o solicitud de
  presupuesto.

- Casilla de política de privacidad *(obligatoria, sin marcar por
  defecto)*: recoge el consentimiento expreso (art. 6.1.a RGPD).

- Casilla de comunicaciones comerciales / newsletter *(opcional,
  separada y sin marcar)*: recoge el consentimiento independiente para
  recibir novedades y ofertas (art. 21 LSSI-CE).

### 3. Primera capa de información (art. 11 LOPDGDD)

Justo encima del botón de envío y de las casillas de aceptación se
muestra este bloque informativo:

- Responsable: Servibar Soluciones Informáticas, S. L. (NIF B39123987).

- Finalidad: responder a tu consulta y prepararte un presupuesto.

- Legitimación: tu consentimiento expreso (art. 6.1.a RGPD).

- Destinatarios: no se ceden datos a terceros salvo obligación legal;
  encargado del tratamiento: AWS (alojamiento de la web, RDS y envío de
  correos SES en la región eu-west-1, Irlanda).

- Derechos: acceso, rectificación, supresión, limitación, oposición,
  portabilidad y retirada del consentimiento en
  <privacidad@servibar.test>.

- Información adicional: enlace directo a privacidad.html («Más
  información»).

### 4. Validación y bloqueo del envío (js/formulario.js)

Como la web está publicada en GitHub Pages (alojamiento estático), el
formulario valida los campos en el cliente pero no envía ni almacena
datos reales. El script js/formulario.js realiza las siguientes
comprobaciones al pulsar «Enviar»:

1.  Cancela el envío por defecto (event.preventDefault()) para evitar
    recargas o envíos no deseados.

2.  Verifica que los campos obligatorios (nombre, email, mensaje) no
    estén vacíos y que el correo tenga un formato válido.

3.  Comprueba la casilla de privacidad (acepta_privacidad): si no está
    marcada (!checkbox.checked), bloquea el envío, impide continuar y
    muestra un mensaje de error visible indicando que es obligatorio
    aceptar la política de privacidad.

4.  Si todo es correcto (incluyendo la privacidad marcada), muestra un
    aviso de confirmación simulado en pantalla (indicando si además se
    marcó o no la casilla opcional de newsletter) y resetea el
    formulario.

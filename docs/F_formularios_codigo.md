# Anexo F. Formularios: campos y código HTML

[← Volver al índice](../README.md)


**Registro:**

| **Campo**                             | **Obligatorio** | **Finalidad**                                                  |
|---------------------------------------|-----------------|----------------------------------------------------------------|
| Nombre de contacto                    | Sí              | Identificar al usuario                                         |
| Establecimiento                       | Sí              | Identificar al cliente                                         |
| Correo electrónico                    | Sí              | Usuario de acceso y avisos del contrato                        |
| Contraseña                            | Sí              | Autenticación (se guarda solo su hash)                         |
| Teléfono                              | No              | Soporte urgente                                                |
| Casilla de condiciones y política     | Sí              | Información previa y aceptación del servicio (art. 6.1 b RGPD) |
| Casilla de comunicaciones comerciales | No              | Consentimiento separado (art. 21 LSSI)                         |

**CÓDIGO HTML:**

\<form action='/registro' method='post'\>

\<label\>Nombre de contacto\* \<input type='text' name='nombre_contacto'
required\>\</label\>

\<label\>Establecimiento\* \<input type='text' name='establecimiento'
required\>\</label\>

\<label\>Correo electrónico\* \<input type='email' name='email'
required\>\</label\>

\<label\>Contraseña\* \<input type='password' name='password' required
minlength='12' autocomplete='new-password'\>\</label\>

\<label\>Teléfono (opcional) \<input type='tel'
name='telefono'\>\</label\>

\<p class='capa1'\>

\<strong\>Información básica sobre protección de datos.\</strong\>

Responsable: Servibar Soluciones Informáticas, S. L.

Finalidad: crear y gestionar tu cuenta y la relación contractual.

Legitimación: ejecución del contrato.

Destinatarios: asesoría fiscal y administraciones por obligación legal;
encargados: AWS.

Derechos: acceso, rectificación, supresión, limitación, oposición y
portabilidad.

\<a href='/privacidad'\>Más información\</a\>.

\</p\>

\<label\>\<input type='checkbox' name='acepta_condiciones' value='1'
required\>

He leído la \<a href='/privacidad'\>política de privacidad\</a\> y
acepto las condiciones del servicio.\*\</label\>

\<label\>\<input type='checkbox' name='acepta_comercial' value='1'\>

Quiero recibir novedades y ofertas de Servibar por correo electrónico
(opcional).\</label\>

\<button type='submit'\>Crear cuenta\</button\>

\</form\>

**Contacto:**



| **Campo**                             | **Obligatorio** | **Finalidad**                                          |
|---------------------------------------|-----------------|--------------------------------------------------------|
| Nombre                                | Sí              | Saber a quién respondemos                              |
| Correo electrónico                    | Sí              | Canal de respuesta                                     |
| Teléfono                              | No              | Llamar si la persona lo prefiere                       |
| Establecimiento                       | No              | Adaptar el presupuesto al tipo de local                |
| Tipo de servicio (lista)              | No              | Orientar el presupuesto                                |
| Mensaje                               | Sí              | Contenido de la consulta                               |
| Casilla de política de privacidad     | Sí              | Consentimiento para tratar los datos (art. 6.1 a RGPD) |
| Casilla de comunicaciones comerciales | No              | Consentimiento separado para publicidad (art. 21 LSSI) |

**Código HTML:**

\<form action='/contacto' method='post'\>

\<label\>Nombre\* \<input type='text' name='nombre' required
maxlength='100'\>\</label\>

\<label\>Correo electrónico\* \<input type='email' name='email' required
maxlength='150'\>\</label\>

\<label\>Teléfono (opcional) \<input type='tel' name='telefono'
maxlength='20'\>\</label\>

\<label\>Establecimiento (opcional) \<input type='text'
name='establecimiento' maxlength='120'\>\</label\>

\<label\>Tipo de servicio (opcional)

\<select name='tipo_servicio'\>

\<option value=''\>Seleccionar\</option\>

\<option\>Soporte técnico\</option\>

\<option\>Redes y Wi-Fi\</option\>

\<option\>TPV y software\</option\>

\<option\>Otro\</option\>

\</select\>

\</label\>

\<label\>Mensaje\* \<textarea name='mensaje'
required\>\</textarea\>\</label\>

\<p class='capa1'\>

\<strong\>Información básica sobre protección de datos.\</strong\>

Responsable: Servibar Soluciones Informáticas, S. L.

Finalidad: responder a tu consulta y prepararte un presupuesto.

Legitimación: tu consentimiento.

Destinatarios: no se ceden datos; encargados: AWS (alojamiento).

Derechos: acceso, rectificación, supresión, limitación, oposición y
portabilidad.

\<a href='/privacidad'\>Más información\</a\>.

\</p\>

\<label\>\<input type='checkbox' name='acepta_privacidad' value='1'
required\>

He leído la \<a href='/privacidad'\>política de privacidad\</a\> y
consiento

que Servibar trate mis datos para atender mi consulta.\*\</label\>

\<label\>\<input type='checkbox' name='acepta_comercial' value='1'\>

Quiero recibir novedades y ofertas de Servibar por correo electrónico
(opcional).\</label\>

\<button type='submit'\>Enviar\</button\>

\</form\>

**Pedido:**



| **Campo**                               | **Obligatorio**      | **Finalidad**                                                               |
|-----------------------------------------|----------------------|-----------------------------------------------------------------------------|
| Servicio (lista)                        | Sí                   | Saber qué servicio se contrata                                              |
| Dirección donde se prestará el servicio | Sí                   | Programar la visita o la instalación                                        |
| Fecha preferida                         | No                   | Coordinar la fecha del servicio                                             |
| NIF/CIF                                 | Sí (si no consta ya) | Facturar (art. 6.1 c RGPD)                                                  |
| Dirección fiscal                        | Sí (si no consta ya) | Facturar (art. 6.1 c RGPD)                                                  |
| Forma de pago (lista)                   | Sí                   | Emitir el cobro: transferencia o domiciliación SEPA                         |
| Observaciones                           | No                   | Detalles del servicio                                                       |
| Casilla de condiciones y política       | Sí                   | Aceptar el contrato y la información previa (art. 6.1 b RGPD; art. 27 LSSI) |
| Casilla de comunicaciones comerciales   | No                   | Consentimiento separado (art. 21 LSSI)                                      |

**Código HTML:**

\<form action='/pedido' method='post'\>

\<label\>Servicio\*

\<select name='servicio' required\>

\<option value=''\>Seleccionar\</option\>

\<option\>Instalación de red Wi-Fi\</option\>

\<option\>Mantenimiento mensual\</option\>

\<option\>Soporte técnico de TPV\</option\>

\<option\>Otro (indicar en observaciones)\</option\>

\</select\>

\</label\>

\<label\>Dirección donde se prestará el servicio\* \<input type='text'
name='direccion_instalacion' required maxlength='200'\>\</label\>

\<label\>Fecha preferida (opcional) \<input type='date'
name='fecha_preferida'\>\</label\>

\<label\>NIF/CIF\* \<input type='text' name='nif_cif' required
maxlength='15'\>\</label\>

\<label\>Dirección fiscal\* \<input type='text' name='direccion_fiscal'
required maxlength='200'\>\</label\>

\<label\>Forma de pago\*

\<select name='forma_pago' required\>

\<option value=''\>Seleccionar\</option\>

\<option value='transferencia'\>Transferencia bancaria\</option\>

\<option value='domiciliacion_sepa'\>Domiciliación SEPA (el IBAN se
facilita en el mandato SEPA, no en esta web)\</option\>

\</select\>

\</label\>

\<label\>Observaciones (opcional) \<textarea name='observaciones'
maxlength='500'\>\</textarea\>\</label\>

\<p class='info-contratacion'\>

Cómo se contrata: envías el pedido, te confirmamos su recepción por
correo y acordamos la fecha.

Antes de enviar puedes revisar y corregir tus datos. El contrato se
archiva en tu área de clientes,

está disponible en castellano y se rige por las \<a
href='/condiciones'\>condiciones de contratación\</a\>.

\</p\>
\<p class='capa1'\>

\<strong\>Información básica sobre protección de datos.\</strong\>

Responsable: Servibar Soluciones Informáticas, S. L.

Finalidad: gestionar tu pedido, prestar el servicio y facturarlo.

Legitimación: ejecución del contrato y obligaciones legales fiscales.

Destinatarios: asesoría fiscal, banco y administraciones por obligación
legal; encargados: AWS.

Derechos: acceso, rectificación, supresión, limitación, oposición y
portabilidad.

\<a href='/privacidad'\>Más información\</a\>.

\</p\>

\<label\>\<input type='checkbox' name='acepta_condiciones' value='1'
required\>

He leído y acepto las \<a href='/condiciones'\>condiciones de
contratación\</a\> y la

\<a href='/privacidad'\>política de privacidad\</a\>.\*\</label\>

\<label\>\<input type='checkbox' name='acepta_comercial' value='1'\>

Quiero recibir novedades y ofertas de Servibar por correo electrónico
(opcional).\</label\>

\<button type='submit'\>Enviar pedido\</button\>

\</form\>

**Newsletter:**

| **Campo**                 | **Obligatorio** | **Finalidad**                                          |
|---------------------------|-----------------|--------------------------------------------------------|
| Correo electrónico        | Sí              | Enviar la newsletter                                   |
| Nombre                    | No              | Personalizar el saludo                                 |
| Casilla de consentimiento | Sí              | Consentimiento expreso (art. 6.1 a RGPD; art. 21 LSSI) |

**Código HTML:**

\<form action='/newsletter' method='post'\>

\<label\>Correo electrónico\* \<input type='email' name='email'
required\>\</label\>

\<label\>Nombre (opcional) \<input type='text' name='nombre'\>\</label\>

\<p class='capa1'\>

\<strong\> Información básica sobre protección de datos. \</strong\>

Responsable: Servibar Soluciones Informáticas, S. L.

Finalidad: enviarte novedades y ofertas por correo.

Legitimación: tu consentimiento.

Destinatarios: no se ceden datos; encargados: AWS (envío de correo).

Derechos: acceso, rectificación, supresión, limitación, oposición y
portabilidad.

\<a href='/privacidad'\>Más información\</a\>.

\</p\>

\<label\>\<input type='checkbox' name='acepta_newsletter' value='1'
required\>

Consiento recibir comunicaciones comerciales de Servibar por correo
electrónico. \*\</label\>

\<button type='submit'\>Suscribirme\</button\>

\</form\>

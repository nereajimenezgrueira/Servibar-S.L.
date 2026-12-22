# G. Ejercicio de derechos

[← Volver al índice](../README.md)


### **1. Procedimiento para atender solicitudes de acceso o supresión**

- **Canal de recepción y responsable:** Las solicitudes llegan de forma
  gratuita al correo de privacidad habilitado por la empresa
  (<privacidad@servibar.test>) o al correo de contacto general
  (<servibar@gmail.com>). Las atiende y gestiona la administradora y
  responsable interna de protección de datos de Servibar (Lucía Ferrer
  Mora).

- **Verificación de identidad:** Para evitar entregar o borrar datos a
  un tercero no autorizado, antes de responder se comprueba la identidad
  del solicitante cotejando su correo electrónico con el que consta en
  la base de datos o en el área de clientes; si la solicitud no coincide
  o genera dudas razonables, se solicita información adicional
  proporcional para confirmar que es el titular (o su representante).

- **Plazo de respuesta:** Servibar responde en un plazo máximo de **1
  mes** desde la recepción de la solicitud, ampliable hasta **2 meses
  más** en caso de especial complejidad o alto número de peticiones,
  informando al interesado de la prórroga y sus motivos (art. 12.3
  RGPD).

- **Localización de los datos (incluidos logs y copias de seguridad):**

  - **Base de datos principal (AWS RDS):** Búsqueda por correo
    electrónico, nombre o NIF/CIF en las tablas de *Clientes y área de
    clientes*, *Formulario de contacto/presupuestos* y *Newsletter*.

  - **Correo y envíos (AWS SES):** Revisión de mensajes recibidos y
    registro de consentimientos/bajas de la newsletter.

  - **Archivos internos de empleados (fuera de la web):** Si la
    solicitud es de un trabajador, consulta en el archivo físico/digital
    con acceso restringido a la administradora.

  - **Logs de seguridad del servidor:** Revisión de registros técnicos
    (IP y actividad) con una antigüedad máxima de **90 días**.

  - **Copias de seguridad:** Si el usuario solicita la **supresión**,
    los datos se borran de la base de datos activa (salvo los que deban
    bloquearse por obligación legal, como facturas y pedidos durante **6
    años** según el art. 30 del Código de Comercio y el art. 32 de la
    LOPDGDD, o la prueba del consentimiento de la newsletter durante **3
    años**). En las **copias de seguridad automáticas cifradas de AWS
    RDS**, los datos suprimidos no se usan para nada y permanecen de
    forma temporal hasta un máximo de **7 días**, momento en que la
    copia caduca y se sobrescribe automáticamente.

### **2. Solicitud de acceso ficticia y respuesta completa (art. 15 RGPD)**

**Solicitud recibida en <privacidad@servibar.test>:**

**De:** Carlos Mendoza (Bar El Puerto)
[\<cmendoza@barelpuerto.test](mailto:<cmendoza@barelpuerto.test)\>

**Asunto:** Solicitud de acceso a mis datos personales (art. 15 RGPD)

Hola, envié una consulta desde el formulario de contacto de vuestra web
hace unas semanas y también me suscribí a la newsletter. Solicito acceso
a todos los datos personales que Servibar tiene sobre mí y a la
información sobre su tratamiento. Un saludo, Carlos Mendoza.

**Respuesta completa de Servibar:**

**De:** <privacidad@servibar.test>

**Para:** <cmendoza@barelpuerto.test>

**Asunto:** Respuesta a tu solicitud de acceso (art. 15 RGPD)

Hola, Carlos:

Tras verificar tu identidad mediante el correo electrónico asociado a
tus solicitudes, te facilitamos en el plazo legal de un mes (art. 12.3
RGPD) la información y copia de tus datos personales que trata
**Servibar Soluciones Informáticas, S. L.** (NIF B39123987,
Calle del Muelle, 12, 2.º B, 39001 Santander):

1.  **Datos personales que conservamos sobre ti:**

    1.  *Formulario de contacto:* Nombre (Carlos Mendoza), correo
        electrónico (<cmendoza@barelpuerto.test>), establecimiento (Bar
        El Puerto), tipo de servicio solicitado y texto del mensaje.

    2.  *Newsletter:* Correo electrónico (<cmendoza@barelpuerto.test>),
        nombre (Carlos Mendoza) y registro de la fecha de
        consentimiento.

    3.  *No constan datos* en el tratamiento de clientes/facturación ni
        en el archivo de empleados.

2.  **Finalidades y base jurídica:** Responder a tu consulta/presupuesto
    (consentimiento, art. 6.1.a RGPD) y enviarte novedades y ofertas
    comerciales (consentimiento expreso, art. 6.1.a RGPD y art. 21
    LSSI-CE).

3.  **Destinatarios y encargados:** No cedemos tus datos a terceros
    salvo obligación legal. Actúa como encargado del tratamiento **AWS
    (Amazon Web Services EMEA SARL)** en la región eu-west-1 (Irlanda)
    bajo el *Data Processing Addendum* (DPA), para el alojamiento de la
    web, base de datos RDS y envío de correos SES. No existen
    transferencias internacionales fuera del Espacio Económico Europeo.

4.  **Plazos de conservación previstos:** Los datos del formulario de
    contacto se conservarán **12 meses** desde tu consulta o hasta que
    retires el consentimiento. Los de la newsletter se conservan **hasta
    que te des de baja** (guardando la prueba del consentimiento **3
    años** más). En las copias de seguridad cifradas de RDS, cualquier
    dato eliminado caduca en un máximo de **7 días**.

5.  **Tus derechos:** Puedes ejercer en cualquier momento los derechos
    de **rectificación, supresión, limitación, oposición, portabilidad**
    y **retirada del consentimiento** escribiendo a
    <privacidad@servibar.test> (o desde el enlace de baja incluido en
    cada newsletter).

6.  **Reclamación ante la autoridad de control:** Si consideras que el
    tratamiento no es adecuado, puedes presentar una reclamación ante la
    **Agencia Española de Protección de Datos (AEPD)**
    ([www.aepd.es](https://www.aepd.es), C/ Jorge Juan, 6, 28001
    Madrid).

7.  **Origen de los datos y decisiones automatizadas:** Los datos fueron
    facilitados directamente por ti a través de los formularios de
    nuestra web. No se toman decisiones automatizadas ni se elaboran
    perfiles.

Un saludo,

**Lucía Ferrer Mora** — Responsable interna de protección de datos,
Servibar.

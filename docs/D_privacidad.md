# D. Política de privacidad

[← Volver al índice](../README.md)


### **Qué exige la ley y qué se evalúa**

El **artículo 13 del RGPD** obliga a informar al usuario, en el momento
en que se recogen sus datos, sobre quién los trata, para qué, con qué
permiso legal, cuánto tiempo se guardan, a quién se ceden y qué derechos
tiene. No sirve copiar una plantilla genérica de internet: cada dato de
privacidad.html debe coincidir exactamente con el **Registro de
Actividades de Tratamiento (bloque B)** y con lo que la web hace en
realidad.

### **Cómo está desarrollado en Servibar (punto por punto)**

1.  **Responsable del tratamiento y contacto:** Se identifica claramente
    a *Servibar Soluciones Informáticas, S. L.* (B39123987), con
    domicilio en Calle del Muelle, 12, 2.º B, 39001 Santander, y se
    habilita un correo específico de privacidad
    (<privacidad@servibar.test>). También se aclara que **no existe
    Delegado de Protección de Datos (DPD)** porque no es obligatorio
    según el art. 37.1 RGPD ni el art. 34 LOPDGDD (no se tratan datos
    sensibles ni se hace seguimiento masivo), y se nombra como
    responsable interna a la administradora ficticia (*Lucía Ferrer
    Mora*).

2.  **Finalidades, bases jurídicas y plazos de conservación:**

En lugar de decir vagamente «para gestionar tus datos», se desglosa cada
tratamiento de tu RAT en una tabla con su base legal del art. 6 RGPD y
su plazo exacto:

1.  **T1 · Clientes y área de clientes:** sirve para dar de alta al bar,
    prestar el soporte, facturar y cobrar. No se apoya en el consentimiento, sino
    en la **ejecución de un contrato (art. 6.1.b)** y en la **obligación
    legal fiscal (art. 6.1.c)**. Por eso, aunque un cliente se dé de
    baja, sus facturas y pedidos deben conservarse **bloqueados durante
    6 años**

2.  **T2 · Contacto y presupuestos:** sirve para responder a las
    consultas del formulario de index.html. Su base es el
    **consentimiento expreso (art. 6.1.a)** mediante la casilla
    obligatoria sin marcar. Se borra a los **12 meses** o antes si el
    usuario retira su consentimiento.

3.  **T3 · Newsletter comercial:** se basa en el **consentimiento (art.
    6.1.a RGPD y art. 21 LSSI)**. Se conserva hasta que la persona se dé
    de baja, pero la *prueba* de que dio su consentimiento se guarda **3
    años más** para poder demostrarlo ante una inspección (prescripción
    de infracciones).

4.  **T4 · Analítica web (Matomo autoalojado):** mide el uso de la web.
    Su base es el **consentimiento (art. 6.1.a)** otorgado en el banner
    de cookies. Plazo: **13 meses**.

5.  **T6 · Seguridad del servidor:** los logs con IP sirven para
    detectar ataques y proteger la web. No necesitan consentimiento
    porque se basan en el **interés legítimo (art. 6.1.f)**. Se
    conservan **90 días**.

6.  **T5 · Gestión de personal:** como los datos de los 3 empleados no
    se recogen desde la web, se añade una nota aclarando que a la
    plantilla se le informa por separado.

3.  **Destinatarios, encargados y transferencias internacionales:**

    1.  No se venden ni ceden datos a otras empresas salvo por
        **obligación legal** (AEAT y administraciones) o para gestionar
        el cobro (bancos).

    2.  Como **encargados del tratamiento** (art. 28 RGPD) figuran
        **AWS** (Amazon Web Services EMEA SARL, para alojamiento, RDS y
        SES en la región eu-west-1 de Irlanda, amparado por su *Data
        Processing Addendum*) y *Asesoría Fiscal Cántabra, S. L. P.*
        (contabilidad y nóminas).

    3.  Como los servidores están en Irlanda (UE), **no hay
        transferencias internacionales** fuera del Espacio Económico
        Europeo.

4.  **Copias de seguridad:** Cuando se borra un dato, puede seguir
    existiendo temporalmente en las copias de seguridad automáticas
    cifradas de RDS hasta un máximo de **7 días**, sin usarse para nada,
    hasta que la copia caduca y se sobrescribe.

5.  **Derechos y reclamación ante la AEPD:** Se informa de todos los
    derechos del RGPD (**acceso, rectificación, supresión, limitación,
    oposición y portabilidad**) y del derecho a **retirar el
    consentimiento** en cualquier momento sin afectar a lo tratado
    antes. El ejercicio es gratuito, se solicita en
    <privacidad@servibar.test> y se responde en un máximo de **1 mes**.
    Si el usuario no está conforme, puede reclamar ante la **AEPD**
    ([www.aepd.es](https://www.aepd.es), C/ Jorge Juan, 6, 28001
    Madrid).

6.  **Menores y seguridad:** La web es B2B (dirigida a profesionales de
    hostelería), por lo que no se tratan datos de menores de 14 años
    (art. 7 LOPDGDD). Además, se resumen las medidas del art. 32 RGPD:
    HTTPS, base de datos privada y cifrada, copias de seguridad y
    control de accesos.

# H. Seguridad y normas de gestión

[← Volver al índice](../README.md)


**Qué datos hay que proteger y qué riesgo tiene cada uno**

| **DATOS**                                                                          | **DONDE ESTÁN**                               | **RIESGO PRINCIPAL**                                        |
|------------------------------------------------------------------------------------|-----------------------------------------------|-------------------------------------------------------------|
| Clientes: nombre, NIF/CIF, contacto, dirección fiscal, contraseña (hash), facturas | Base de datos RDS                             | Acceso no autorizado: expone datos fiscales y credenciales  |
| Consultas de contacto                                                              | RDS                                           | Conservarlas más de 12 meses sin base legal                 |
| Suscriptores de la newsletter                                                      | RDS y SES                                     | Uso indebido de la lista, no poder probar el consentimiento |
| Registros del servidor con IP                                                      | Servidor, 90 días                             | Que se usen para otra cosa distinta de la seguridad         |
| Copias de seguridad                                                                | RDS, cifradas, caducan a los 7 días           | Que un dato borrado siga existiendo en una copia            |
| Analítica autoalojada                                                              | Servidor propio, 13 meses                     | Activarla sin consentimiento                                |
| Datos de empleados                                                                 | Archivo fuera de la web y de la base de datos | Acceso por personas no autorizadas                          |

**Control de acceso a la base de datos de clientes**

La base de datos de clientes no está expuesta a Internet, ya que el
servicio RDS se encuentra configurado en un entorno privado. El acceso a
la información está restringido y se limita en función de las
necesidades de cada usuario.

La aplicación web dispone de un usuario de base de datos con permisos de
mínimo privilegio, que únicamente le permite realizar las operaciones
necesarias para guardar y consultar los datos procedentes de los
formularios y del área de clientes.

Por su parte, la administradora y responsable interna, Lucía Ferrer
Mora, cuenta con acceso personal y limitado a la base de datos,
exclusivamente para localizar la información necesaria al atender
solicitudes relacionadas con el ejercicio de derechos de los
interesados. Estas búsquedas pueden realizarse mediante datos
identificativos como el correo electrónico, el nombre o el NIF.

En cuanto a la infraestructura tecnológica, esta es proporcionada por
Amazon Web Services, que actúa como encargado del tratamiento conforme
al correspondiente Acuerdo de Tratamiento de Datos. Los datos se alojan
en la región eu-west-1.

### **Medidas técnicas para cuando la web esté alojada en AWS**

| **RIESGO**                               | **MEDIDA**                                                                      | **ARTICULO** |
|------------------------------------------|---------------------------------------------------------------------------------|--------------|
| Acceso desde Internet a la base de datos | RDS en red privada                                                              | 32           |
| Lectura de datos en disco o copias       | RDS cifrada, copias cifradas                                                    | 32           |
| Interceptación de datos en tránsito      | HTTPS en todo el sitio                                                          | 32           |
| Robo de contraseñas                      | Solo se guarda el hash. Mínimo 12 caracteres                                    | 32           |
| Cuenta de la aplicación comprometida     | Usuario de base de datos con mínimo privilegio                                  | 25, 32       |
| Envíos falsificados en formularios       | Token csrf_token                                                                | 32           |
| Pérdida o corrupción de datos            | Copias automáticas de RDS                                                       | 32.1.c       |
| Conservación excesiva                    | Borrado automático de consultas a los 12 meses. Las copias caducan a los 7 días | 5.1.e        |
| Detección de ataques                     | Registros con IP, 90 días                                                       | 32           |
| No poder probar consentimientos          | Registro de consentimientos de la newsletter, 3 años                            | 7.1          |
| Acceso a datos de empleados              | Archivo restringido a la administradora                                         | 32           |

**ISO/IEC 27001 y Esquema Nacional de Seguridad**

La ISO/IEC 27001 es una norma internacional de aplicación voluntaria que
establece los requisitos para implantar un sistema de gestión de la
seguridad de la información. Puede utilizarse en cualquier tipo de
organización, independientemente de su tamaño o actividad, y permite
gestionar la seguridad a partir de la identificación y evaluación de
riesgos. No es necesario obtener una certificación oficial para aplicar
sus principios y controles.

Por otro lado, el Esquema Nacional de Seguridad (ENS), regulado por el
Real Decreto 311/2022, establece los principios y requisitos de
seguridad que deben cumplir los sistemas de información del sector
público. Su cumplimiento también afecta a determinadas empresas privadas
que prestan servicios o proporcionan soluciones a las administraciones
públicas dentro de su ámbito de aplicación.

Ambos marcos están relacionados, ya que comparten objetivos y medidas de
protección, pero cumplir con ISO/IEC 27001 no garantiza automáticamente
el cumplimiento del ENS, puesto que este último establece requisitos
específicos propios.

**Qué encaja con Servibar:** Actualmente, Servibar ofrece sus servicios
a bares y coctelerías, es decir, a negocios privados. Por este motivo,
no tiene obligación de cumplir el ENS en su actividad actual. Esta
situación podría cambiar si en el futuro comenzara a prestar servicios o
proporcionar soluciones a una administración pública dentro del ámbito
de aplicación del Esquema Nacional de Seguridad.

En cambio, ISO/IEC 27001 sí puede servir como referencia para Servibar,
ya que permite adoptar buenas prácticas de seguridad y establecer
medidas de protección adaptadas a los riesgos de la empresa, sin
necesidad de obtener una certificación oficial.

**Protocolo de brecha de seguridad (arts. 33 y 34 RGPD)**

1.  **Detectar y avisar:** quien la detecte avisa a Lucía Ferrer Mora.
    Si el origen es AWS, el encargado debe avisar a Servibar de
    inmediato (art. 33.2).

2.  **Contener:** aislar el acceso afectado y cambiar credenciales.

3.  **Evaluar:** qué datos afecta y qué riesgo supone para las personas.

4.  **Notificar a la AEPD** en 72 horas, salvo que sea improbable que
    suponga riesgo (art. 33.1).

5.  **Avisar a los afectados** si el riesgo es alto (art. 34).

6.  **Documentar** toda brecha, también las no notificadas (art. 33.5).

**Medidas de seguridad para la columna del registro**

- **Clientes y área de clientes:** RDS privada y cifrada, HTTPS,
  contraseña solo en hash, usuario de base de datos con mínimo
  privilegio, copias cifradas.

- **Contacto:** igual, más borrado automático a los 12 meses.

- **Newsletter:** igual, más registro de consentimientos y enlace de
  baja.

- **Empleados:** archivo restringido, fuera de la web y de la base de
  datos.

# Cumplimiento legal de la web corporativa

Lista de requerimientos legales (Perú) para el sitio de OVERHAUL MINING E.I.R.L., con un código cada uno para ir cumpliéndolos por pasos.
Revisión del 2026-11-28.

**Normas de referencia**

- **Ley 29733**, de Protección de Datos Personales, y su Reglamento (**DS 016-2024-JUS**, vigente desde marzo de 2025). La supervisa la ANPD (Autoridad Nacional de Protección de Datos Personales).
- **Ley 29571**, Código de Protección y Defensa del Consumidor, y el Reglamento del Libro de Reclamaciones (**DS 011-2011-PCM**, modificado por el **DS 101-2022-PCM**). Lo supervisa Indecopi.

**Datos de la empresa** (para los textos): OVERHAUL MINING E.I.R.L. · RUC 20602129749 · Av. Manco Cápac 1346, Baños del Inca, Cajamarca *(confirmar la dirección)*.

**Estados:** ⬜ pendiente · 🟨 en curso · ✅ cumplido · ➖ descartado

## Resumen

| Código | Requerimiento | Tipo | Prioridad | Estado |
|---|---|---|---|---|
| CL-01 | Página de política de privacidad | Código + texto | Alta | 🟨 (falta CL-14 y CL-15) |
| CL-02 | Consentimiento de datos en el Libro de Reclamaciones | Código (front + back) | Alta | ✅ |
| CL-03 | Autorización de encuesta de satisfacción como casilla opcional | Código (front + back) | Alta | ✅ |
| CL-04 | Datos del proveedor en la hoja de reclamación | Código | Alta | ✅ |
| CL-05 | Plazo de respuesta: 15 días hábiles improrrogables | Código (front + back) | Alta | ✅ |
| CL-06 | N° de pedido y monto opcionales en el reclamo | Código (front + back) | Media | ✅ |
| CL-07 | Identificación de la empresa en el pie del sitio | Código | Alta | ✅ |
| CL-08 | Pie de la página de reclamaciones | Código | Baja | ✅ |
| CL-09 | Video de YouTube con fachada y sin cookies | Código | Alta | ✅ |
| CL-10 | Quitar el DNI de la URL al consultar certificados | Código | Media | ✅ (falta el servicio de certificados) |
| CL-11 | Boletín: conectarlo con consentimiento o retirarlo | Código | Media | ⬜ |
| CL-12 | Registro de participantes: conectarlo con consentimiento o retirarlo | Código + decisión | Media | ⬜ |
| CL-13 | Enlace roto a `/contacto` | Código | Baja | ✅ |
| CL-14 | Inscripción de los bancos de datos ante la ANPD | Trámite | Alta | ⬜ |
| CL-15 | Revisión legal de los textos | Trámite | Alta | ⬜ |
| CL-16 | Términos y condiciones de uso | Código + texto | Baja (opcional) | 🟨 (falta CL-15) |

Orden sugerido: CL-07 y CL-09 (rápidos), luego CL-01, que es necesario para CL-02, CL-11 y CL-12. Después CL-02 a CL-06 juntos (tocan el mismo formulario y el backend), y por último el resto. CL-15 se hace al terminar los textos, y CL-14 en paralelo.

---

## CL-01 · Página de política de privacidad

**Norma:** Ley 29733, art. 18 (información al titular), y Reglamento DS 016-2024-JUS, art. 6.1 (contenido mínimo).
**Problema:** el sitio no tiene política de privacidad.
**Qué hacer:**
- Crear `src/app/politica-privacidad/page.tsx`, con el mismo estilo que `politica-calidad`.
- Contenido mínimo:
  - Responsable: razón social, RUC, domicilio y correo de contacto.
  - Datos que se recogen y para qué, por formulario:
    - Libro de Reclamaciones: atender el reclamo (obligación legal) y, si el usuario lo autoriza, una encuesta de satisfacción.
    - Consulta de certificados: verificar su validez.
    - Registro de participantes y boletín, si se mantienen.
  - Banco de datos donde se guardan y su código de inscripción ante la ANPD (ver CL-14).
  - Plazo de conservación de cada tipo de dato.
  - Encargados y transferencias: el hosting (VPS) y Cloudflare (verificación Turnstile), que es una transferencia internacional.
  - Derechos ARCO (acceso, rectificación, cancelación, oposición) y portabilidad: cómo ejercerlos (correo), plazo de respuesta y la vía de reclamo ante la ANPD.
  - Medidas de seguridad, a grandes rasgos.
  - Cookies: solo se usan las técnicas (ver CL-09).
  - Fecha de la última actualización.
- Enlazarla desde el pie del sitio (`Footer.tsx`, junto a Reclamaciones y Política de Calidad).

**Listo cuando:** la página existe, se llega a ella desde el pie de cualquier página y su texto pasó por CL-15.

**Hecho (2026-11-28):**
- Página [politica-privacidad/page.tsx](src/app/politica-privacidad/page.tsx) con: responsable, tratamientos (Libro de Reclamaciones, consulta de certificados, contacto), base legal, plazos de conservación, bancos de datos, terceros (hosting, Cloudflare Turnstile, YouTube), cookies, derechos ARCO y portabilidad, reclamo ante la ANPD, menores, seguridad y cambios.
- Los datos de la empresa, los bancos y los terceros están en constantes al inicio del archivo, para editarlos fácilmente.
- Enlace "Política de Privacidad" en el pie del sitio ([Footer.tsx](src/app/components/Footer.tsx)) y en el aviso del video (CL-09).
- Verificado en el navegador: la página carga sin errores y los dos enlaces apuntan a ella.

**Pendiente para cerrarlo:**
- **CL-14:** cuando la ANPD dé los códigos de inscripción, llenar `codigo` en la constante `bancos`. Hoy dice "en trámite de inscripción".
- **CL-15:** revisión del texto por un abogado.
- **Confirmar con la empresa:**
  - el correo para temas de datos personales (puse `servicios@overhaulmining.com`; puede ser uno dedicado, como `datospersonales@...`);
  - el país del proveedor del servidor (VPS); si está fuera del Perú, es transferencia internacional y hay que nombrarlo;
  - si el sitio tiene HTTPS: no lo menciono en la sección de seguridad hasta confirmarlo;
  - el plazo de conservación de los certificados.
- **Coherencia con otros puntos:**
  - ~~la política dice que la encuesta es opcional: hacer CL-03~~ Hecho;
  - si se activan el boletín (CL-11) o el registro de participantes (CL-12), agregarlos como tratamientos.
- **Detalle aparte:** el `<title>` fijo en `layout.tsx` hace que todas las páginas, incluida esta, muestren "Mina de Servicios…" en la pestaña e ignoren su `metadata`.

## CL-02 · Consentimiento de datos en el Libro de Reclamaciones

**Norma:** Ley 29733, art. 13.5, y DS 016-2024-JUS (consentimiento previo, informado y expreso).
**Problema:** [reclamo-form.tsx](src/app/reclamaciones/reclamo-form.tsx) solo tiene la casilla "Me encuentro conforme con los términos de mi reclamo".
**Qué hacer:**
- Agregar una casilla obligatoria, sin marcar: "He leído la [Política de privacidad] y acepto el tratamiento de mis datos para atender mi reclamo o queja."
- Agregar el campo en `reclamo-schema.ts` y enviarlo al backend.
- En OVERSITE (backend): guardar que el usuario aceptó y en qué fecha, como evidencia.

**Depende de:** CL-01.
**Listo cuando:** no se puede enviar el reclamo sin marcar la casilla y el backend guarda la aceptación.

**Hecho (2026-11-28):**
- web-corporativa: casilla obligatoria con enlace a `/politica-privacidad` en [reclamo-form.tsx](src/app/reclamaciones/reclamo-form.tsx). Campo `acepta_privacidad` en [reclamo-schema.ts](src/lib/reclamo-schema.ts).
- La versión aceptada sale de [politica-privacidad.ts](src/lib/politica-privacidad.ts) (`POLITICA_PRIVACIDAD_VERSION`). La fija el servidor en [route.ts](src/app/api/reclamaciones/route.ts), no el navegador. **Al cambiar el texto de la política, actualizar esa versión.**
- overhaul_back (rama `feat/cl-consentimiento-reclamos`): columnas `aceptaPrivacidad` y `versionPoliticaPrivacidad`, con la migración `ConsentimientoReclamaciones`. El DTO exige `aceptaPrivacidad = true` y la versión. Las hojas anteriores quedan con `false` / `null`.
- overhaul_front: el detalle de la reclamación muestra "Política de privacidad: Aceptada (versión …)".

## CL-03 · Autorización de encuesta de satisfacción como casilla opcional

**Norma:** Ley 29733 (cada finalidad adicional necesita su propio consentimiento).
**Problema:** la nota "Con la firma de este documento, el cliente autoriza a ser contactado… para evaluar la calidad" ([reclamo-form.tsx:922](src/app/reclamaciones/reclamo-form.tsx:922)) da la autorización sin que el usuario la elija.
**Qué hacer:**
- Quitar esa nota.
- Agregar una casilla **opcional**, sin marcar: "Autorizo ser contactado para evaluar la calidad de la atención de mi reclamo."
- Guardar la respuesta en el backend.

**Listo cuando:** se puede enviar el reclamo sin aceptar la encuesta y el backend guarda la elección.

**Hecho (2026-11-28):**
- Se quitó la nota "Con la firma de este documento…". Ahora hay una casilla "(Opcional) Autorizo que me contacten…", sin marcar.
- Backend: columna `autorizaEncuesta` (por defecto `false`). En OVERSITE, el detalle muestra "Autoriza ser contactado" o "No autoriza: no contactar para encuestas".

**Verificado (CL-02 y CL-03):**
- Pruebas del DTO en el backend: 26/26.
- Prueba de punta a punta a través de `/api/reclamaciones`: sin aceptar la política responde 400 "Debes aceptar la Política de Privacidad…". Con encuesta, 201 y `autorizaEncuesta = t`. Sin encuesta, 201 y `f`. Las dos hojas quedaron con la versión `2026-11-28`.
- En el navegador: tres casillas sin marcar; al enviar en blanco solo se marcan como faltantes la conformidad y la privacidad.
- Se borraron los datos de prueba y el correlativo quedó como estaba.
- No probado: la vista de detalle en OVERSITE con sesión iniciada (solo compila).
- **Producción:** al desplegar el backend se aplica la migración. Hay que desplegar el backend **antes o junto con** web-corporativa: el backend anterior rechaza los campos nuevos.

## CL-04 · Datos del proveedor en la hoja de reclamación

**Norma:** Reglamento del Libro de Reclamaciones, Anexo I (formato de la hoja).
**Problema:** la cabecera de la hoja ([reclamo-form.tsx:659](src/app/reclamaciones/reclamo-form.tsx:659)) no muestra quién es el proveedor.
**Qué hacer:**
- Mostrar en la cabecera la razón social, el RUC y el domicilio, también en la pantalla de confirmación y al imprimir.
- Mejor todavía: incluirlos en el correo que envía OVERSITE, si existe.

**Listo cuando:** la hoja en pantalla e impresa muestra OVERHAUL MINING E.I.R.L., el RUC y la dirección.

**Hecho (2026-11-28):**
- Bloque `DatosProveedor` en [reclamo-form.tsx](src/app/reclamaciones/reclamo-form.tsx), con el proveedor, el RUC y el domicilio. Aparece bajo "HOJA DE RECLAMACIÓN" en el formulario y en la constancia de confirmación, que es la que se imprime.
- Los datos salen de [empresa.ts](src/lib/empresa.ts) (`EMPRESA`), que ahora es la fuente única: también la usa la política de privacidad.
- Verificado en el navegador.
- OVERSITE no envía correos de reclamos, así que no hay correo que actualizar. Si se agrega uno, debe incluir estos datos.

## CL-05 · Plazo de respuesta: 15 días hábiles improrrogables

**Norma:** Código del Consumidor, art. 24 (modificado por la Ley 31435), y Reglamento del Libro de Reclamaciones, art. 6 (DS 101-2022-PCM).
**Problema:** el formulario dice "15 días calendario, pudiendo extender el plazo hasta quince días" ([reclamo-form.tsx:566](src/app/reclamaciones/reclamo-form.tsx:566) y [reclamo-form.tsx:918](src/app/reclamaciones/reclamo-form.tsx:918)).
**Qué hacer:**
- Cambiar los textos a "un plazo no mayor a quince (15) días hábiles improrrogables".
- En OVERSITE (backend): revisar que el vencimiento del reclamo se calcule en días hábiles y no en días calendario.

**Listo cuando:** ningún texto menciona días calendario ni prórroga, y el vencimiento en OVERSITE cuenta días hábiles.

**Hecho (2026-11-28):**
- web-corporativa: la nota y la constancia dicen "quince (15) días hábiles improrrogables". Ya no queda "calendario" en `src/`.
- overhaul_back ([plazo.ts](../overhaul_back/src/reclamaciones/plazo.ts), rama `feat/cl-consentimiento-reclamos`):
  - el vencimiento se calcula con 15 días hábiles contados desde el día siguiente a la emisión (hora de Lima);
  - se saltan sábados, domingos, los 14 feriados fijos y Jueves y Viernes Santo (calculados a partir de Pascua);
  - "días restantes" también se cuenta en días hábiles.
- overhaul_front: los textos dicen "Faltan N días hábiles" / "Venció hace N días hábiles" y "Plazo de respuesta: 15 días hábiles improrrogables".
- Pruebas: 9 de plazo (Pascua, feriados del 8 y 9 de diciembre, emisión en sábado, fin de semana después de vencer, hora de Lima).
- **Mantenimiento:** si una ley agrega o quita un feriado nacional, actualizar `FERIADOS_FIJOS` en `plazo.ts`. Los "días no laborables" del sector público no se cuentan como feriados.
- **Efecto en datos existentes:** el vencimiento de las hojas ya registradas se recalcula con la regla nueva (no se guarda), así que su fecha límite se alarga.

## CL-06 · N° de pedido y monto opcionales en el reclamo

**Norma:** Reglamento del Libro de Reclamaciones, art. 5. Solo son obligatorios el nombre, el documento, el domicilio o correo y el detalle del reclamo.
**Problema:** `numero_pedido` y `monto` son obligatorios ([reclamo-schema.ts:300](src/lib/reclamo-schema.ts:300)), así que sin boleta no se puede reclamar.
**Qué hacer:**
- Volverlos opcionales en el formulario y en la validación del backend.
- Quitarles el asterisco de obligatorio.
- Revisar si `referencia` y `descripcion_bien` también deberían ser opcionales.

**Listo cuando:** se puede registrar un reclamo sin N° de pedido ni monto.

**Hecho (2026-11-28):**
- web-corporativa: los dos campos muestran "(opcional)" y no tienen asterisco. Si quedan vacíos, el servidor envía `null` ([route.ts](src/app/api/reclamaciones/route.ts)). Si se llenan, se siguen validando (máximo 50 caracteres; monto con hasta 2 decimales).
- overhaul_back: columnas `numeroPedido` y `monto` sin `NOT NULL` (migración `PedidoMontoOpcionales`) y DTO con los dos campos opcionales.
- overhaul_front: en el listado y el detalle se muestra "—" cuando no hay dato.
- Verificado de punta a punta: sin pedido ni monto, 201 y `NULL` en la base. Con los dos, 201 y se guardan. Monto "abc", 400. Se borraron los datos de prueba.
- **Sin cambios:** `referencia` y `descripcion_bien` siguen siendo obligatorios. El Reglamento no los exige; se pueden volver opcionales si la empresa lo decide.

## CL-07 · Identificación de la empresa en el pie del sitio

**Norma:** Código del Consumidor (deber de informar quién es el proveedor) y Ley 29733 (identificar al responsable de los datos).
**Problema:** [Footer.tsx](src/app/components/Footer.tsx) solo dice "© OverHaul Mining", "Cajamarca Perú" y el correo incompleto `servicios@overhaulmining`.
**Qué hacer:**
- Línea final: "© AAAA OVERHAUL MINING E.I.R.L. · RUC 20602129749. Todos los derechos reservados."
- Dirección completa.
- Correo completo `servicios@overhaulmining.com`, como enlace `mailto:`.

**Listo cuando:** el pie muestra la razón social, el RUC, la dirección y un correo válido.

**Hecho (2026-11-28):**
- [Footer.tsx](src/app/components/Footer.tsx) usa `EMPRESA` de [empresa.ts](src/lib/empresa.ts).
- Columna de contacto: correo completo con enlace `mailto:`, teléfono con enlace `tel:` y domicilio completo.
- Línea final: "© AAAA OVERHAUL MINING E.I.R.L. · RUC 20602129749. Todos los derechos reservados."
- Verificado en el navegador.
- **A decidir:** la Política de Calidad también menciona la sede de Lima (Av. Universitaria N° 3102, Los Olivos). Si se quiere en el pie, se puede agregar a `EMPRESA`.

## CL-08 · Pie de la página de reclamaciones

**Problema:** [reclamaciones/page.tsx:216](src/app/reclamaciones/page.tsx:216) dice "Copyright © AAAA Reclamaciones".
**Qué hacer:** cambiarlo a "© AAAA OVERHAUL MINING E.I.R.L. · RUC 20602129749".
**Listo cuando:** el texto está cambiado.

**Hecho (2026-11-28):** [reclamaciones/page.tsx](src/app/reclamaciones/page.tsx) ahora dice "© AAAA OVERHAUL MINING E.I.R.L. · RUC 20602129749", tomado de `EMPRESA`. Verificado en el navegador.

## CL-09 · Video de YouTube con fachada y sin cookies ✅

**Norma:** Ley 29733. La IP y las cookies que identifican al visitante son datos personales: enviarlos a un tercero (Google) necesita consentimiento previo e informado.
**Problema:** el `iframe` de la página de inicio cargaba `youtube.com` al abrir la página. Google recibía la IP del visitante y guardaba cookies de seguimiento antes de que el visitante aceptara nada.
**Por qué no basta con `youtube-nocookie.com`:** ese dominio evita las cookies hasta que se reproduce el video, pero el reproductor igual se descarga de Google al abrir la página, así que Google recibe la IP.
**Solución aplicada: fachada.**
- Componente [VideoYoutube.tsx](src/app/components/VideoYoutube.tsx). Mientras el visitante no hace clic, muestra una portada guardada en el propio sitio (`/trabajando.jpg`), un botón ▶ y un aviso: "Al reproducir, el video se carga desde YouTube (Google)…".
- Solo al hacer clic carga el reproductor desde `https://www.youtube-nocookie.com/embed/...`. El clic, con el aviso al lado, cuenta como consentimiento informado.
- Ya no se usa el `iframe` directo de [page.tsx](src/app/page.tsx), ni el bloque comentado de `HeroVideoDialog`, que apuntaba a `youtube.com` y a imágenes de una plantilla externa.

Así no hace falta banner de cookies, porque el sitio no tiene analítica ni píxeles. Si algún día se agregan, hará falta un banner con consentimiento previo.

**Pendientes relacionados:**
- ~~Cuando exista CL-01, agregar al aviso un enlace a la política de privacidad y mencionar YouTube como tercero.~~ Hecho junto con CL-01.
- `src/components/magicui/hero-video-dialog.tsx` ya no se usa. Se puede borrar.
- Para usar otro video, cambiar `videoId` y `portada` en `page.tsx`. No volver a poner un `iframe` directo de YouTube.

**Verificado (2026-11-28, en el navegador):** antes del clic no hay ninguna petición a dominios de Google ni cookies. Después del clic, la única petición es a `youtube-nocookie.com/embed/2BrzqUQAQTQ`.

## CL-10 · Quitar el DNI de la URL al consultar certificados

**Norma:** Ley 29733 y DS 016-2024-JUS (medidas de seguridad).
**Problema:** [cert-person/page.tsx:57](src/app/consultar-certificados/cert-person/page.tsx:57) pone `?dni=...&codigo=...` en la URL, que queda en el historial, en los registros del servidor y en los enlaces que se comparten. Además, la consulta al backend también lleva el DNI en la URL.
**Qué hacer:**
- No escribir el DNI en la URL del navegador.
- Si los QR de los certificados usan ese enlace, mantener la lectura del parámetro y borrarlo de la URL después de leerlo (con `replaceState`). Confirmar antes cómo están armados los QR.
- Revisar `page_v1.jsx`, que no se usa, y borrarlo si sobra.

**Listo cuando:** después de consultar, la URL no muestra el DNI.

**Hecho (2026-11-28):**
- [cert-person/page.tsx](src/app/consultar-certificados/cert-person/page.tsx): el botón "Buscar" ya no escribe `?dni=&codigo=` en la URL.
- Los enlaces antiguos con `?dni=...&codigo=...` (por ejemplo, si los QR los usan) siguen funcionando: se leen, se hace la consulta y se borran de la barra de direcciones con `router.replace(pathname)`, que reemplaza la entrada del historial.
- Verificado en el navegador: al abrir `.../cert-person?dni=12345678&codigo=PRUEBA1`, los campos se llenan, sale la consulta y la URL queda `.../cert-person`. Después de "Buscar", la URL sigue sin parámetros.

**Pendiente (fuera de esta web):**
- **La consulta al servicio de certificados también lleva el DNI en la URL** (`GET {NEXT_PUBLIC_API_URL}/search-certificados/persona?dni=...`). Ese servicio no es OVERSITE, y el DNI puede quedar en sus registros de acceso. Lo ideal es cambiarlo a un `POST` con el DNI en el cuerpo, o hacer la consulta desde un route handler de Next. Requiere tocar ese servicio.
- **QR:** no encontré en este repositorio dónde se generan. Si apuntan a `?dni=...`, conviene que los nuevos QR lleven solo un código no adivinable, sin el DNI.
- **`page_v1.jsx`** sigue en la carpeta. No es una ruta (Next solo publica `page.*`) ni se importa en ningún lado, así que no expone nada. Se puede borrar cuando quieras.
- **En desarrollo, `NEXT_PUBLIC_API_URL` no apunta al servicio de certificados:** la consulta recibe una página HTML y falla, igual que antes de este cambio.

## CL-11 · Boletín: conectarlo con consentimiento o retirarlo

**Problema:** el formulario del boletín en [Footer.tsx:141](src/app/components/Footer.tsx:141) no envía nada y no pide consentimiento.
**Qué hacer (a decidir):**
- **A.** Retirarlo.
- **B.** Conectarlo a un servicio, con una casilla obligatoria de consentimiento para recibir comunicaciones y enlace a la política, una opción para darse de baja e inscripción del banco de datos (CL-14).

**Listo cuando:** se aplicó A o B.

## CL-12 · Registro de participantes: conectarlo con consentimiento o retirarlo

**Problema:** [registroParticipante/page.jsx](src/app/registroParticipante/page.jsx) pide nombre, empresa, teléfono, correo y fotocheck, pero solo los imprime en la consola del navegador.
**Qué hacer (a decidir):**
- **A.** Ocultarlo del menú (`Navegacion.tsx`) hasta que funcione.
- **B.** Conectarlo a OVERSITE, con una casilla de consentimiento, enlace a la política e inscripción del banco "Participantes" (CL-14).

**Listo cuando:** se aplicó A o B.

## CL-13 · Enlace roto a `/contacto`

**Problema:** [Footer.tsx:95](src/app/components/Footer.tsx:95) enlaza a `/contacto`, que no existe.
**Qué hacer:** apuntarlo a la sección de contacto de la página de inicio (`/#contacto`) o crear la página. Si se crea con un formulario, aplicar lo mismo que en CL-02.
**Listo cuando:** el enlace lleva a una página o sección que existe.

**Hecho (2026-11-28):**
- [Footer.tsx](src/app/components/Footer.tsx): el enlace "contacto" ahora dice "Contacto" y apunta a `/#contacto`, la sección "Contáctanos" de la página de inicio. No se creó una página nueva ni un formulario.
- [Navegacion.tsx](src/app/components/Navegacion.tsx): en el menú de escritorio, "Contacto" apuntaba a `/reclamaciones`. Ahora va a `/#contacto`, igual que en el menú del celular.
- Verificado en el navegador: desde `/servicios`, el enlace del pie lleva a `/#contacto` y la sección queda a la vista.
- Sección Contáctanos ([Secciones.tsx](src/app/components/Secciones.tsx)):
  - la tarjeta "Teléfono" ahora muestra 976225732, con enlace `tel:`;
  - el correo y la dirección de "Oficina Principal" salen de `EMPRESA`; antes decía solo "Cajamarca Perú".
  - Verificado en el navegador.

## CL-14 · Inscripción de los bancos de datos ante la ANPD

**Norma:** Ley 29733, arts. 29 y 34, y DS 016-2024-JUS.
**Tipo:** trámite en línea y gratuito en el SIPDP (sistema de la ANPD). No es un cambio de código.
**Bancos a inscribir o actualizar:**
- Reclamaciones.
- Certificados (personas y equipos), si se guardan en OVERSITE.
- Participantes y suscriptores, si se aplican CL-11-B o CL-12-B.

Primero conviene consultar si la empresa ya tiene bancos inscritos en el Registro Nacional de Protección de Datos Personales.
**Listo cuando:** cada banco tiene su código de inscripción, anotado en la política de privacidad (CL-01).

## CL-15 · Revisión legal de los textos

**Tipo:** trámite. Que un abogado revise la política de privacidad (CL-01, `/politica-privacidad`), los textos de consentimiento (CL-02 y CL-03), los términos de uso (CL-16, `/terminos`) y si el Libro de Reclamaciones aplica a la empresa aunque atienda sobre todo a otras empresas (B2B).
**Listo cuando:** hay una versión aprobada de cada texto.

## CL-16 · Términos y condiciones de uso (opcional)

**Qué hacer:** crear la página `/terminos`: propiedad intelectual de los contenidos, uso permitido, límites de responsabilidad sobre la información publicada y ley aplicable (Perú). Enlazarla desde el pie.
**Listo cuando:** la página existe y está enlazada.

**Hecho (2026-11-28):**
- Página [terminos/page.tsx](src/app/terminos/page.tsx), con el mismo estilo que la política de privacidad. Tiene 12 secciones: titular, aceptación, finalidad (la información es referencial y no es una oferta), uso permitido, consulta de certificados (prevalece el certificado original), propiedad intelectual, enlaces de terceros, responsabilidad (sin limitar los derechos del consumidor), datos personales (enlace a la política), reclamos (enlace al Libro), cambios y ley aplicable (Perú).
- Los datos de la empresa salen de `EMPRESA`.
- Enlace "Términos de Uso" en el pie ([Footer.tsx](src/app/components/Footer.tsx)).
- Verificado en el navegador: desde el pie se llega a `/terminos` y los enlaces internos funcionan.

**Pendiente:** revisión legal (CL-15). Al cambiar el texto, actualizar la fecha `actualizacion` del archivo.

---

## Registro de avance

| Fecha | Código | Cambio |
|---|---|---|
| 2026-11-28 | — | Revisión inicial y creación de esta lista |
| 2026-11-28 | CL-09 | Video de inicio con fachada (`VideoYoutube.tsx`): no contacta a Google hasta el clic y usa `youtube-nocookie.com` |
| 2026-11-28 | CL-16 | Página `/terminos`, enlazada desde el pie. Falta la revisión legal |
| 2026-11-28 | CL-13 | Enlaces "Contacto" del pie y del menú de escritorio apuntan a `/#contacto`; Contáctanos muestra el teléfono y el domicilio completo |
| 2026-11-28 | CL-10 | La consulta de certificados ya no deja el DNI en la URL; los enlaces antiguos se leen y se limpian |
| 2026-11-28 | CL-07, CL-08 | Pie del sitio y de reclamaciones con razón social, RUC, domicilio, correo y teléfono (desde `EMPRESA`) |
| 2026-11-28 | CL-04, CL-05, CL-06 | Datos del proveedor en la hoja; plazo en días hábiles (feriados de Perú) en la web, el backend y OVERSITE; N° de pedido y monto opcionales |
| 2026-11-28 | CL-02, CL-03 | Casilla de privacidad obligatoria, con la versión de la política, y encuesta opcional; columnas nuevas en el backend (rama `feat/cl-consentimiento-reclamos`) |
| 2026-11-28 | CL-01 | Página `/politica-privacidad`, enlazada desde el pie y desde el aviso del video. Faltan los códigos de la ANPD y la revisión legal |

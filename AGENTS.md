# Guía de trabajo de Maderera Oxapampa

Al comenzar, lee [MEMORY.md](MEMORY.md), el [contexto](planificacion/README.md), el [stack](planificacion/stack.md) y el [sprint correspondiente](planificacion/sprints.md). Si cambia una decisión del usuario, actualiza la memoria y los documentos afectados en la misma tarea.

## Convenciones iniciales

- Usa español para interfaz, documentación y términos del negocio. Marca pública «Maderera Oxapampa». Reserva la razón social para información institucional.
- Usa Next.js. Sigue el stack documentado y distingue las herramientas propuestas de las instaladas.
- En la estructura propuesta, coloca rutas en `src/app`, componentes en `src/components`, catálogo en `src/data/productos.ts`, lógica en `src/lib` y fotografías web en `public/images`.
- Componentes y tipos en PascalCase (`Cotizador`, `Producto`), funciones y variables en camelCase (`crearMensaje`), carpetas, imágenes e identificadores en kebab-case sin tildes (`mobiliario-escolar`). Respeta los nombres especiales de Next.js, como `page.tsx`.
- Una cotización es una solicitud del cliente. Distingue preparar el mensaje, abrir WhatsApp y confirmar un envío.

## Qué proteger

- No sobrescribas archivos del usuario, originales de marca, fotos fuente ni cambios ajenos al alcance. Genera copias optimizadas aparte.
- No borres el historial de decisiones. No cambies teléfonos, tarifas, razón social ni destino de cotizaciones sin datos confirmados.
- No expongas secretos ni datos de clientes en el repositorio, registros o ejemplos. No edites manualmente `.next`, `node_modules` ni el archivo de bloqueo generado por npm.
- No publiques, modifiques DNS ni envíes mensajes reales sin autorización para esa acción.

## Rutinas

- Al cerrar cada sprint, revisar los cambios y preparar un commit con los archivos del alcance. Para subirlo, comprobar destino, rama y autorización según el [flujo de Git](planificacion/sprints.md#primera-subida-a-git). Verificar el hash remoto y evitar subidas forzadas.

- Ante decisiones importantes del usuario, aplica [registrar-decision](.agents/skills/registrar-decision/SKILL.md).
- Al revisar un sprint, aplica [cerrar-sprint](.agents/skills/cerrar-sprint/SKILL.md).
- Cuando una tarea se repita, documenta el procedimiento estable en `.agents/skills/<nombre>/SKILL.md` y enlázalo aquí.

## Diseño responsive obligatorio

- Aplicar D013 de MEMORY.md a cada sección, ruta, componente, formulario, diálogo y estado nuevo. Mantener accesibles navegación, textos, imágenes y acciones con tacto, ratón y teclado.
- Usar tamaños fluidos y comprobar vertical y horizontal desde 320 px hasta pantallas amplias. Corregir recortes y superposiciones en su origen. Evitar ocultar el desborde de la página para disimularlos.
- Ampliar tests/responsive.spec.ts para cubrir las nuevas rutas e interacciones. Antes de cerrar cambios visuales, ejecutar npm run test:responsive y revisar visualmente los tamaños más exigentes. Registrar resultados y límites en el sprint correspondiente.
- La prueba inicia producción en el puerto local 3137. Usa Edge en Windows y Chromium de Playwright en otros sistemas (npx playwright install chromium si falta).

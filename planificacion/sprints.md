# Sprints de Maderera Oxapampa

El orden indica dependencias de trabajo. Marcar cada tarea al verificarla y añadir evidencia al cerrar el sprint. Los comandos son para PowerShell desde la raíz.

## S0 · Planificación

- [x] Registrar contexto, decisiones, reglas y stack.
- [x] Definir sprints y rutinas de memoria y cierre.

**Cerrado el 2026-12-23** — 12 enlaces locales verificados. Ambas skills pasaron una comprobación básica de nombre, descripción y contenido. El validador oficial quedó pendiente por falta de PyYAML.

## S1 · Preparar Next.js y subir el proyecto a Git

- [x] Comprobar `node -v`, `npm.cmd -v` y `npm.cmd view next@latest engines`. Revisar los archivos existentes y confirmar que la carpeta temporal esté libre.
- [x] Generar la aplicación y descargar dependencias en una carpeta temporal dentro del proyecto.

```powershell
npx.cmd create-next-app@latest oxapampa-base --ts --tailwind --eslint --app --src-dir --use-npm --import-alias "@/*" --disable-git --yes --skip-install
```

- [x] Revisar los archivos generados, incluidos los ocultos. Integrar fuentes, configuración, manifiesto y bloqueo en la raíz sin sobrescribir documentos ni AGENTS.md. Excluir cachés y node_modules. Ajustar el nombre con `npm.cmd pkg set name=maderera-oxapampa` y sincronizar el bloqueo con `npm.cmd install --package-lock-only`.
- [x] Ejecutar `npm.cmd ci`, registrar versiones con `npm.cmd ls --depth=0` y comprobar `npm.cmd run dev`. Detener el servidor antes de compilar.
- [x] Ejecutar `npm.cmd run lint`, `npx.cmd tsc --noEmit` y `npm.cmd run build`. Retirar la carpeta temporal tras verificar que solo contiene archivos generados ya integrados o reproducibles.

2026-12-23 · Base local verificada con npm ci, dev, lint, tsc y build. Subida inicial verificada en origin/main con el commit 85c96a5.

### Primera subida a Git

- [x] Comprobar `git --version` y `git rev-parse --show-toplevel`. Si la carpeta no pertenece a ningún repositorio, ejecutar `git init -b main` en la raíz.
- [x] Revisar `.gitignore`. Excluir `.env*`, credenciales, `node_modules/`, `.next/` y `oxapampa-base/`. Conservar el bloqueo de npm, la planificación, las reglas, la memoria y las skills.
- [x] Revisar `git status --short`, preparar los archivos del proyecto con `git add -- <rutas-revisadas>`, comprobar `git diff --cached` y ejecutar `git commit -m "chore: iniciar Next.js y documentar el proyecto"`.
- [x] Usar el repositorio de GitHub indicado por el usuario, conservando su visibilidad. Revisar `git remote -v`. Si falta el remoto, usar `git remote add origin <URL-confirmada>`. Sustituir los marcadores entre ángulos antes de ejecutar los comandos.
- [x] Consultar `git ls-remote origin`. Para un remoto vacío, ejecutar `git push -u origin main`. Si tiene historial, ejecutar `git fetch origin` y revisar ramas e historial antes de integrar cambios. Evitar sobrescribir trabajo remoto.
- [x] Comparar `git rev-parse HEAD` con el hash de `git ls-remote origin refs/heads/main` para la rama propuesta. Registrar la rama efectiva y el commit verificado.

**Cierre** — La raíz sirve la portada local, las tres comprobaciones pasan, se conserva la documentación y el commit está verificado en el remoto. Si falta el destino, dejar la subida pendiente y continuar con el desarrollo local.

## S2 · Primera portada

- [x] Bocetar la composición en escritorio y móvil con fotografía, marca, titular y selector de cinco familias.
- [x] Definir colores, tipografías, contraste y espaciado. Preparar imágenes optimizadas.
- [x] Implementar la portada estática y una navegación funcional hacia la selección de producto.

**Cierre** — A 360 y 1440 px se puede leer el titular y acceder a «Cotizar» sin desplazamiento horizontal.

2026-12-23 · Portada del MVP implementada sin desborde a 360 y 1440 px.

## S3 · Selección interactiva

- [x] Crear el catálogo compartido y asociar cada familia a su zona de imagen.
- [x] Sincronizar resaltado, selección, foco y panel con ratón, teclado y tacto.
- [x] Comprobar la lista con imagen ausente y con movimiento reducido.

**Cierre** — Cada acceso selecciona la familia correcta y cerrar el panel devuelve el foco al origen.

2026-12-23 · Probados los diez accesos con teclado y tacto, retorno del foco, movimiento reducido y lista sin foto.

## S4 · Cotización desde el inicio

- [x] Crear campos por familia, validar cantidades positivas y unidades, e incorporar la opción de asesoría.
- [x] Permitir agregar, editar y quitar productos. Mostrar un resumen antes de salir.
- [ ] Construir el mensaje y verificar tildes, saltos de línea y medidas con datos ficticios. Activar el enlace solo con canal y destino confirmados.

**Cierre** — Probar una puerta, una solicitud mixta y una consulta sin medidas. Verificar el destinatario y el texto sin enviar mensajes reales.

2026-12-23 · Solicitud mixta verificada a 360 y 1440 px con edición, eliminación, asesoría y validación de cantidad. El resumen conserva las tildes, medidas y saltos de línea. Falta confirmar el destino de WhatsApp. El pedido se conserva hasta recargar la página.

## S5 · Contenido y contacto

- [x] Integrar catálogo, historia y contacto según el afiche.
- [x] Conectar «Cotizar algo similar» al formulario existente. Añadir metadatos locales y textos alternativos.
- [ ] Confirmar datos de contacto e incorporar fotografías verificadas de proyectos reales.

2026-12-23 · En curso. Se verificaron los cinco ejemplos ilustrados, la categoría y descripción precargadas, la solicitud mixta y la ausencia de desborde horizontal a 360, 1024 y 1440 px. Pasaron ESLint, TypeScript y la compilación de producción.

**Cierre** — Cada acceso conserva el producto esperado y los datos públicos coinciden con la información validada.

## S6 · Pruebas y publicación

- [ ] Repetir las comprobaciones de S1 y probar todo el recorrido en móvil, escritorio y teclado. Revisar carga de imágenes, contraste y errores de consola.
- [ ] Revisar la vista previa, confirmar dominio, alojamiento y procedimiento para recuperar la versión anterior.
- [ ] Con autorización de publicación, desplegar y verificar navegación, imágenes y enlace de cotización en producción.

**Cierre** — Registrar URL, resultados y pendientes. Si solo existe una vista previa, dejar la publicación pendiente.

### Comprobación responsive transversal
2026-12-23 · D013. Pasaron lint, build y las 12 pruebas de npm run test:responsive en Edge con 11 tamaños simulados de 320 a 2560 px y giro de pantalla con formulario abierto. Se revisaron capturas móviles y de tablet. Sin pruebas en dispositivos físicos. Repetir en cada cambio de interfaz y ampliar la cobertura con las secciones nuevas.

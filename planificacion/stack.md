# Stack tecnológico

**Control de versiones** — Git con repositorio remoto. El [sprint 1](sprints.md) incluye la configuración y la primera subida.

**Confirmado por el usuario** — Next.js. Instalado el 2026-12-23 con Next.js 16.5.3, React 19.3.1, Node 24.16.0, npm 11.13.0, TypeScript 5.9.3, Tailwind 4.3.3 y Prettier 3.10.3. ESLint 9.39.5 se usa temporalmente por compatibilidad con los complementos de React. Está fuera de soporte.

| Propuesta | Uso |
| --- | --- |
| Node.js y npm | Entorno local, instalación y bloqueo de versiones con package-lock.json |
| Next.js con App Router, React y TypeScript | Renderizar el contenido en servidor y limitar el código cliente al selector y cotizador |
| Tailwind CSS y CSS | Diseño adaptable, estados de foco y transiciones con movimiento reducido |
| ESLint y TypeScript | Revisar calidad y tipos antes de compilar |
| next/image, SVG y máscaras CSS | Optimizar fotos y señalar productos sobre la escena |
| WhatsApp mediante enlace con texto codificado | Preparar solicitudes sin almacenar datos personales en un servidor |
| Vercel | Opción de alojamiento pendiente de elección |

Usar estado local para la solicitud. Compartir un catálogo único entre lista, zonas de imagen y formulario. Evaluar GSAP y Lucide solo si hacen falta al prototipar. Evitar instalar paquetes opcionales por adelantado.

Conservar el archivo de bloqueo y usar `npm ci` en instalaciones limpias posteriores.
La interfaz usa DM Sans Variable desde @fontsource-variable/dm-sans e iconos SVG de lucide-react.

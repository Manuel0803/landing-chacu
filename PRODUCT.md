# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Usuarios principales:** PyMEs, comercios y profesionales de Chaco, el NEA y Argentina que necesitan digitalizar su gestión operativa (por ejemplo, socios, cuotas, turnos, pacientes, stock o procesos internos) o construir una presencia web sólida.
- **Situación y trabajo a resolver:** Buscan un equipo técnico cercano y confiable que entienda su negocio, traduzca un problema operativo o comercial en una solución digital concreta —sin planillas ni vueltas— y los acompañe de principio a fin sin burocracia de agencia.

## Product Purpose

La landing page de **Chacú.io** presenta quiénes son, cómo trabajan, qué sistemas construyen y qué productos y proyectos reales ya tienen en producción, con el objetivo de generar confianza inmediata y convertir visitantes en conversaciones y proyectos calificados (por WhatsApp directo y formulario de contacto).

## Positioning

Trato directo de principio a fin con los dos co-founders desarrolladores (**Juan Pablo Bolanio** y **Manuel Visñuk**), sin intermediarios ni ejecutivos de cuenta, combinando cercanía e identidad local desde Resistencia, Chaco, Argentina con ingeniería full-stack demostrada en sistemas a medida y producto SaaS propio (**ChacuGym**).

## Operating Context

- **Evaluación del cliente:** Dueños de comercios, gimnasios, clínicas, profesionales independientes y responsables de PyMEs que evalúan proveedores principalmente desde el celular o la oficina, buscando claridad de propuesta, software real funcionando y un canal directo para consultar sin compromiso.
- **Proceso de trabajo confirmado:** 4 etapas — `01. Reunión` → `02. Propuesta` → `03. Desarrollo` → `04. Entrega`.
- **Entorno técnico del estudio:** Desarrollo full-stack (React, Astro, TypeScript, Node.js, Java / Spring Boot, PostgreSQL, Django/Python) y diseño de producto en Figma.

## Capabilities and Constraints

- **Base técnica nueva (migración confirmada):** **Astro + Tailwind CSS v4 + TypeScript + GSAP + Lenis** (reemplaza la versión previa en React 19 + Vite 7), usando `pnpm` como gestor de paquetes.
- **Servicios cerrados (4 pilares, sin Apps Móviles genéricas):**
  1. `01` Sistemas web & SaaS
  2. `02` Sitios web & E-commerce
  3. `03` Automatización e integraciones
  4. `04` Diseño UI/UX de producto
- **Canales de contacto confirmados:**
  - **WhatsApp oficial:** `+54 9 362 401-4034` (`https://wa.me/5493624014034?text=Hola%20Chac%C3%BA%2C%20quiero%20consultarles%20por%20un%20proyecto.`).
  - **Formulario web con EmailJS** (envío sin backend propio, preservando variables de entorno y estructura de campos `user_name`, `user_email`, `message`, honeypot `bot_field` y cooldown de 1 hora).
  - **Email directo y redes:** `chacochacu.io@gmail.com`, LinkedIn (`https://www.linkedin.com/in/chacu-io`) e Instagram (`https://www.instagram.com/chacu.io`).
- **Configuración centralizada:** Todos los datos reales de marca, founders, proyectos, servicios y EmailJS viven en `src/config/site.ts`.

## Brand Commitments

- **Nombre:** Chacú.io (`CHACU` en wordmark, `CH` en monograma).
- **Origen e identidad:** Resistencia, Chaco, Argentina — estudio de producto y software (`RESISTENCIA, AR / PRODUCT & SOFTWARE STUDIO`).
- **Voz confirmada:** Español argentino / voseo (`vos`, `contanos`, `trabajemos`), claro, directo, sin jerga corporativa vacía.
- **Brand assets activos (únicos vigentes):**
  - `public/brand/chacu-mark.svg` (monograma `CH`, usado también como favicon).
  - `public/brand/chacu-wordmark.svg` (wordmark `CHACU`).
  - *(Assets legados `chacu-logo.*`, `chacu-icon.ico` y `SavedByZero.otf` retirados.)*
- **Restricciones visuales comprometidas por brief:**
  - Estética editorial tech minimalista: `#F2F7F9` (Blanco Alabastro), `#02261E` (Verde Bosque Oscuro), `#DAFC92` (Verde Lima) y `#89C9C9` (Verde Agua Suave).
  - Tipografías: `Clash Display` (títulos, pesos 600 y 700), `Inter` (cuerpo) y `JetBrains Mono` (micro-etiquetas).
  - Cero tarjetas blancas con sombras pesadas y cero puntitos verdes decorativos tipo IA en encabezados (usar separador `/` o `01 / SECCIÓN`).

## Evidence on Hand

- **Producto insignia propio en producción:**
  - **ChacuGym** (`https://www.chacugym.com/`) — Plataforma SaaS propia en producción para gestión de gimnasios (socios, cuotas, vencimientos y cobros). *(Captura visual real pendiente de incorporar; usar bloque editorial dedicado hasta recibirla.)*
- **Proyectos de portfolio confirmados (conservar):**
  1. **Clínica Modelo Veterinaria** (`https://clinicamodeloveterinaria.site/`, `src/assets/media/clinica-modelo.webp`) — Landing page y sistema de gestión veterinaria (pacientes, historias clínicas, stock; React, Spring Boot, PostgreSQL, Nginx).
  2. **Vivir Plenamente** (`https://www.vivirplenamente.com.ar/`, `src/assets/media/vivirplenamente.webp`) — Rediseño completo de plataforma digital y portal periodístico orientado a personas mayores, familias y profesionales, con foco en accesibilidad, velocidad y navegación clara (Astro, React, Accesibilidad).
  3. **Web invitación Casamiento** (`https://paoydani.netlify.app/`, `src/assets/media/casamiento-pyd.webp`) — Landing page de invitación y gestión de invitados (React, API Google Sheets).
  4. **Portal de noticias (Pulso Digital)** (`https://pulsodigital.pythonanywhere.com/`, `src/assets/media/informatorio.webp`) — Portal web de noticias orientado a robótica (Django, Python).
- **Perfiles y fotos del equipo confirmados (conservar):**
  - **Juan Pablo Bolanio** — Co-Founder & Developer (`src/assets/media/juampi-presentacion.webp`, LinkedIn `https://www.linkedin.com/in/bolaniojuanpablo`, GitHub `https://www.github.com/juampibolanio`).
  - **Manuel Visñuk** — Co-Founder & Developer (`src/assets/media/manu-presentacion.webp`, LinkedIn `https://www.linkedin.com/in/manuelvisnuk`, GitHub `https://www.github.com/Manuel0803`).
- **Ausencias explícitas (no fabricar):**
  - Captura de pantalla real de ChacuGym todavía no provista.
  - No hay testimonios ni reseñas de clientes en el repositorio.
  - No hay precios, planes ni métricas de rendimiento/SLA verificadas.

## Product Principles

1. **Sin intermediarios:** Quien te escucha en la primera reunión es quien diseña y programa tu sistema; la comunicación refleja trato directo con los founders.
2. **Sistemas reales antes que promesas genéricas:** Priorizar pruebas concretas (ChacuGym en producción, sistemas entregados y proceso transparente) por encima de jerga vacía.
3. **Cercanía local con estándar profesional:** Hablar en español argentino natural (voseo), desde Resistencia, Chaco, resolviendo necesidades concretas de PyMEs y profesionales con ingeniería mantenible.
4. **Fricción mínima para conversar:** Facilitar el primer contacto directo por WhatsApp oficial y formulario de consulta sin compromiso.

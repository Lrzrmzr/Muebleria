<div align="center">

# 🛋️ Mueblería

**Plantilla de e‑commerce/landing para tiendas de muebles**, construida con Next.js 16 y React 19.

Catálogo con vista previa interactiva, visualizador 3D de muebles y cotización directa por WhatsApp — sin backend, sin fotografía de stock y sin costos de API.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-r185-000000?logo=three.js&logoColor=white)](https://threejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-11-F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)

</div>

---

## Tabla de contenido

- [Vista previa](#vista-previa)
- [Características](#características)
- [Stack tecnológico](#stack-tecnológico)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Empezar](#empezar)
- [Configurar tu negocio](#configurar-tu-negocio)
- [Decisiones de diseño y arquitectura](#decisiones-de-diseño-y-arquitectura)
- [Solución de problemas](#solución-de-problemas)
- [Próximos pasos sugeridos](#próximos-pasos-sugeridos)
- [Licencia](#licencia)

---

## Vista previa

| Landing (hero) | Modal de producto |
| :---: | :---: |
| ![Hero](docs/screenshots/hero.png) | ![Modal de producto con acabados y ángulos](docs/screenshots/product-modal.png) |

| Visualizador 3D | Modo oscuro |
| :---: | :---: |
| ![Visualizador 3D](docs/screenshots/visualizer-3d.png) | ![Modo oscuro](docs/screenshots/dark-mode.png) |

## Características

- 🛋️ **Catálogo filtrable** por categoría (salas, sillas, comedores, recámaras, colchones), con datos tipados en [`data/products.ts`](data/products.ts).
- 🔍 **Modal de vista previa por producto**: selector de acabado (recolorea la pieza al vuelo) + interruptor de ángulo (frente / ángulo / detalle), sin depender de fotografía real.
- 🧊 **Visualizador 3D interactivo** con Three.js: modelos paramétricos (sofá, silla, mesa) que se rotan, se hace zoom y se recolorean en vivo — sin archivos `.glb` ni pipeline de modelado externo.
- 🎨 **Sistema de ilustración propio**: toda la iconografía del catálogo y el hero es SVG hecho a mano, no fotografía de stock con licencia ajena (ver [decisiones de diseño](#decisiones-de-diseño-y-arquitectura)).
- 💬 **"Bot" de WhatsApp gratuito**: widget flotante con respuestas rápidas, botón de cotización por producto y formulario de contacto — todo mediante enlaces `wa.me` oficiales, sin backend ni llaves de API.
- 🌗 **Modo claro/oscuro** persistente con `next-themes`.
- 🔎 **SEO listo para producción**: metadata de Open Graph/Twitter, JSON-LD (`FurnitureStore`), `robots.ts` y `sitemap.ts` generados por Next.js.
- 📱 **Totalmente responsive**, animaciones con Framer Motion y componentes accesibles (`aria-label`, `focus-visible`, navegación por teclado en el modal).

## Stack tecnológico

| Categoría | Tecnología |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| Librería UI | [React 19](https://react.dev/) |
| Lenguaje | [TypeScript 5](https://www.typescriptlang.org/) |
| Estilos | [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) (`base-nova`) |
| Animación | [Framer Motion](https://motion.dev/) |
| Escena 3D | [Three.js](https://threejs.org/) + [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) + [@react-three/drei](https://github.com/pmndrs/drei) |
| Iconografía | [lucide-react](https://lucide.dev/) + iconos SVG propios |
| Tema claro/oscuro | [next-themes](https://github.com/pacocoursey/next-themes) |
| Gestor de paquetes | [pnpm](https://pnpm.io/) |
| Linting | ESLint 9 (`eslint-config-next`) |

## Estructura del proyecto

```text
app/                        Rutas y layout raíz (App Router)
├─ layout.tsx                Metadata SEO, fuentes, ThemeProvider
├─ page.tsx                  Composición de secciones + JSON-LD
├─ robots.ts / sitemap.ts    SEO técnico generado por Next.js
└─ globals.css               Paleta de colores, tema claro/oscuro, utilidades

components/
├─ layout/                  Header, Footer, ThemeToggle
├─ sections/                Hero, About, Catalog, Visualizer3D, Gallery, Testimonials, Contact
├─ catalog/                 ProductCard y modal de vista previa (acabados + ángulos)
├─ three/                   Scene.tsx y modelos paramétricos (sofá, silla, mesa)
├─ illustrations/           Ilustraciones SVG propias (sin fotos de stock)
├─ whatsapp/                Widget flotante estilo "bot" de WhatsApp
└─ icons/                   Iconos SVG (redes sociales, WhatsApp)

data/                        Fuente única de verdad para contenido
├─ site.ts                   Nombre, dirección, teléfono, horario, mapa (¡edita esto!)
├─ products.ts                Catálogo, precios, acabados por producto
├─ materials.ts               Paleta de acabados/telas disponibles
└─ testimonials.ts            Reseñas de ejemplo

lib/                          Utilidades (cn, tonos de color, enlaces wa.me)
```

## Empezar

**Requisitos:** Node.js ≥ 20 y [pnpm](https://pnpm.io/installation) ≥ 9.

```bash
pnpm install
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000).

Otros scripts disponibles:

```bash
pnpm build   # build de producción
pnpm start   # sirve el build de producción
pnpm lint    # ESLint
```

## Configurar tu negocio

Este proyecto se pensó como plantilla reutilizable: todos los datos de ejemplo son genéricos y viven en archivos de datos, no repartidos por el código.

1. **Datos del negocio** → [`data/site.ts`](data/site.ts): nombre, dirección, número de WhatsApp (`whatsappNumber`, en formato E.164 sin `+`), horario, redes sociales y el mapa embebido de OpenStreetMap.
2. **Catálogo** → [`data/products.ts`](data/products.ts): agrega, edita o quita productos, precios y acabados disponibles por pieza.
3. **Paleta de acabados** → [`data/materials.ts`](data/materials.ts): colores de madera/tela que alimentan tanto la sección "Nosotros" como el selector de acabados del modal.
4. **Paleta de marca** → [`app/globals.css`](app/globals.css): variables `--clay`, `--walnut`, `--sage`, `--brass` (modo claro y oscuro).
5. **Fotografía real** (opcional): cuando el negocio tenga fotos propias, sustituye los componentes de `components/illustrations` por `next/image` apuntando a tus imágenes.

## Decisiones de diseño y arquitectura

<details>
<summary><strong>¿Por qué ilustraciones SVG en vez de fotos de stock?</strong></summary>

<br>

Las plantillas de sitios de mueblerías suelen venir con fotos de stock (p. ej. Shutterstock) licenciadas para esa plantilla puntual, no reutilizables libremente en otro proyecto. En su lugar, el catálogo, el showroom y el hero usan ilustraciones SVG propias (`components/illustrations`) cuyo color cambia según el acabado elegido — esto es también lo que permite las "vistas" (frente / ángulo / detalle) del modal de producto sin necesitar fotografía real.

</details>

<details>
<summary><strong>¿Por qué modelos 3D paramétricos en vez de archivos .glb?</strong></summary>

<br>

`components/sections/Visualizer3D.tsx` monta una escena de Three.js con modelos geométricos simples (sofá, silla, mesa) construidos con primitivas (`RoundedBox`, cilindros), que se pueden rotar, hacer zoom y recolorear. Al no depender de archivos `.glb` externos, no se necesita un pipeline de modelado 3D ni assets pesados para tener una vista volumétrica del catálogo.

</details>

<details>
<summary><strong>¿Por qué wa.me en vez de una API de WhatsApp como CallMeBot?</strong></summary>

<br>

Se evaluó [CallMeBot](https://www.callmebot.com/blog/free-api-whatsapp-messages/) para el "bot" de WhatsApp, pero su API está pensada para **notificaciones de un solo remitente hacia un solo número** (ese número debe registrar la API key mandándole un mensaje al bot una sola vez); no sirve para que múltiples visitantes del sitio conversen con el negocio.

En su lugar, el sitio usa el enlace oficial de **click-to-chat de WhatsApp** (`wa.me`), gratuito, sin API key, sin backend y sin límite de usuarios:

- **Botón flotante** ([`WhatsAppWidget.tsx`](components/whatsapp/WhatsAppWidget.tsx)): simula un bot con respuestas rápidas ("Ver catálogo", "Cotizar", "Horario", "Hablar con un asesor") que abren WhatsApp con el mensaje ya redactado.
- **Botón "Cotizar" por producto**: arma el mensaje con el nombre del mueble y el acabado elegido.
- **Formulario de contacto**: en vez de enviar un correo, arma un mensaje de WhatsApp con los datos capturados.

Si más adelante se necesita que el dueño reciba una notificación automática cuando alguien cotiza (en vez de depender de que el cliente escriba primero), CallMeBot sí sirve para ese caso puntual — pero requeriría un backend o función serverless, porque su endpoint no acepta llamadas directas desde el navegador por CORS, y el número del dueño debe registrar su propia API key.

</details>

## Solución de problemas

<details>
<summary><strong>pnpm falla con <code>ERR_PNPM_IGNORED_BUILDS</code></strong></summary>

<br>

pnpm bloquea por seguridad los scripts de instalación de `sharp` y `unrs-resolver` (dependencias transitivas de Next.js). El [`pnpm-workspace.yaml`](pnpm-workspace.yaml) del repo ya los permite explícitamente (`allowBuilds`); si el error persiste, corre `pnpm approve-builds` y confirma ambos paquetes.

</details>

<details>
<summary><strong>Veo warnings de <code>THREE.Clock</code> o <code>WebGLProgram</code> en consola</strong></summary>

<br>

Son inofensivos y no vienen del código del proyecto: `THREE.Clock` es un aviso de deprecación interno de `@react-three/fiber` (aún no migra a `THREE.Timer`), y los `warning X4122` son ruido del compilador de shaders de ANGLE/Direct3D en Windows al usar materiales PBR — comunes en cualquier proyecto de Three.js sobre Windows y sin efecto en el render.

</details>

## Próximos pasos sugeridos

- Conectar `data/products.ts` a un CMS o base de datos si el catálogo crece.
- Sustituir las ilustraciones SVG por fotografía real del inventario.
- Agregar analítica (p. ej. Plausible o GA4) para medir clics en los CTAs de WhatsApp.
- Si se requiere notificar al dueño en tiempo real, evaluar una función serverless + CallMeBot o WhatsApp Business API.

## Licencia

Este repositorio no define una licencia todavía. Agrega un archivo `LICENSE` (por ejemplo MIT) antes de distribuirlo o publicarlo como plantilla de código abierto.

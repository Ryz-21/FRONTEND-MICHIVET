# MichiVet — Demo de automatización para veterinaria

Landing Angular para presentar una automatización de atención por WhatsApp.
La demo pública simula conversaciones; la integración real se mantiene privada
por protección de datos.

## Identidad del asistente

El asistente de la demo se llama **Mía** y se presenta como:

> «Hola, soy Mía, asistente digital de MichiVet. ¿En qué puedo ayudarte?»

En una implementación real, el nombre del asistente y el nombre del negocio se
personalizan para un veterinario independiente, un consultorio o una clínica
veterinaria con equipo. La solución no está atada a la marca MichiVet.

## Dirección visual

La interfaz sigue una dirección editorial y cálida, específica para una
veterinaria:

- **Blanco cálido** como superficie: `#f4f0e8`.
- **Negro verdoso** para estructura y contraste: `#171b18`.
- **Naranja cálido** como acento y llamada a la acción: `#e99a3d`.
- Gatito tricolor como firma visual: blanco, negro y naranja.
- Tipografía display serif para momentos emocionales y sans-serif pesada para
  controles, navegación y datos.
- Bordes definidos, sombras cortas y pequeños giros para evitar una estética
  genérica de dashboard.
- La demo de conversación se presenta dentro de un teléfono.

La dirección se construyó aplicando la skill `frontend-design`. La skill ayuda
a generar el criterio visual, pero no es necesaria para mantener el proyecto:
los tokens, decisiones y componentes importantes están documentados aquí y en
`src/app/features/landing/landing.component.scss`.

## Estructura visual

```text
src/app/
├── i18n/
│   ├── index.ts
│   └── locales/
│       ├── es.json
│       ├── en.json
│       └── ru.json
├── features/
│   └── landing/
│       ├── landing.component.ts
│       ├── landing.component.html
│       └── landing.component.scss
└── app.ts
```

`app.ts` funciona como shell y `features/landing` contiene la experiencia
visual. Las traducciones viven fuera de la lógica del componente para evitar
que la landing vuelva a convertirse en un monolito.

## Cómo pedir diseños parecidos

Puedes reutilizar este brief:

> Diseña una landing Angular para [producto y audiencia]. La página debe tener
> un objetivo principal claro: [objetivo]. Usa una identidad visual propia,
> no una plantilla SaaS. Define una paleta de 4–6 colores con nombres y hex,
> una tipografía display y otra de interfaz, una firma visual relacionada con
> el producto y una jerarquía clara de CTA. Incluye responsive móvil,
> navegación por teclado, estados de foco visibles y `prefers-reduced-motion`.
> Si existe una demo, muéstrala dentro del dispositivo o artefacto donde el
> usuario realmente la usaría. Separa explícitamente demo pública y datos
> privados. Antes de programar, presenta una dirección visual breve y revisa
> que no parezca el resultado genérico de una plantilla.

Para repetir esta dirección concreta, añade:

> Usa blanco cálido, negro verdoso y naranja, con una mascota o gatito
> tricolor como firma; combina composición editorial, bordes firmes, sombras
> cortas y una demo dentro de un teléfono.

## i18n de Angular

El proyecto usa el sistema nativo de Angular i18n:

- Atributos `i18n` e `i18n-*` en los templates.
- `$localize` para textos dinámicos.
- IDs estables como `@@demoGreeting` y `@@questionHours`.
- Diccionarios runtime en `src/app/i18n/locales/`.
- `@angular/localize` instalado en `package.json`.

Extraer los mensajes:

```bash
npx ng extract-i18n --format=xlf --output-path=src/locale
```

Para construir una versión localizada:

```bash
npx ng build --localize
```

## PrimeNG

El diálogo de contacto utiliza `p-dialog` y la información se organiza con
`p-accordion`. El usuario puede confirmar antes de abrir WhatsApp y conocer
que el nombre del asistente y los datos del negocio son personalizables.

## Desarrollo

```bash
npm install
npm start
```

## Producción

```bash
npm run build
```

El resultado se genera en:

```text
dist/vet-whatsapp-demo
```

En Vercel, usa Angular como framework y configura el output directory:

```text
dist/vet-whatsapp-demo
```

Si se despliega como **Cloudflare Worker con assets**, no existe un campo
`Output directory` en el panel. Wrangler utiliza `wrangler.jsonc`, donde se
define:

```json
{
  "assets": {
    "directory": "./dist/vet-whatsapp-demo"
  }
}
```

En ese caso usa:

```text
Build command: npm run build
Deploy command: npx wrangler deploy
Preview command: npx wrangler dev
```

Para permitir que la demo se embeba únicamente desde el portafolio, el
proyecto incluye `public/_headers` con una política `frame-ancestors` para:

```text
https://leovaldiviasuasnabar.dev
https://www.leovaldiviasuasnabar.dev
```

## Contacto y WhatsApp

Las acciones de contacto abren primero un diálogo propio de Angular 22. El
usuario puede revisar la información y decidir si desea abrir WhatsApp en una
pestaña nueva.

El diálogo incluye preguntas frecuentes sobre:

- Personalización del nombre y personalidad del asistente.
- Adaptación para veterinarios independientes, consultorios y clínicas.
- Separación entre demo pública e integración privada.

El número configurado para la demo es:

```text
+51 950759293
```

El diálogo y los acordeones se implementan sin PrimeNG para mantener el bundle
ligero, controlar el diseño y evitar dependencias o licencias adicionales.

## Identidad visual adicional

- El favicon usa `public/michivet-icon.svg`, inspirado en la gata tricolor.
- El navbar permanece fijo durante el scroll.
- La foto de la gata se utiliza como fondo sutil del hero.
- Los enlaces del navbar tienen subrayado y desplazamiento animados.
- El selector de idioma cambia ES → EN → RU con transición fade.

# MichiVet â€” Demo de automatizaciÃ³n para veterinaria

Landing Angular para presentar una automatizaciÃ³n de atenciÃ³n por WhatsApp.
La demo pÃºblica simula conversaciones; la integraciÃ³n real se mantiene privada
por protecciÃ³n de datos.

## DirecciÃ³n visual

La interfaz sigue una direcciÃ³n editorial y cÃ¡lida, especÃ­fica para una
veterinaria:

- **Blanco cÃ¡lido** como superficie: `#f4f0e8`.
- **Negro verdoso** para estructura y contraste: `#171b18`.
- **Naranja cÃ¡lido** como acento y llamada a la acciÃ³n: `#e99a3d`.
- Gatito tricolor como firma visual: blanco, negro y naranja.
- TipografÃ­a display serif para momentos emocionales y sans-serif pesada para
  controles, navegaciÃ³n y datos.
- Bordes definidos, sombras cortas y pequeÃ±os giros para evitar una estÃ©tica
  genÃ©rica de dashboard.
- La demo de conversaciÃ³n se presenta dentro de un telÃ©fono, no como una
  tarjeta de chat genÃ©rica.

La direcciÃ³n se construyÃ³ aplicando la skill `frontend-design`. La skill ayuda
a generar el criterio visual, pero no es necesaria para mantener el proyecto:
los tokens, decisiones y componentes importantes estÃ¡n documentados aquÃ­ y en
`src/app/features/landing/landing.component.scss`.

## Estructura visual

```text
src/app/
â”œâ”€â”€ i18n/
â”‚   â”œâ”€â”€ index.ts
â”‚   â””â”€â”€ locales/
â”‚       â”œâ”€â”€ es.json
â”‚       â”œâ”€â”€ en.json
â”‚       â””â”€â”€ ru.json
â”œâ”€â”€ features/
â”‚   â””â”€â”€ landing/
â”‚       â”œâ”€â”€ landing.component.ts
â”‚       â”œâ”€â”€ landing.component.html
â”‚       â””â”€â”€ landing.component.scss
â””â”€â”€ app.ts
```

`app.ts` funciona como shell y `features/landing` contiene la experiencia
visual. Las traducciones viven fuera de la lÃ³gica del componente para evitar
que la landing vuelva a convertirse en un monolito.

## CÃ³mo pedir diseÃ±os parecidos

Puedes reutilizar este brief:

> DiseÃ±a una landing Angular para [producto y audiencia]. La pÃ¡gina debe tener
> un objetivo principal claro: [objetivo]. Usa una identidad visual propia,
> no una plantilla SaaS. Define una paleta de 4â€“6 colores con nombres y hex,
> una tipografÃ­a display y otra de interfaz, una firma visual relacionada con
> el producto y una jerarquÃ­a clara de CTA. Incluye responsive mÃ³vil,
> navegaciÃ³n por teclado, estados de foco visibles y `prefers-reduced-motion`.
> Si existe una demo, muÃ©strala dentro del dispositivo o artefacto donde el
> usuario realmente la usarÃ­a. Separa explÃ­citamente demo pÃºblica y datos
> privados. Antes de programar, presenta una direcciÃ³n visual breve y revisa
> que no parezca el resultado genÃ©rico de una plantilla.

Para repetir esta direcciÃ³n concreta, aÃ±ade:

> Usa blanco cÃ¡lido, negro verdoso y naranja, con una mascota/gatito tricolor
> como firma; combina composiciÃ³n editorial, bordes firmes, sombras cortas y
> una demo dentro de un telÃ©fono.

## i18n de Angular

El proyecto usa el sistema nativo de Angular i18n:

- Atributos `i18n` e `i18n-*` en `src/app/app.html`.
- `$localize` para textos dinÃ¡micos definidos en `src/app/app.ts`.
- IDs estables como `@@demoGreeting` y `@@questionHours`.
- `@angular/localize` instalado en `package.json`.

Extraer los mensajes:

```bash
npx ng extract-i18n --format=xlf --output-path=src/locale
```

El archivo generado se puede traducir como `messages.es.xlf`,
`messages.en.xlf`, etc. Para construir una versiÃ³n localizada, configura
`i18n.sourceLocale` y `i18n.locales` en `angular.json` y usa:

```bash
npx ng build --localize
```

La demo actual tiene espaÃ±ol como idioma fuente. La estructura ya estÃ¡
preparada para aÃ±adir inglÃ©s o ruso sin mezclar textos traducidos dentro de la
lÃ³gica visual.

## Desarrollo

```bash
npm install
npm start
```

## ProducciÃ³n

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


## Identidad del asistente

El asistente de la demo se llama **Mía** y se presenta como:

> “Hola, soy Mía, asistente digital de MichiVet. ¿En qué puedo ayudarte?”

En una implementación real, el nombre del asistente y el nombre del negocio se personalizan para un veterinario independiente, un consultorio o una clínica veterinaria con equipo. La solución no está atada a la marca MichiVet.

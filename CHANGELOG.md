# Changelog

## [2026-12-06] — Demo Angular MichiVet

### Añadido

- Diálogo de contacto propio desarrollado con Angular 22.
- Acordeón de preguntas frecuentes dentro del diálogo.
- Confirmación antes de redirigir a WhatsApp.
- Enlace a WhatsApp:
  `https://wa.me/51950759293`.
- Asistente personalizable llamado “Mía” en la demo.
- Información orientada a veterinarios independientes, consultorios y clínicas.
- Traducciones en español, inglés y ruso para la landing, el teléfono y el diálogo.
- Selector de idioma reactivo con animación fade.
- Mockup de conversación dentro de un teléfono.
- Favicon SVG personalizado inspirado en la gata tricolor.
- Foto de la gata como fondo sutil del hero.
- Navbar fijo durante el desplazamiento.
- Animaciones hover en los enlaces del navbar.

### Cambiado

- El contacto ya no abre directamente un enlace sin contexto: primero muestra
  la información y solicita confirmación.
- El saludo dejó de usar “MichiBot” y ahora presenta al asistente con un nombre
  personalizable.
- Se eliminó PrimeNG, PrimeIcons y sus temas.
- El diálogo y el acordeón ahora son componentes visuales propios de Angular.
- Se redujo el bundle inicial al retirar PrimeNG.

### Verificación

```text
npm run build ✅
```

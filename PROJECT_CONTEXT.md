# Contexto del Proyecto: Universo 4 Meses (Saturno)

- **Fecha de entrega:** 11 de diciembre de 2026
- **Stack:** HTML5, CSS3 (Variables, Grid, Flexbox, Glassmorphism), JavaScript Vanilla (ES6+), HTML5 Canvas.
- **Estado actual:** Fase 1 - Arquitectura base, fondo espacial animado en Canvas, pantalla de bienvenida (desbloqueo de AudioContext), Hero con Saturno + contador en vivo, reproductor estilo Spotify funcional y galería dinámica de recuerdos.

## Estructura de Archivos
- `index.html`: Estructura semántica principal, overlay de bienvenida, hero, galería y reproductor fijo.
- `css/variables.css`: Paleta cromática espacial, tipografías y tokens de diseño.
- `css/main.css`: Reset, layout general, animaciones de Saturno y responsive design.
- `css/components.css`: Estilos del reproductor tipo Spotify, tarjetas de recuerdos (glassmorphism) y modal de vista previa.
- `js/data.js`: Fuente única de verdad para canciones, recuerdos (fotos + frases) y fecha de inicio de la relación.
- `js/space-canvas.js`: Renderizado de estrellas con profundidad (parallax sutil) y polvo cósmico.
- `js/player.js`: Controlador de reproducción de audio, playlist, barra de progreso y controles.
- `js/app.js`: Lógica de contador en tiempo real, renderizado de tarjetas y modal interactivo.

## Pendientes / Próximos Pasos
- [ ] Integrar archivos `.mp3` reales y portadas en `assets/audio/` y `assets/images/`.
- [ ] Personalizar textos, fecha exacta y fotografías de pareja en `js/data.js`.
- [ ] Generar o refinar gráfico de Saturno de alta calidad si se requiere mayor realismo.
- [ ] Pruebas de rendimiento y visualización móvil (iOS / Android).
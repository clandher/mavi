# Videos de TikTok

16 videos verticales (1080×1920, 30 cuadros por segundo): 8 funciones de mavi en dos variantes.

> La segunda versión, con voz y sin teléfono, está en [`v2`](v2/README.md). Los 16 de aquí llevan teléfono en el cierre: no publicarlos.

- **A**: demostración en un celular, 17 s, música a 108 bpm.
- **B**: texto grande con la pregunta o el problema y acercamientos a la app, 15.5 s, 120 bpm.

Las pantallas salen de la app real con una academia inventada. La música y los sonidos se generan en `audio.py`, así que no hay licencias de por medio.

| Archivo | Qué hace |
| --- | --- |
| `guiones.js` | Textos, tiempos (en pulsos) y tomas de cada video. **Aquí se cambia casi todo.** |
| `video.html` | Dibuja cada cuadro: celular, cámara, textos y cierre |
| `capturas.js`, `captura.js` | Recorren la app y guardan las pantallas |
| `seed.py` | Academia de ejemplo (solo para una base local) |
| `audio.py` | Música y efectos |
| `render.js` | Arma los MP4: `node render.js pago-A pago-B` → `/tmp/w/out` |
| `hoja.js` | Hoja de 14 cuadros para revisar antes de armar: `node hoja.js pago-A` |

Primero `bash preparar.sh`; luego, en otra terminal, `node render.js ...`.

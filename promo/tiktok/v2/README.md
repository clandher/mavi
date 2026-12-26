# Segunda versión: con voz

16 videos: 8 funciones en dos variantes, de 20 a 27 s. Un problema real con humor, la voz dice qué es Mavi antes del segundo 7, etiqueta fija con la explicación, subtítulos y un cierre idéntico en todos: la pelota rebota en cada letra y queda como punto de la i.

Los videos y su texto no llevan teléfono ni datos de la landing.

| Archivo | Qué hace |
| --- | --- |
| `guion.js`, `guiones2.js` | Lo que se lee, cuándo pasa cada cosa y el cierre |
| `escenas.js` | Dibujos de humor: libreta, calculadora, playera, carro, perro... |
| `voces.json` | Lo que se oye: voz, velocidad y texto (montos en palabras) |
| `voz.py` | Hace las voces, recorta pausas y las revisa con Whisper |
| `video.html` | Dibuja cada cuadro; el ritmo sale de lo que dura cada voz |
| `audio.py` | Mezcla voz, música, efectos y firma sonora |
| `hoja.js`, `revisa.py` | Hoja de cuadros y transcripción del MP4 terminado |

## Armar

1. Capturas y tipografías: `bash ../preparar.sh`. Falta aparte la letra manuscrita: `caveat-latin-700-normal.woff2` del paquete npm `@fontsource/caveat` (licencia OFL) en `/tmp/w/font/caveat.woff2`.
2. Modelos, desde las versiones de `k2-fsa/sherpa-onnx` en GitHub, en `/tmp/v/m`: `sherpa-onnx-supertonic-3-tts-int8-2026-05-11` (tts-models) y `sherpa-onnx-whisper-small` (asr-models). Python en `/tmp/v/ve` con `sherpa-onnx numpy scipy soundfile`.
3. Copia esta carpeta a `/tmp/w/v2` y corre `voz.py voces.json /tmp/w/v2/voz`.
4. Con `servidor-video.js` abierto: `node render.js pago-A pago-B` → `/tmp/w/out2`.

La voz es Supertonic 3 (modelo con licencia OpenRAIL-M). Permite uso comercial y pide avisar que el contenido se hizo con IA: al publicar, activa la etiqueta de contenido generado con IA de TikTok.

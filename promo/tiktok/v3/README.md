# Tercera versión: academias en general

8 videos, uno por función, en la variante que eligió Armando. Mavi se presenta como «la aplicación para academias»; no salen canchas, balones ni palabras de fútbol. Se arma igual que `../v2` (ver su README), con estas diferencias:

- `guiones3.js` y `voces.json`: lo que se lee y lo que se oye. Los guiones anteriores siguen en `guion.js` y `guiones2.js` porque comparten funciones.
- `seed3.py`, `shots3.js`, `cap3.js`: academia de ejemplo «Academia Aurora» y sus capturas, en `/tmp/w/cap3`.
- Copia esta carpeta a `/tmp/w/v3`; `node render.js pago-G` deja el video en `/tmp/w/out3`.

Con `voz.py`, revisa que Whisper oiga «academias» y no «academia»: antes de una vocal o de una uve se pierde la ese. Se arregla con la velocidad o cambiando la coma por punto y coma.

# Blackjack

Blackjack multijugador por salas. La mesa va en la pantalla grande y cada celular es un asiento con sus fichas y sus cartas. Funciona entre navegadores con P2P (WebRTC por PeerJS), sin servidor propio.

## Cómo se juega

1. En la laptop: **Crear sala**. Aparece un QR y una clave de 5 letras. Elige las reglas de la mesa y el número de rondas.
2. **Proyector** abre otra ventana para la TV o proyector. Tócala una vez para pantalla completa y sonido. La ventana del monitor queda como panel del anfitrión.
3. Cada persona escanea el QR (o escribe la clave), pone su nombre y elige color. De 1 a 12 jugadores.
4. Cada ronda: 20 segundos para apostar con fichas de 10, 50, 100 y 500. Luego cada quien juega su turno de 30 segundos: pedir, plantarse, doblar, dividir o rendirse. Si la banca muestra As se ofrece seguro.
5. La banca juega sola. Quien se queda sin fichas queda eliminado.
6. Al terminar las rondas, podio por saldo.

Detalle completo en [docs/requerimientos.md](docs/requerimientos.md) y reglas en [docs/reglas.md](docs/reglas.md).

## Tecnologías

- HTML, CSS y JavaScript con módulos nativos. Sin compilación.
- [PeerJS](https://peerjs.com/) para la conexión P2P y [qrcode](https://www.npmjs.com/package/qrcode) para el QR, cargados desde jsDelivr con el import map de `index.html`.
- Sonidos con Web Audio, sin archivos.
- Pruebas con el corredor nativo de Node (`node --test`).

## Estructura

```
index.html                 página única
manifest.webmanifest       instalación como app
sw.js                      caché sin conexión
assets/cartas/             52 cartas y el reverso
assets/logo/               logos e íconos
src/
  main.js                  une red, reglas y vistas
  reglas/config.js         perfil de la mesa y opciones
  reglas/mano.js           totales, suave, blackjack
  reglas/pagos.js          resultado y pago de cada mano
  reglas/ronda.js          la partida completa (funciones puras)
  mazo/cartas.js           baraja de 52 cartas
  mazo/zapato.js           barajar y zapato
  red/red.js               conexión P2P
  comun/                   HTML, sonido y efectos compartidos
  inicio/ monitor/ jugador/   una vista por carpeta
  estilos/                 tokens, base, componentes y mesa
docs/                      requerimientos y reglas
```

Para cambiar tiempos, saldo inicial o fichas, edita `src/reglas/config.js`.

## Licencia

MIT. Ver [LICENSE](LICENSE).

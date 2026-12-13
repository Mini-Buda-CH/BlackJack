# Requerimientos

## Roles

| Rol | Dispositivo | Qué hace |
|-----|-------------|----------|
| Monitor | Laptop del anfitrión | Crea la sala y configura la mesa. En la partida es un panel privado: banca, manos de todos, zapato, pausa y fin. Es el anfitrión: aplica todas las reglas. |
| Proyector | Ventana que abre el monitor, en la TV o proyector | La mesa para el público: QR, clave y jugadores al inicio; después la banca y los asientos con sus cartas, apuestas y resultados, sin botones. Lee la partida que guarda el monitor en el mismo navegador. |
| Jugador | Celular | Apuesta con fichas y juega sus manos. |

La banca juega sola. No hay rol de crupier.

## Mesa

1. De 1 a 12 jugadores. Se entra con el QR o con la clave de 5 letras. Ya empezada la partida no entra nadie nuevo.
2. Perfil base: 6 mazos, la banca se planta en 17 suave (S17), blackjack paga 3:2, la banca revisa su carta oculta con As o figura.
3. El anfitrión puede cambiar en el lobby: S17 o H17, pago 3:2 o 6:5, 1, 2, 6 u 8 mazos y 5, 10, 20 rondas o libre.
4. El zapato se baraja de nuevo cuando queda menos de una cuarta parte.

## Fichas

1. Cada jugador empieza con 1,000 fichas.
2. Fichas de 10, 50, 100 y 500. La apuesta va en múltiplos de 10 para que 3:2, 6:5 y el seguro den números enteros.
3. Quien queda con menos de 10 fichas queda eliminado y mira la partida.

## Ronda

1. Apuestas: 20 segundos. Quien no apuesta no juega esa ronda.
2. Reparto: dos cartas a cada jugador y a la banca, una boca abajo.
3. Seguro: si la banca muestra As, 10 segundos para tomar seguro de media apuesta. Paga 2:1.
4. Si la banca tiene blackjack, la ronda termina antes de los turnos.
5. Turnos: 30 segundos por mano. Si se acaba el tiempo, la mano se planta. Una mano de 21 se planta sola.
6. Acciones: pedir, plantarse, doblar con dos cartas, dividir parejas del mismo rango hasta 4 manos, rendirse con las dos primeras cartas y recuperar la mitad.
7. Los ases divididos reciben una carta cada uno y no se vuelven a dividir. 21 después de dividir no es blackjack.
8. La banca juega solo si queda alguna mano pendiente.
9. Pago: 7 segundos con los resultados y sigue la siguiente ronda.
10. El anfitrión puede pausar en cualquier momento.

## Fin

1. Al llegar al número de rondas, o si el anfitrión pulsa Terminar, se muestra el podio por saldo.
2. Terminar a media ronda deja acabar la ronda en curso.
3. Otra partida reinicia los saldos con los mismos jugadores.

## Información oculta

La carta oculta de la banca y el orden del zapato nunca salen del monitor: se quitan del estado antes de enviarlo a los celulares y antes de guardarlo para el proyector.

## Extras

- Animación de reparto. Respeta el movimiento reducido.
- Sonidos cortos generados en el navegador, con botón de silencio.
- Vibración en el celular cuando llega tu turno.
- La pantalla se mantiene encendida en el monitor, el proyector y los celulares mientras están en la sala, si el navegador lo permite.
- Si alguien recarga la página, vuelve a su asiento. Si el monitor recarga, la mesa se reanuda con la misma clave.

## Fuera de alcance

- Otras modalidades de blackjack: solo se juega el clásico.
- Apuestas laterales.
- Cuentas de usuario o salas persistentes en servidor.

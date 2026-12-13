import { BARAJA } from './cartas.js';

// Se baraja de nuevo cuando queda menos de esta parte del zapato
const CORTE = 0.25;

// Fisher-Yates sobre una copia
export function barajar(lista, azar = Math.random) {
  const copia = [...lista];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));

    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia;
}

export function nuevoZapato(mazos, azar = Math.random) {
  const cartas = Array.from({ length: mazos }, () => BARAJA).flat();

  return barajar(cartas, azar);
}

export function tocaBarajar(zapato, mazos) {
  return zapato.length < BARAJA.length * mazos * CORTE;
}

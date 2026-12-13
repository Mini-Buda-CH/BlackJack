// Resultado de una mano contra la banca. Neto: ganancia o pérdida sin la devolución.

import { total, esNatural } from './mano.js';
import { PAGOS_NATURAL } from './config.js';

export function liquidar(mano, banca, pago) {
  const apuesta = mano.apuesta;

  if (mano.estado === 'rendida') {
    return { resultado: 'rendida', neto: -apuesta / 2 };
  }

  if (mano.estado === 'pasada') {
    return { resultado: 'pierde', neto: -apuesta };
  }

  const bancaNatural = esNatural(banca);
  const natural = esNatural(mano);

  if (natural && bancaNatural) {
    return { resultado: 'empate', neto: 0 };
  }

  if (natural) {
    const [arriba, abajo] = PAGOS_NATURAL[pago];

    return { resultado: 'blackjack', neto: (apuesta * arriba) / abajo };
  }

  if (bancaNatural) {
    return { resultado: 'pierde', neto: -apuesta };
  }

  const mio = total(mano.cartas);
  const suyo = total(banca.cartas);

  if (suyo > 21 || mio > suyo) {
    return { resultado: 'gana', neto: apuesta };
  }

  if (mio === suyo) {
    return { resultado: 'empate', neto: 0 };
  }

  return { resultado: 'pierde', neto: -apuesta };
}

// Lo que vuelve a la bolsa del jugador al liquidar
export function devolucion(mano, liquidacion) {
  if (liquidacion.resultado === 'rendida') {
    return 0;
  }

  return Math.max(0, mano.apuesta + liquidacion.neto);
}

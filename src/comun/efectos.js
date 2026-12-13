// Sonidos y vibración según lo que cambió en la mesa

import { sonar, vibrar } from './sonido.js';

function cartasEnMesa(estado) {
  const banca = estado.banca.cartas.filter(Boolean).length;
  const jugadores = estado.jugadores.reduce((suma, jugador) => suma + jugador.manos.reduce((parcial, mano) => parcial + mano.cartas.length, 0), 0);

  return banca + jugadores;
}

function turnoDe(estado) {
  return estado.turno ? estado.jugadores[estado.turno.jugador]?.id : null;
}

export function efectos(anterior, actual, rol, id) {
  // El monitor comparte bocinas con el proyector: solo suena uno
  if (!anterior || !actual || rol === 'monitor') {
    return;
  }

  if (cartasEnMesa(actual) > cartasEnMesa(anterior)) {
    sonar('carta');
  }

  if (rol === 'jugador' && turnoDe(actual) === id && turnoDe(anterior) !== id) {
    sonar('turno');
    vibrar();
  }

  if (actual.fase !== 'pago' || anterior.fase === 'pago') {
    return;
  }

  if (rol === 'proyector') {
    sonar('ficha');
    return;
  }

  const neto = actual.jugadores.find((jugador) => jugador.id === id)?.netoRonda ?? 0;

  if (neto > 0) {
    sonar('gana');
  } else if (neto < 0) {
    sonar('pierde');
  }
}

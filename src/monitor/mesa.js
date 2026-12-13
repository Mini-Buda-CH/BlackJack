// Piezas de la mesa que comparten el panel del anfitrión y el proyector

import { esc, fichas, cartas, etiquetaTotal, colorJugador, RESULTADOS } from '../comun/html.js';
import { esNatural } from '../reglas/mano.js';

// Textos del estado de cada mano
const ESTADOS_MANO = {
  pasada: 'Se pasó',
  doblada: 'Doblada',
  rendida: 'Rendida',
  natural: 'Blackjack',
};

export function turnoDe(estado) {
  return estado.turno ? estado.jugadores[estado.turno.jugador] : null;
}

export function banca(estado) {
  const lista = estado.banca.cartas;

  if (lista.length === 0) {
    return '<div class="banca vacia"><p class="tenue">La banca espera las apuestas.</p></div>';
  }

  const revelada = !lista.includes(null);
  const natural = revelada && esNatural(estado.banca);
  const total = natural ? 'Blackjack' : etiquetaTotal(lista);
  const pasada = revelada && !natural && Number(total) > 21 ? '<span class="etiqueta-mano mala">Se pasó</span>' : '';

  return `
    <div class="banca">
      ${cartas(lista, 'banca')}
      <p class="total"><span class="total-numero">${total}</span>${pasada}</p>
    </div>
  `;
}

function etiquetaMano(estado, mano) {
  if (estado.fase === 'pago' && mano.resultado) {
    const signo = mano.neto > 0 ? '+' : '';
    const clase = mano.neto > 0 ? 'buena' : mano.neto < 0 ? 'mala' : '';

    return `<span class="etiqueta-mano ${clase}">${RESULTADOS[mano.resultado]} ${signo}${fichas(mano.neto)}</span>`;
  }

  const texto = ESTADOS_MANO[mano.estado];

  if (!texto) {
    return '';
  }

  return `<span class="etiqueta-mano ${mano.estado === 'pasada' ? 'mala' : ''}">${texto}</span>`;
}

export function manos(estado, jugador, actual) {
  return jugador.manos
    .map((mano, i) => {
      const enTurno = actual === i ? 'en-turno' : '';

      return `
        <div class="mano ${enTurno}">
          ${cartas(mano.cartas, `${jugador.id}-${i}`)}
          <p class="total"><span class="total-numero">${etiquetaTotal(mano.cartas, mano.estado === 'activa')}</span><span class="apuesta-mano">${fichas(mano.apuesta)}</span></p>
          ${etiquetaMano(estado, mano)}
        </div>
      `;
    })
    .join('');
}

function estadoAsiento(estado, jugador) {
  if (jugador.eliminado) {
    return 'Sin fichas';
  }

  if (!jugador.conectado) {
    return 'Sin señal';
  }

  if (estado.fase === 'apuestas') {
    return jugador.apuesta > 0 ? `Apuesta ${fichas(jugador.apuesta)}` : 'Apostando';
  }

  if (estado.fase === 'seguro' && jugador.manos.length > 0) {
    return jugador.seguro === null ? 'Decide el seguro' : jugador.seguro > 0 ? `Seguro ${fichas(jugador.seguro)}` : 'Sin seguro';
  }

  if (jugador.manos.length === 0) {
    return 'No apostó';
  }

  return '';
}

export function asiento(estado, jugador) {
  const turno = turnoDe(estado);
  const actual = turno?.id === jugador.id ? estado.turno.mano : -1;
  const clases = ['asiento'];

  if (actual >= 0) {
    clases.push('en-turno');
  }

  if (jugador.eliminado || !jugador.conectado) {
    clases.push('apagado');
  }

  const texto = estadoAsiento(estado, jugador);

  return `
    <li class="${clases.join(' ')}" ${colorJugador(jugador.color)}>
      <header class="asiento-cabeza">
        <span class="ficha-color"></span>
        <span class="nombre" title="${esc(jugador.nombre)}">${esc(jugador.nombre)}</span>
        <span class="saldo">${fichas(jugador.saldo)}</span>
      </header>
      <div class="asiento-manos">${manos(estado, jugador, actual)}</div>
      ${texto ? `<p class="asiento-estado">${texto}</p>` : ''}
    </li>
  `;
}

export function aviso(estado) {
  const turno = turnoDe(estado);

  if (estado.fase === 'turnos' && turno) {
    return `Turno de ${esc(turno.nombre)}`;
  }

  if (estado.fase === 'apuestas') {
    return 'Hagan sus apuestas';
  }

  if (estado.fase === 'seguro') {
    return 'La banca muestra As: seguro';
  }

  if (estado.fase === 'pago') {
    return esNatural(estado.banca) ? 'Blackjack de la banca' : 'Resultados';
  }

  return '';
}

export function rondaTexto(estado) {
  return estado.config.rondas > 0 ? `Ronda ${estado.ronda} de ${estado.config.rondas}` : `Ronda ${estado.ronda}`;
}

export function podio(lista) {
  const filas = lista.map((jugador, i) => `
    <li ${colorJugador(jugador.color)}>
      <span class="lugar">${i + 1}</span>
      <span class="ficha-color"></span>
      <span class="nombre" title="${esc(jugador.nombre)}">${esc(jugador.nombre)}</span>
      <span class="saldo">${fichas(jugador.saldo)}</span>
    </li>
  `);

  return `<ol class="ranking podio">${filas.join('')}</ol>`;
}

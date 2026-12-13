// Ayudas para armar HTML de las vistas

import { imagen, nombreCarta, REVERSO } from '../mazo/cartas.js';
import { contar } from '../reglas/mano.js';
import { TIEMPOS } from '../reglas/config.js';

// Colores de jugador: el valor real vive en tokens.css
export const COLORES = ['verde', 'cielo', 'naranja', 'rojo', 'rosa', 'lila', 'amarillo', 'blanco'];

// Textos de resultado de cada mano
export const RESULTADOS = {
  gana: 'Gana',
  blackjack: 'Blackjack',
  empate: 'Empate',
  pierde: 'Pierde',
  rendida: 'Rendida',
};

// Textos de cada fase
export const FASES = {
  apuestas: 'Hagan sus apuestas',
  seguro: 'La banca muestra As: ¿seguro?',
  turnos: 'Juegan los jugadores',
  pago: 'Resultados',
};

export function esc(valor) {
  return String(valor ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function fichas(cantidad) {
  return Number(cantidad ?? 0).toLocaleString('es-MX');
}

export function colorJugador(color) {
  const nombre = COLORES.includes(color) ? color : 'blanco';

  return `style="--color-ficha: var(--jugador-${nombre})"`;
}

export function logo(clase = '') {
  return `<img class="logo ${clase}" src="assets/logo/logo-blanco.png" alt="Mini Buda" />`;
}

// Iconos en trazo, sin emojis
const TRAZOS = {
  pausa: '<path d="M8 5v14M16 5v14"/>',
  seguir: '<path d="M7 5l12 7-12 7z"/>',
  salir: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  proyector: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  sonido: '<path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  silencio: '<path d="M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/>',
  fin: '<path d="M4 4h16v16H4z"/>',
};

export function icono(nombre) {
  return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRAZOS[nombre]}</svg>`;
}

// Cartas que esta ventana ya mostró: solo las nuevas se animan
const vistas = new Set();

let enCola = 0;

export function reiniciarReparto() {
  enCola = 0;
}

export function carta(id, clave) {
  const nueva = !vistas.has(clave);
  const estilo = nueva ? `style="animation-delay: ${enCola++ * 90}ms"` : '';
  const clase = nueva ? 'carta nueva' : 'carta';

  vistas.add(clave);

  if (!id) {
    return `<img class="${clase}" src="${REVERSO}" alt="Carta oculta" ${estilo} />`;
  }

  return `<img class="${clase}" src="${imagen(id)}" alt="${esc(nombreCarta(id))}" ${estilo} />`;
}

// Fila de cartas encimadas; la clave identifica cada carta en la mesa
export function cartas(lista, prefijo) {
  const imagenes = lista.map((id, i) => carta(id, `${prefijo}-${i}-${id ?? 'oculta'}`));

  return `<div class="cartas" style="--n: ${lista.length}">${imagenes.join('')}</div>`;
}

// Total con la lectura suave, como 7/17, solo mientras la mano sigue en juego
export function etiquetaTotal(lista, enJuego = false) {
  const visibles = lista.filter(Boolean);

  if (visibles.length === 0) {
    return '';
  }

  const { total, suave } = contar(visibles);

  return enJuego && suave && total < 21 ? `${total - 10}/${total}` : String(total);
}

export function duracionFase(fase) {
  return (fase === 'turnos' ? TIEMPOS.turno : TIEMPOS[fase] ?? 0) * 1000;
}

// Barra que se consume hasta el siguiente cambio de fase
export function barraTiempo(estado, ahora) {
  if (!estado.siguienteEn) {
    return '';
  }

  const total = duracionFase(estado.fase);
  const pasado = Math.max(0, total - (estado.siguienteEn - ahora));

  return `<div class="tiempo" aria-hidden="true"><span style="animation-duration: ${total}ms; animation-delay: -${pasado}ms"></span></div>`;
}

// Solo repinta si el HTML cambió, para no cortar animaciones
const ultimo = new WeakMap();

export function pintar(elemento, html) {
  if (!elemento || ultimo.get(elemento) === html) {
    return;
  }

  ultimo.set(elemento, html);
  elemento.innerHTML = html;
}

export function esqueleto(raiz, nombre, html) {
  if (raiz.dataset.vista === nombre) {
    return;
  }

  raiz.dataset.vista = nombre;
  raiz.innerHTML = html;
}

export function region(raiz, clave) {
  return raiz.querySelector(`[data-region="${clave}"]`);
}

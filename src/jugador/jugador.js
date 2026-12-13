// Celular del jugador: apuesta, juega sus manos y ve su resultado

import { FICHAS, MULTIPLO } from '../reglas/config.js';
import { opciones, ranking } from '../reglas/ronda.js';
import { esc, fichas, cartas, etiquetaTotal, colorJugador, logo, icono, barraTiempo, pintar, esqueleto, region, COLORES } from '../comun/html.js';
import { manos, turnoDe } from '../monitor/mesa.js';
import { botonSonido } from '../monitor/monitor.js';

// Botones de juego y su texto
const ACCIONES = [
  ['pedir', 'Pedir', 'primario'],
  ['plantarse', 'Plantarse', 'secundario'],
  ['doblar', 'Doblar', 'fantasma'],
  ['dividir', 'Dividir', 'fantasma'],
  ['rendirse', 'Rendirse', 'fantasma'],
];

function buscar(estado, id) {
  return estado.jugadores.find((jugador) => jugador.id === id);
}

function colores(estado, yo) {
  const ocupados = estado.jugadores.filter((otro) => otro.id !== yo.id).map((otro) => otro.color);
  const mio = buscar(estado, yo.id)?.color;

  const botones = COLORES.map((color) => {
    const tomado = ocupados.includes(color) && ocupados.length < COLORES.length;

    return `<button type="button" class="muestra" data-accion="color" data-valor="${color}" aria-pressed="${mio === color}" aria-label="Color ${color}" ${tomado ? 'disabled' : ''} ${colorJugador(color)}></button>`;
  });

  return `<div class="muestras">${botones.join('')}</div>`;
}

function enLobby(estado, yo) {
  const nombres = estado.jugadores.map((jugador) => `<li ${colorJugador(jugador.color)}><span class="ficha-color"></span><span class="nombre">${esc(jugador.nombre)}</span></li>`);

  return `
    <section class="tarjeta">
      <h1 class="titulo-carta">Ya estás en la mesa</h1>
      <p class="tenue">La partida empieza cuando el anfitrión la inicie.</p>
      <p class="etiqueta">Tu color</p>
      ${colores(estado, yo)}
    </section>
    <section class="tarjeta">
      <h2 class="subtitulo">En la mesa (${estado.jugadores.length})</h2>
      <ul class="jugadores">${nombres.join('')}</ul>
    </section>
  `;
}

function enApuestas(estado, jugador, ctx) {
  if (jugador.eliminado) {
    return '<section class="tarjeta aviso-final mala"><h1 class="titulo-carta">Sin fichas</h1><p>Mira la mesa hasta que termine la partida.</p></section>';
  }

  const borrador = ctx.apuesta;
  const valida = borrador >= MULTIPLO && borrador <= jugador.saldo;

  const botones = FICHAS.map((valor) => {
    const cabe = borrador + valor <= jugador.saldo;

    return `<button class="ficha-boton" data-accion="ficha" data-valor="${valor}" ${cabe ? '' : 'disabled'} aria-label="Sumar ${valor}">${valor}</button>`;
  });

  const repetir = jugador.ultima > 0 && jugador.ultima <= jugador.saldo ? `<button class="fantasma" data-accion="repetir" data-valor="${jugador.ultima}">Repetir ${fichas(jugador.ultima)}</button>` : '';
  const lista = jugador.apuesta > 0 ? `<p class="aviso-lista">Apuesta lista: ${fichas(jugador.apuesta)}. Esperando a los demás.</p>` : '';
  const texto = jugador.apuesta > 0 ? `Cambiar a ${fichas(borrador)}` : `Apostar ${fichas(borrador)}`;

  return `
    <section class="tarjeta apuesta">
      <h1 class="titulo-carta">Tu apuesta</h1>
      <p class="apuesta-monto">${fichas(borrador)}</p>
      <div class="fichas">${botones.join('')}</div>
      <div class="fila">
        <button class="fantasma" data-accion="limpiar" ${borrador === 0 ? 'disabled' : ''}>Borrar</button>
        ${repetir}
      </div>
      ${lista}
    </section>
    <button class="primario grande" data-accion="apostar" ${valida ? '' : 'disabled'}>${texto}</button>
  `;
}

function bancaChica(estado) {
  const lista = estado.banca.cartas;

  if (lista.length === 0) {
    return '';
  }

  return `
    <section class="banca-chica">
      <p class="etiqueta">Banca <strong>${etiquetaTotal(lista)}</strong></p>
      ${cartas(lista, 'banca')}
    </section>
  `;
}

function botonesSeguro(estado, jugador) {
  if (jugador.seguro !== null) {
    const texto = jugador.seguro > 0 ? `Tomaste seguro de ${fichas(jugador.seguro)}.` : 'Sin seguro.';

    return `<p class="tenue">${texto} Esperando a los demás.</p>`;
  }

  const monto = jugador.manos[0].apuesta / 2;
  const alcanza = jugador.saldo >= monto;

  return `
    <p class="cuerpo">La banca muestra As. El seguro cuesta ${fichas(monto)} y paga 2 a 1 si la banca tiene blackjack.</p>
    <div class="fila">
      <button class="secundario grande" data-accion="seguro" data-valor="no">No</button>
      <button class="primario grande" data-accion="seguro" data-valor="si" ${alcanza ? '' : 'disabled'}>Seguro ${fichas(monto)}</button>
    </div>
  `;
}

function botonesJuego(estado, jugador) {
  const turno = turnoDe(estado);

  if (estado.fase !== 'turnos') {
    return '';
  }

  if (turno?.id !== jugador.id) {
    return `<p class="espera" role="status">Turno de ${esc(turno?.nombre ?? '')}</p>`;
  }

  const permitido = opciones(estado, jugador.id);

  const botones = ACCIONES.map(([accion, texto, clase]) => {
    const visible = accion === 'pedir' || accion === 'plantarse' || permitido[accion];

    return visible ? `<button class="${clase} grande" data-accion="${accion}">${texto}</button>` : '';
  });

  const varias = jugador.manos.length > 1 ? ` mano ${estado.turno.mano + 1}` : '';

  return `
    <p class="tu-turno" role="status">Tu turno${varias}</p>
    <div class="botones-juego">${botones.join('')}</div>
  `;
}

function resultado(jugador) {
  const neto = jugador.netoRonda;
  const signo = neto > 0 ? '+' : '';
  const clase = neto > 0 ? 'buena' : neto < 0 ? 'mala' : '';
  const texto = neto > 0 ? 'Ganaste' : neto < 0 ? 'Perdiste' : 'Quedaste igual';

  return `<section class="tarjeta aviso-final ${clase}"><h1 class="titulo-carta">${texto}</h1><p class="apuesta-monto">${signo}${fichas(neto)}</p></section>`;
}

function enMesa(estado, jugador, ctx) {
  if (jugador.manos.length === 0) {
    return `
      ${bancaChica(estado)}
      <section class="tarjeta"><p class="cuerpo">No apostaste esta ronda. Entras en la siguiente.</p></section>
    `;
  }

  const turno = turnoDe(estado);
  const actual = turno?.id === jugador.id ? estado.turno.mano : -1;
  const seguro = estado.fase === 'seguro' ? botonesSeguro(estado, jugador) : '';
  const final = estado.fase === 'pago' ? resultado(jugador) : '';

  return `
    ${bancaChica(estado)}
    <section class="mis-manos" style="--manos: ${jugador.manos.length}">${manos(estado, jugador, actual)}</section>
    ${final}
    ${seguro}
    ${botonesJuego(estado, jugador)}
    ${barraTiempo(estado, ctx.ahora)}
  `;
}

function enFin(estado, jugador) {
  const lista = ranking(estado);
  const lugar = lista.findIndex((otro) => otro.id === jugador.id) + 1;

  return `
    <section class="tarjeta aviso-final ${lugar === 1 ? 'buena' : ''}">
      <h1 class="titulo-carta">${lugar === 1 ? 'Ganaste la partida' : `Lugar ${lugar} de ${lista.length}`}</h1>
      <p class="apuesta-monto">${fichas(jugador.saldo)}</p>
      <p>${lugar === 1 ? 'Nadie terminó con más fichas.' : `Ganó ${esc(lista[0].nombre)} con ${fichas(lista[0].saldo)}.`}</p>
    </section>
  `;
}

function cuerpo(estado, jugador, ctx) {
  if (estado.fase === 'lobby') {
    return enLobby(estado, ctx.yo);
  }

  if (estado.fase === 'fin') {
    return enFin(estado, jugador);
  }

  if (estado.fase === 'apuestas') {
    return enApuestas(estado, jugador, ctx);
  }

  return enMesa(estado, jugador, ctx);
}

export function montarJugador(raiz, ctx) {
  const { estado, yo } = ctx;
  const jugador = buscar(estado, yo.id);

  esqueleto(raiz, 'jugador', `
    <main class="jugador" ${colorJugador(jugador?.color)}>
      <header class="barra">
        ${logo()}
        <p class="clave-mini" data-region="quien"></p>
        <p class="saldo-mio" data-region="saldo"></p>
        <div class="mandos" data-region="mandos"></div>
      </header>
      <div class="jugador-cuerpo" data-region="cuerpo"></div>
    </main>
  `);

  raiz.querySelector('.jugador').setAttribute('style', `--color-ficha: var(--jugador-${jugador?.color ?? 'blanco'})`);

  pintar(region(raiz, 'quien'), `<strong>${esc(jugador?.nombre ?? yo.nombre)}</strong>Sala ${esc(estado.codigo)}`);
  pintar(region(raiz, 'saldo'), jugador ? `<span class="tenue">Fichas</span>${fichas(jugador.saldo)}` : '');
  pintar(region(raiz, 'mandos'), `${botonSonido()}<button class="fantasma icono-solo" data-accion="salir" aria-label="Salir" title="Salir">${icono('salir')}</button>`);

  if (!jugador) {
    pintar(region(raiz, 'cuerpo'), '<section class="tarjeta"><p class="cuerpo">Entrando a la mesa.</p></section>');
    return;
  }

  pintar(region(raiz, 'cuerpo'), cuerpo(estado, jugador, ctx));
}

// Lobby del monitor y del proyector; durante la partida cada ventana usa su vista

import { MAX_JUGADORES, MIN_JUGADORES, OPCIONES } from '../reglas/config.js';
import { esc, colorJugador, logo, icono, pintar, esqueleto, region } from '../comun/html.js';
import { silenciado } from '../comun/sonido.js';
import { montarAnfitrion } from './anfitrion.js';
import { montarProyector } from './proyector.js';

// Textos de cada ajuste de la mesa
const AJUSTES = [
  ['s17', 'Banca con 17 suave', { true: 'Se planta', false: 'Pide' }],
  ['pago', 'Pago del blackjack', { '3:2': '3 a 2', '6:5': '6 a 5' }],
  ['mazos', 'Mazos', { 1: '1', 2: '2', 6: '6', 8: '8' }],
  ['rondas', 'Rondas', { 5: '5', 10: '10', 20: '20', 0: 'Libre' }],
];

export function botonSonido() {
  const [nombre, texto] = silenciado() ? ['silencio', 'Activar sonido'] : ['sonido', 'Silenciar'];

  return `<button class="fantasma icono-solo" data-accion="sonido" aria-label="${texto}" title="${texto}">${icono(nombre)}</button>`;
}

function ajustes(config) {
  const grupos = AJUSTES.map(([clave, titulo, textos]) => {
    const botones = OPCIONES[clave].map((valor) => {
      const activo = config[clave] === valor;

      return `<button class="opcion" data-accion="configurar" data-clave="${clave}" data-valor='${JSON.stringify(valor)}' aria-pressed="${activo}">${textos[valor]}</button>`;
    });

    return `
      <div class="ajuste">
        <p class="etiqueta">${titulo}</p>
        <div class="grupo" role="group" aria-label="${titulo}">${botones.join('')}</div>
      </div>
    `;
  });

  return `<div class="ajustes">${grupos.join('')}</div>`;
}

export function listaJugadores(estado) {
  if (estado.jugadores.length === 0) {
    return '<p class="tenue">Esperando jugadores.</p>';
  }

  const filas = estado.jugadores.map((jugador) => {
    const clase = jugador.conectado ? '' : 'desconectado';

    return `<li class="${clase}" ${colorJugador(jugador.color)}><span class="ficha-color"></span><span class="nombre" title="${esc(jugador.nombre)}">${esc(jugador.nombre)}</span></li>`;
  });

  return `<ul class="jugadores">${filas.join('')}</ul>`;
}

function lobby(raiz, ctx) {
  const { estado } = ctx;
  const faltan = MIN_JUGADORES - estado.jugadores.length;
  const texto = faltan > 0 ? 'Esperando jugadores' : 'Iniciar partida';

  esqueleto(raiz, 'monitor-lobby', `
    <main class="monitor lobby">
      <header class="barra">
        ${logo()}
        <div class="mandos" data-region="mandos"></div>
      </header>
      <section class="lobby-sala">
        <h1 class="titulo">Blackjack</h1>
        <p class="cuerpo">Escanea el código o entra con la clave de sala.</p>
        <div class="lobby-codigo">
          <div class="qr" data-region="qr"></div>
          <p class="clave" data-region="clave"></p>
        </div>
      </section>
      <section class="lobby-panel">
        <h2 class="subtitulo" data-region="titulo-jugadores"></h2>
        <div data-region="jugadores"></div>
        <div data-region="ajustes"></div>
        <div class="acciones" data-region="iniciar"></div>
      </section>
    </main>
  `);

  pintar(region(raiz, 'mandos'), `${botonSonido()}<button class="fantasma" data-accion="salir">${icono('salir')}Salir</button>`);
  pintar(region(raiz, 'qr'), ctx.qr);
  pintar(region(raiz, 'clave'), `<span>${esc(estado.codigo)}</span><small>${esc(ctx.urlUnirse)}</small>`);
  pintar(region(raiz, 'titulo-jugadores'), `Jugadores (${estado.jugadores.length}/${MAX_JUGADORES})`);
  pintar(region(raiz, 'jugadores'), listaJugadores(estado));
  pintar(region(raiz, 'ajustes'), ajustes(estado.config));
  pintar(region(raiz, 'iniciar'), `<button class="fantasma grande" data-accion="abrirProyector" title="Abrir el proyector en otra ventana">${icono('proyector')}Proyector</button><button class="primario grande" data-accion="iniciar" ${faltan > 0 ? 'disabled' : ''}>${texto}</button>`);
}

// Proyector mientras se unen los jugadores
function proyectar(raiz, ctx) {
  const { estado } = ctx;

  esqueleto(raiz, 'monitor-proyectar', `
    <main class="proyectar">
      <header class="marca">
        ${logo()}
        <p class="marca-nombre">Blackjack</p>
      </header>
      <div class="qr" data-region="qr"></div>
      <section class="proyectar-texto">
        <h1 class="titulo">Siéntate a la mesa</h1>
        <p class="cuerpo">Escanea el código o escribe la clave en tu celular.</p>
        <p class="proyectar-url">${esc(ctx.urlUnirse)}</p>
        <p class="proyectar-clave">${esc(estado.codigo)}</p>
        <div data-region="jugadores"></div>
      </section>
    </main>
  `);

  pintar(region(raiz, 'qr'), ctx.qr);
  pintar(region(raiz, 'jugadores'), estado.jugadores.length > 0 ? listaJugadores(estado) : '');
}

export function montarMonitor(raiz, ctx) {
  if (ctx.estado.fase === 'lobby') {
    (ctx.proyectando ? proyectar : lobby)(raiz, ctx);
    return;
  }

  (ctx.proyectando ? montarProyector : montarAnfitrion)(raiz, ctx);
}

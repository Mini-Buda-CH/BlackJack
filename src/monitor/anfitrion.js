// Panel del anfitrión: controla la partida y ve cada asiento

import { esc, logo, icono, barraTiempo, pintar, esqueleto, region } from '../comun/html.js';
import { ranking } from '../reglas/ronda.js';
import { banca, asiento, aviso, rondaTexto, podio } from './mesa.js';
import { botonSonido } from './monitor.js';

function mandos(estado) {
  const [nombre, texto] = estado.pausado ? ['seguir', 'Reanudar'] : ['pausa', 'Pausar'];
  const fin = estado.fase === 'fin';
  const pausa = fin ? '' : `<button class="secundario" data-accion="pausa">${icono(nombre)}${texto}</button>`;
  const terminar = fin ? '' : `<button class="fantasma" data-accion="terminar">${icono('fin')}Terminar</button>`;

  return `
    ${botonSonido()}
    <button class="fantasma" data-accion="abrirProyector" title="Abrir el proyector en otra ventana">${icono('proyector')}Proyector</button>
    ${terminar}
    ${pausa}
  `;
}

function partida(raiz, ctx) {
  const { estado } = ctx;
  const pausa = estado.pausado ? `<p class="en-pausa">${icono('pausa')}En pausa</p>` : '';

  esqueleto(raiz, 'anfitrion-partida', `
    <main class="monitor anfitrion">
      <header class="barra">
        ${logo()}
        <p class="clave-mini" data-region="clave"></p>
        <div class="mandos" data-region="mandos"></div>
      </header>
      <section class="tarjeta anfitrion-banca">
        <div class="anfitrion-fase">
          <h1 class="titulo-carta" data-region="aviso"></h1>
          <p class="tenue" data-region="ronda"></p>
        </div>
        <div data-region="banca"></div>
        <div data-region="tiempo"></div>
      </section>
      <ul class="asientos" data-region="asientos"></ul>
    </main>
  `);

  pintar(region(raiz, 'clave'), `Sala <strong>${esc(estado.codigo)}</strong>`);
  pintar(region(raiz, 'mandos'), mandos(estado));
  pintar(region(raiz, 'aviso'), aviso(estado));
  pintar(region(raiz, 'ronda'), `${rondaTexto(estado)} · Quedan ${estado.zapato} cartas en el zapato`);
  pintar(region(raiz, 'banca'), `${banca(estado)}${pausa}`);
  pintar(region(raiz, 'tiempo'), barraTiempo(estado, ctx.ahora));
  pintar(region(raiz, 'asientos'), estado.jugadores.map((jugador) => asiento(estado, jugador)).join(''));
}

function cierre(raiz, ctx) {
  const { estado } = ctx;

  esqueleto(raiz, 'anfitrion-cierre', `
    <main class="monitor anfitrion">
      <header class="barra">
        ${logo()}
        <p class="clave-mini" data-region="clave"></p>
        <div class="mandos" data-region="mandos"></div>
      </header>
      <section class="tarjeta resultado">
        <h1 class="titulo">Fin de la partida</h1>
        <p class="cuerpo" data-region="ronda"></p>
        <div data-region="podio"></div>
        <div class="acciones fila">
          <button class="fantasma grande" data-accion="salir">${icono('salir')}Cerrar mesa</button>
          <button class="primario grande" data-accion="otraPartida">Otra partida</button>
        </div>
      </section>
    </main>
  `);

  pintar(region(raiz, 'clave'), `Sala <strong>${esc(estado.codigo)}</strong>`);
  pintar(region(raiz, 'mandos'), mandos(estado));
  pintar(region(raiz, 'ronda'), `Se jugaron ${estado.ronda} rondas.`);
  pintar(region(raiz, 'podio'), podio(ranking(estado)));
}

export function montarAnfitrion(raiz, ctx) {
  (ctx.estado.fase === 'fin' ? cierre : partida)(raiz, ctx);
}

// Pantalla grande para el público: la mesa completa, sin botones

import { esc, logo, icono, barraTiempo, pintar, esqueleto, region } from '../comun/html.js';
import { ranking } from '../reglas/ronda.js';
import { banca, asiento, aviso, rondaTexto, podio } from './mesa.js';

function reglas(config) {
  const banca17 = config.s17 ? 'La banca se planta con 17 suave' : 'La banca pide con 17 suave';

  return `Blackjack paga ${config.pago.replace(':', ' a ')} · ${banca17} · Seguro paga 2 a 1`;
}

function mesa(raiz, ctx) {
  const { estado } = ctx;
  const pausa = estado.pausado ? `<p class="en-pausa">${icono('pausa')}En pausa</p>` : '';

  esqueleto(raiz, 'proyector-mesa', `
    <main class="proyector-mesa">
      <header class="marca">
        ${logo()}
        <p class="marca-nombre">Blackjack</p>
        <p class="marca-sala" data-region="sala"></p>
      </header>
      <section class="pano">
        <div class="pano-banca">
          <p class="pano-titulo">Banca</p>
          <div data-region="banca"></div>
        </div>
        <div class="pano-aviso">
          <h1 class="titulo-carta" data-region="aviso"></h1>
          <div data-region="tiempo"></div>
          <p class="pano-reglas" data-region="reglas"></p>
        </div>
        <ul class="asientos" data-region="asientos"></ul>
      </section>
    </main>
  `);

  const cuantos = estado.jugadores.length;

  raiz.querySelector('.pano').dataset.asientos = cuantos > 6 ? 'muchos' : cuantos > 3 ? 'medio' : 'pocos';

  pintar(region(raiz, 'sala'), `${rondaTexto(estado)} · Sala ${esc(estado.codigo)}`);
  pintar(region(raiz, 'banca'), banca(estado));
  pintar(region(raiz, 'aviso'), `${aviso(estado)}${pausa}`);
  pintar(region(raiz, 'tiempo'), barraTiempo(estado, ctx.ahora));
  pintar(region(raiz, 'reglas'), reglas(estado.config));
  pintar(region(raiz, 'asientos'), estado.jugadores.map((jugador) => asiento(estado, jugador)).join(''));
}

function fin(raiz, ctx) {
  const { estado } = ctx;
  const lista = ranking(estado);

  esqueleto(raiz, 'proyector-fin', `
    <main class="proyector-mesa">
      <header class="marca">
        ${logo()}
        <p class="marca-nombre">Blackjack</p>
        <p class="marca-sala" data-region="sala"></p>
      </header>
      <section class="tarjeta resultado">
        <h1 class="titulo" data-region="ganador"></h1>
        <div data-region="podio"></div>
      </section>
    </main>
  `);

  pintar(region(raiz, 'sala'), `Sala ${esc(estado.codigo)}`);
  pintar(region(raiz, 'ganador'), lista.length > 0 ? `Gana ${esc(lista[0].nombre)}` : 'Fin de la partida');
  pintar(region(raiz, 'podio'), podio(lista));
}

export function montarProyector(raiz, ctx) {
  (ctx.estado.fase === 'fin' ? fin : mesa)(raiz, ctx);
}

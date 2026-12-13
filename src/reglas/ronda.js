// Reglas de la partida. Funciones puras: el monitor es el único que las aplica.

import { nuevoZapato, tocaBarajar } from '../mazo/zapato.js';
import { valor, rango } from '../mazo/cartas.js';
import { total, esNatural, esPareja, bancaPide } from './mano.js';
import { liquidar, devolucion } from './pagos.js';
import { CONFIG, OPCIONES, SALDO_INICIAL, MULTIPLO, MIN_JUGADORES, MAX_JUGADORES, MAX_MANOS, TIEMPOS } from './config.js';

const COLORES = ['verde', 'cielo', 'naranja', 'rojo', 'rosa', 'lila', 'amarillo', 'blanco'];

const ACCIONES_MANO = ['pedir', 'plantarse', 'doblar', 'dividir', 'rendirse'];

// Textos de error que ve el jugador
export const ERRORES = {
  llena: `La mesa está llena: máximo ${MAX_JUGADORES} jugadores`,
  empezada: 'La partida ya empezó. Espera la siguiente',
  pocos: `Se necesita al menos ${MIN_JUGADORES} jugador`,
  fase: 'Eso no se puede hacer ahora',
  turno: 'No es tu turno',
  monto: `La apuesta va en múltiplos de ${MULTIPLO} y no puede pasar tu saldo`,
  saldo: 'No te alcanza el saldo',
  doblar: 'Solo se dobla con dos cartas',
  dividir: 'Solo se divide una pareja del mismo rango',
  manos: `Máximo ${MAX_MANOS} manos`,
  ases: 'Los ases se dividen una sola vez',
  rendirse: 'Solo te rindes con tus dos primeras cartas',
  eliminado: 'Te quedaste sin fichas',
  config: 'Opción no válida',
  desconocido: 'Acción desconocida',
};

export function crearPartida(codigo) {
  return {
    codigo,
    fase: 'lobby',
    config: { ...CONFIG },
    jugadores: [],
    banca: { cartas: [], origen: 'inicial' },
    zapato: [],
    ronda: 0,
    turno: null,
    siguienteEn: null,
    pausado: false,
    restante: null,
  };
}

export function buscarJugador(estado, id) {
  return estado.jugadores.find((jugador) => jugador.id === id);
}

function limpiarTexto(texto, maximo) {
  return String(texto ?? '').trim().slice(0, maximo);
}

function colorLibre(estado, pedido, id) {
  const ocupados = estado.jugadores
    .filter((jugador) => jugador.id !== id)
    .map((jugador) => jugador.color);

  if (COLORES.includes(pedido) && !ocupados.includes(pedido)) {
    return pedido;
  }

  return COLORES.find((color) => !ocupados.includes(color)) ?? (COLORES.includes(pedido) ? pedido : 'blanco');
}

function nuevoJugador(id, nombre, color) {
  return {
    id,
    nombre,
    color,
    conectado: true,
    saldo: SALDO_INICIAL,
    eliminado: false,
    apuesta: 0,
    ultima: 0,
    manos: [],
    seguro: null,
    netoRonda: 0,
  };
}

// Tiempo

function programar(estado, ahora, segundos) {
  if (estado.pausado) {
    estado.siguienteEn = null;
    estado.restante = segundos * 1000;
    return;
  }

  estado.siguienteEn = ahora + segundos * 1000;
}

function pausar(estado, pausado, ahora) {
  if (pausado === estado.pausado || estado.fase === 'lobby' || estado.fase === 'fin') {
    return;
  }

  estado.pausado = pausado;

  if (pausado) {
    estado.restante = estado.siguienteEn ? Math.max(0, estado.siguienteEn - ahora) : null;
    estado.siguienteEn = null;
    return;
  }

  estado.siguienteEn = estado.restante === null ? null : ahora + estado.restante;
  estado.restante = null;
}

// Cartas

function robar(estado) {
  return estado.zapato.shift();
}

function activos(estado) {
  return estado.jugadores.filter((jugador) => !jugador.eliminado);
}

function enMesa(estado) {
  return estado.jugadores.filter((jugador) => jugador.manos.length > 0);
}

// Apuestas

function abrirApuestas(estado, ahora) {
  estado.fase = 'apuestas';
  estado.turno = null;
  estado.banca = { cartas: [], origen: 'inicial' };

  for (const jugador of estado.jugadores) {
    jugador.apuesta = 0;
    jugador.manos = [];
    jugador.seguro = null;
    jugador.netoRonda = 0;
  }

  programar(estado, ahora, TIEMPOS.apuestas);
}

function todosApostaron(estado) {
  const pendientes = activos(estado).filter((jugador) => jugador.conectado);

  return pendientes.length > 0 && pendientes.every((jugador) => jugador.apuesta > 0);
}

function repartir(estado, ahora, azar) {
  const jugadores = activos(estado).filter((jugador) => jugador.apuesta > 0);

  // Nadie apostó: se abre otra vez sin contar ronda
  if (jugadores.length === 0) {
    abrirApuestas(estado, ahora);
    return;
  }

  if (tocaBarajar(estado.zapato, estado.config.mazos)) {
    estado.zapato = nuevoZapato(estado.config.mazos, azar);
  }

  estado.ronda++;

  for (const jugador of jugadores) {
    jugador.saldo -= jugador.apuesta;
    jugador.ultima = jugador.apuesta;
    jugador.manos = [{ cartas: [], apuesta: jugador.apuesta, origen: 'inicial', estado: 'activa', asDividido: false }];
  }

  for (let vuelta = 0; vuelta < 2; vuelta++) {
    for (const jugador of jugadores) {
      jugador.manos[0].cartas.push(robar(estado));
    }

    estado.banca.cartas.push(robar(estado));
  }

  if (rango(estado.banca.cartas[0]) === 'As') {
    estado.fase = 'seguro';
    programar(estado, ahora, TIEMPOS.seguro);
    return;
  }

  revisarBanca(estado, ahora);
}

// Seguro y revisión de natural

function resolverSeguro(estado) {
  const natural = esNatural(estado.banca);

  for (const jugador of enMesa(estado)) {
    const monto = jugador.seguro ?? 0;

    jugador.seguro = monto;

    if (monto === 0) {
      continue;
    }

    if (natural) {
      jugador.saldo += monto * 3;
      jugador.netoRonda += monto * 2;
    } else {
      jugador.netoRonda -= monto;
    }
  }
}

function revisarBanca(estado, ahora) {
  if (estado.fase === 'seguro') {
    resolverSeguro(estado);
  }

  const arriba = valor(estado.banca.cartas[0]);
  const revisa = arriba === 1 || arriba === 10;

  if (revisa && esNatural(estado.banca)) {
    pagar(estado, ahora);
    return;
  }

  for (const jugador of enMesa(estado)) {
    const mano = jugador.manos[0];

    if (esNatural(mano)) {
      mano.estado = 'natural';
    }
  }

  estado.fase = 'turnos';
  estado.turno = { jugador: 0, mano: 0 };
  avanzar(estado, ahora);
}

// Turnos

function manoEnTurno(estado) {
  if (!estado.turno) {
    return null;
  }

  return estado.jugadores[estado.turno.jugador]?.manos[estado.turno.mano] ?? null;
}

function jugadorEnTurno(estado) {
  return estado.turno ? estado.jugadores[estado.turno.jugador] : null;
}

// Busca la siguiente mano activa desde el turno actual; si no hay, juega la banca
function avanzar(estado, ahora) {
  let { jugador: j, mano: m } = estado.turno;

  while (j < estado.jugadores.length) {
    const jugador = estado.jugadores[j];
    const mano = jugador.manos[m];

    if (!mano) {
      j++;
      m = 0;
      continue;
    }

    if (mano.estado === 'activa' && total(mano.cartas) === 21) {
      mano.estado = 'plantada';
    }

    // Sin conexión se planta solo para no detener la mesa
    if (mano.estado === 'activa' && !jugador.conectado) {
      mano.estado = 'plantada';
    }

    if (mano.estado === 'activa') {
      estado.turno = { jugador: j, mano: m };
      programar(estado, ahora, TIEMPOS.turno);
      return;
    }

    m++;
  }

  jugarBanca(estado, ahora);
}

function jugarBanca(estado, ahora) {
  const esperan = enMesa(estado).some((jugador) =>
    jugador.manos.some((mano) => mano.estado === 'plantada' || mano.estado === 'doblada'),
  );

  if (esperan) {
    while (bancaPide(estado.banca.cartas, estado.config.s17)) {
      estado.banca.cartas.push(robar(estado));
    }
  }

  pagar(estado, ahora);
}

function pagar(estado, ahora) {
  estado.fase = 'pago';
  estado.turno = null;

  for (const jugador of enMesa(estado)) {
    for (const mano of jugador.manos) {
      const liquidacion = liquidar(mano, estado.banca, estado.config.pago);

      mano.resultado = liquidacion.resultado;
      mano.neto = liquidacion.neto;
      jugador.saldo += devolucion(mano, liquidacion);
      jugador.netoRonda += liquidacion.neto;
    }
  }

  programar(estado, ahora, TIEMPOS.pago);
}

function cerrarRonda(estado, ahora) {
  for (const jugador of estado.jugadores) {
    if (jugador.saldo < MULTIPLO) {
      jugador.eliminado = true;
    }
  }

  const limite = estado.config.rondas > 0 && estado.ronda >= estado.config.rondas;

  if (limite || activos(estado).length === 0) {
    terminar(estado);
    return;
  }

  abrirApuestas(estado, ahora);
}

function terminar(estado) {
  estado.fase = 'fin';
  estado.turno = null;
  estado.siguienteEn = null;
  estado.pausado = false;
  estado.restante = null;
}

// Con fichas en la mesa se termina al cerrar la ronda en curso
function terminarAlCerrar(estado) {
  if (estado.fase === 'lobby' || estado.fase === 'apuestas') {
    terminar(estado);
    return;
  }

  estado.config.rondas = estado.ronda;
}

// Ranking por saldo; el empate respeta el orden de llegada
export function ranking(estado) {
  return [...estado.jugadores].sort((a, b) => b.saldo - a.saldo);
}

// Lo que el jugador en turno puede hacer
export function opciones(estado, id) {
  const jugador = jugadorEnTurno(estado);
  const mano = manoEnTurno(estado);
  const nada = { pedir: false, plantarse: false, doblar: false, dividir: false, rendirse: false };

  if (estado.fase !== 'turnos' || !jugador || jugador.id !== id || !mano) {
    return nada;
  }

  const dos = mano.cartas.length === 2;
  const alcanza = jugador.saldo >= mano.apuesta;
  const asesYa = mano.origen === 'split' && rango(mano.cartas[0]) === 'As';

  return {
    pedir: true,
    plantarse: true,
    doblar: dos && alcanza,
    dividir: esPareja(mano.cartas) && alcanza && jugador.manos.length < MAX_MANOS && !asesYa,
    rendirse: dos && jugador.manos.length === 1 && mano.origen === 'inicial',
  };
}

// Acciones del jugador en turno

function pedir(estado, mano) {
  mano.cartas.push(robar(estado));

  const suma = total(mano.cartas);

  if (suma > 21) {
    mano.estado = 'pasada';
  } else if (suma === 21) {
    mano.estado = 'plantada';
  }
}

function doblar(estado, jugador, mano) {
  jugador.saldo -= mano.apuesta;
  mano.apuesta *= 2;
  mano.cartas.push(robar(estado));
  mano.estado = total(mano.cartas) > 21 ? 'pasada' : 'doblada';
}

function dividir(estado, jugador, mano) {
  const ases = rango(mano.cartas[0]) === 'As';
  const indice = jugador.manos.indexOf(mano);

  const nuevas = mano.cartas.map((carta) => ({
    cartas: [carta, robar(estado)],
    apuesta: mano.apuesta,
    origen: 'split',
    estado: ases ? 'plantada' : 'activa',
    asDividido: ases,
  }));

  jugador.saldo -= mano.apuesta;
  jugador.manos.splice(indice, 1, ...nuevas);
}

function rendirse(jugador, mano) {
  mano.estado = 'rendida';
  jugador.saldo += mano.apuesta / 2;
}

function errorDividir(jugador, mano) {
  if (!esPareja(mano.cartas)) {
    return ERRORES.dividir;
  }

  if (jugador.manos.length >= MAX_MANOS) {
    return ERRORES.manos;
  }

  return jugador.saldo < mano.apuesta ? ERRORES.saldo : ERRORES.ases;
}

function jugar(estado, accion, ahora) {
  const jugador = jugadorEnTurno(estado);
  const mano = manoEnTurno(estado);

  if (estado.fase !== 'turnos' || !mano) {
    return ERRORES.fase;
  }

  if (jugador.id !== accion.id) {
    return ERRORES.turno;
  }

  const permitido = opciones(estado, accion.id);

  if (accion.tipo === 'doblar' && !permitido.doblar) {
    return mano.cartas.length === 2 ? ERRORES.saldo : ERRORES.doblar;
  }

  if (accion.tipo === 'dividir' && !permitido.dividir) {
    return errorDividir(jugador, mano);
  }

  if (accion.tipo === 'rendirse' && !permitido.rendirse) {
    return ERRORES.rendirse;
  }

  if (accion.tipo === 'pedir') {
    pedir(estado, mano);
  } else if (accion.tipo === 'plantarse') {
    mano.estado = 'plantada';
  } else if (accion.tipo === 'doblar') {
    doblar(estado, jugador, mano);
  } else if (accion.tipo === 'dividir') {
    dividir(estado, jugador, mano);
  } else {
    rendirse(jugador, mano);
  }

  avanzar(estado, ahora);

  return null;
}

// Acciones de sala

function unir(estado, accion) {
  const existente = buscarJugador(estado, accion.id);
  const nombre = limpiarTexto(accion.nombre, 20) || 'Jugador';

  if (existente) {
    existente.conectado = true;
    existente.nombre = nombre;
    return null;
  }

  if (estado.fase !== 'lobby') {
    return ERRORES.empezada;
  }

  if (estado.jugadores.length >= MAX_JUGADORES) {
    return ERRORES.llena;
  }

  estado.jugadores.push(nuevoJugador(accion.id, nombre, colorLibre(estado, accion.color, accion.id)));

  return null;
}

function salir(estado, accion, ahora) {
  const jugador = buscarJugador(estado, accion.id);

  if (!jugador) {
    return null;
  }

  if (estado.fase === 'lobby') {
    estado.jugadores = estado.jugadores.filter((otro) => otro.id !== accion.id);
    return null;
  }

  jugador.conectado = false;

  // Si era su turno, la mesa sigue
  if (estado.fase === 'turnos' && jugadorEnTurno(estado) === jugador) {
    avanzar(estado, ahora);
  }

  if (estado.fase === 'apuestas' && todosApostaron(estado)) {
    repartir(estado, ahora, Math.random);
  }

  return null;
}

function configurar(estado, accion) {
  if (estado.fase !== 'lobby') {
    return ERRORES.fase;
  }

  for (const clave of Object.keys(OPCIONES)) {
    if (accion[clave] === undefined) {
      continue;
    }

    if (!OPCIONES[clave].includes(accion[clave])) {
      return ERRORES.config;
    }

    estado.config[clave] = accion[clave];
  }

  return null;
}

function iniciar(estado, ahora, azar) {
  if (estado.fase !== 'lobby') {
    return ERRORES.fase;
  }

  if (estado.jugadores.length < MIN_JUGADORES) {
    return ERRORES.pocos;
  }

  for (const jugador of estado.jugadores) {
    Object.assign(jugador, nuevoJugador(jugador.id, jugador.nombre, jugador.color), { conectado: jugador.conectado });
  }

  estado.ronda = 0;
  estado.pausado = false;
  estado.zapato = nuevoZapato(estado.config.mazos, azar);
  abrirApuestas(estado, ahora);

  return null;
}

function apostar(estado, accion, ahora, azar) {
  const jugador = buscarJugador(estado, accion.id);
  const monto = Number(accion.monto);

  if (estado.fase !== 'apuestas' || !jugador) {
    return ERRORES.fase;
  }

  if (jugador.eliminado) {
    return ERRORES.eliminado;
  }

  if (!Number.isInteger(monto) || monto < MULTIPLO || monto % MULTIPLO !== 0 || monto > jugador.saldo) {
    return ERRORES.monto;
  }

  jugador.apuesta = monto;

  if (todosApostaron(estado)) {
    repartir(estado, ahora, azar);
  }

  return null;
}

function asegurar(estado, accion, ahora) {
  const jugador = buscarJugador(estado, accion.id);

  if (estado.fase !== 'seguro' || !jugador || jugador.manos.length === 0 || jugador.seguro !== null) {
    return ERRORES.fase;
  }

  const monto = accion.si ? jugador.manos[0].apuesta / 2 : 0;

  if (monto > jugador.saldo) {
    return ERRORES.saldo;
  }

  jugador.saldo -= monto;
  jugador.seguro = monto;

  if (enMesa(estado).every((otro) => otro.seguro !== null)) {
    revisarBanca(estado, ahora);
  }

  return null;
}

// Se acabó el tiempo de la fase
function tiempo(estado, ahora, azar) {
  if (estado.pausado || !estado.siguienteEn || ahora < estado.siguienteEn) {
    return null;
  }

  if (estado.fase === 'apuestas') {
    repartir(estado, ahora, azar);
  } else if (estado.fase === 'seguro') {
    revisarBanca(estado, ahora);
  } else if (estado.fase === 'turnos') {
    manoEnTurno(estado).estado = 'plantada';
    avanzar(estado, ahora);
  } else if (estado.fase === 'pago') {
    cerrarRonda(estado, ahora);
  }

  return null;
}

function otraPartida(estado) {
  if (estado.fase !== 'fin') {
    return ERRORES.fase;
  }

  const nueva = crearPartida(estado.codigo);

  nueva.config = estado.config;

  nueva.jugadores = estado.jugadores
    .filter((jugador) => jugador.conectado)
    .map((jugador) => nuevoJugador(jugador.id, jugador.nombre, jugador.color));

  Object.assign(estado, nueva);

  return null;
}

function color(estado, accion) {
  const jugador = buscarJugador(estado, accion.id);

  if (jugador) {
    jugador.color = colorLibre(estado, accion.color, accion.id);
  }

  return null;
}

// Aplica una acción sobre una copia y devuelve el nuevo estado o un error
export function aplicar(estado, accion, ahora = Date.now(), azar = Math.random) {
  const copia = structuredClone(estado);
  let error = null;

  if (accion.tipo === 'unir') {
    error = unir(copia, accion);
  } else if (accion.tipo === 'salir') {
    error = salir(copia, accion, ahora);
  } else if (accion.tipo === 'color') {
    error = color(copia, accion);
  } else if (accion.tipo === 'configurar') {
    error = configurar(copia, accion);
  } else if (accion.tipo === 'iniciar') {
    error = iniciar(copia, ahora, azar);
  } else if (accion.tipo === 'apostar') {
    error = apostar(copia, accion, ahora, azar);
  } else if (accion.tipo === 'seguro') {
    error = asegurar(copia, accion, ahora);
  } else if (ACCIONES_MANO.includes(accion.tipo)) {
    error = jugar(copia, accion, ahora);
  } else if (accion.tipo === 'tiempo') {
    error = tiempo(copia, ahora, azar);
  } else if (accion.tipo === 'pausa') {
    pausar(copia, Boolean(accion.pausado), ahora);
  } else if (accion.tipo === 'terminar') {
    terminarAlCerrar(copia);
  } else if (accion.tipo === 'otraPartida') {
    error = otraPartida(copia);
  } else {
    error = ERRORES.desconocido;
  }

  return error ? { estado, error } : { estado: copia, error: null };
}

// Lo que se puede mostrar: sin la carta oculta ni el orden del zapato
export function publico(estado) {
  const oculta = estado.fase === 'seguro' || estado.fase === 'turnos';
  const cartas = oculta ? [estado.banca.cartas[0], null] : estado.banca.cartas;

  return {
    ...estado,
    zapato: estado.zapato.length,
    banca: { ...estado.banca, cartas },
  };
}

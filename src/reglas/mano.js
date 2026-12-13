// Valor de una mano. Los ases cuentan 1 y uno sube a 11 si no se pasa.

import { valor, rango } from '../mazo/cartas.js';

export function contar(cartas) {
  const minimo = cartas.reduce((suma, id) => suma + valor(id), 0);
  const tieneAs = cartas.some((id) => rango(id) === 'As');
  const suave = tieneAs && minimo + 10 <= 21;

  return {
    total: suave ? minimo + 10 : minimo,
    suave,
  };
}

export function total(cartas) {
  return contar(cartas).total;
}

export function pasada(cartas) {
  return total(cartas) > 21;
}

// Solo la mano inicial de dos cartas puede ser natural
export function esNatural(mano) {
  return mano.origen === 'inicial' && mano.cartas.length === 2 && total(mano.cartas) === 21;
}

export function esPareja(cartas) {
  return cartas.length === 2 && rango(cartas[0]) === rango(cartas[1]);
}

// La banca pide con 16 o menos y con 17 suave si la regla es H17
export function bancaPide(cartas, s17) {
  const { total: suma, suave } = contar(cartas);

  return suma < 17 || (suma === 17 && suave && !s17);
}

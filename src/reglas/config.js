// Perfil clásico de la sección 18 del manual y opciones del lobby

export const CONFIG = {
  s17: true,
  pago: '3:2',
  mazos: 6,
  rondas: 10,
};

export const OPCIONES = {
  s17: [true, false],
  pago: ['3:2', '6:5'],
  mazos: [1, 2, 6, 8],
  rondas: [5, 10, 20, 0],
};

export const PAGOS_NATURAL = {
  '3:2': [3, 2],
  '6:5': [6, 5],
};

export const SALDO_INICIAL = 1000;

export const FICHAS = [10, 50, 100, 500];

// Apuestas en múltiplos de 10 para que 3:2, 6:5 y el seguro den fichas enteras
export const MULTIPLO = 10;

export const MIN_JUGADORES = 1;

export const MAX_JUGADORES = 12;

export const MAX_MANOS = 4;

// Segundos de cada fase
export const TIEMPOS = {
  apuestas: 20,
  seguro: 10,
  turno: 30,
  pago: 7,
};

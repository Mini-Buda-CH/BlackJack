// Baraja francesa de 52 cartas. El id es el nombre del archivo: Palo_Rango

export const PALOS = ['Picas', 'Corazones', 'Diamantes', 'Treboles'];

export const RANGOS = ['As', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez', 'Jota', 'Reina', 'Rey'];

export const REVERSO = 'assets/cartas/Reverso.webp';

const VALORES = {
  As: 1,
  Dos: 2,
  Tres: 3,
  Cuatro: 4,
  Cinco: 5,
  Seis: 6,
  Siete: 7,
  Ocho: 8,
  Nueve: 9,
  Diez: 10,
  Jota: 10,
  Reina: 10,
  Rey: 10,
};

// Nombres para leer en voz alta y en el texto alternativo
const NOMBRES_RANGO = {
  As: 'As',
  Dos: 'Dos',
  Tres: 'Tres',
  Cuatro: 'Cuatro',
  Cinco: 'Cinco',
  Seis: 'Seis',
  Siete: 'Siete',
  Ocho: 'Ocho',
  Nueve: 'Nueve',
  Diez: 'Diez',
  Jota: 'Jota',
  Reina: 'Reina',
  Rey: 'Rey',
};

const NOMBRES_PALO = {
  Picas: 'picas',
  Corazones: 'corazones',
  Diamantes: 'diamantes',
  Treboles: 'tréboles',
};

export const BARAJA = PALOS.flatMap((palo) => RANGOS.map((rango) => `${palo}_${rango}`));

export function rango(id) {
  return String(id).split('_')[1];
}

export function palo(id) {
  return String(id).split('_')[0];
}

export function valor(id) {
  return VALORES[rango(id)] ?? 0;
}

export function esCartaValida(id) {
  return BARAJA.includes(id);
}

export function imagen(id) {
  return `assets/cartas/${id}.webp`;
}

export function nombreCarta(id) {
  return `${NOMBRES_RANGO[rango(id)]} de ${NOMBRES_PALO[palo(id)]}`;
}

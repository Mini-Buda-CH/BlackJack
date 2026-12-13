// Mantener la pantalla encendida durante la partida

let bloqueo = null;

let activa = false;

let pidiendo = false;

async function pedir() {
  if (!activa || bloqueo || pidiendo || document.visibilityState !== 'visible') {
    return;
  }

  pidiendo = true;

  try {
    const nuevo = await navigator.wakeLock?.request('screen');

    // Si salió de la sala mientras esperaba, lo suelta de una vez
    if (!activa) {
      nuevo?.release();
      return;
    }

    bloqueo = nuevo ?? null;
    bloqueo?.addEventListener('release', () => {
      bloqueo = null;
    });
  } catch {
    // El navegador no lo permite: la pantalla se apaga como siempre
    bloqueo = null;
  } finally {
    pidiendo = false;
  }
}

// El navegador suelta el bloqueo al cambiar de pestaña
function alVolver() {
  pedir();
}

export function mantenerEncendida() {
  if (activa) {
    return;
  }

  activa = true;
  document.addEventListener('visibilitychange', alVolver);
  pedir();
}

export function soltarPantalla() {
  activa = false;
  document.removeEventListener('visibilitychange', alVolver);
  bloqueo?.release().catch(() => {});
  bloqueo = null;
}

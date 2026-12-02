const PREFIX = 'chroniques.ui.fiche-epinglee.v1:';
const CHANGE = 'chroniques-fiches-epinglees';
const VALID_ID = /^[A-Za-z0-9_-]{1,120}$/;

export function pinnedFicheIds() {
  const ids = new Set();
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (!key?.startsWith(PREFIX)) continue;
      const id = key.slice(PREFIX.length);
      if (VALID_ID.test(id) && localStorage.getItem(key) === '1') ids.add(id);
    }
  } catch { /* Le catalogue reste consultable quand le stockage est bloqué. */ }
  return ids;
}

export function observeFichePins(update) {
  window.addEventListener(CHANGE, update);
  window.addEventListener('storage', event => {
    if (event.key === null || event.key.startsWith(PREFIX)) update();
  });
}

function updateButton(button) {
  let pinned = false;
  try { pinned = localStorage.getItem(PREFIX + button.dataset.pinFiche) === '1'; }
  catch { /* Le bouton peut signaler le blocage à l’activation. */ }
  button.setAttribute('aria-pressed', String(pinned));
  button.firstElementChild.textContent = pinned ? '★' : '☆';
}

let observingControls = false;

export function showFichePin(host, id) {
  host.replaceChildren();
  host.hidden = typeof id !== 'string' || !VALID_ID.test(id);
  if (host.hidden) return;
  if (!observingControls) {
    observeFichePins(() => document.querySelectorAll('button[data-pin-fiche]').forEach(updateButton));
    observingControls = true;
  }
  host.classList.add('fiche-pin-control');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'fiche-pin';
  button.dataset.pinFiche = id;
  const star = document.createElement('span');
  star.setAttribute('aria-hidden', 'true');
  button.append(star, 'Épingler la fiche');
  const status = document.createElement('span');
  status.className = 'fiche-pin-status';
  status.setAttribute('role', 'status');
  const key = PREFIX + id;
  button.addEventListener('click', () => {
    try {
      const pinned = localStorage.getItem(key) === '1';
      if (pinned) localStorage.removeItem(key);
      else localStorage.setItem(key, '1');
      status.classList.remove('fiche-pin-error');
      status.textContent = pinned ? 'Épingle retirée.' : 'Fiche épinglée.';
      window.dispatchEvent(new Event(CHANGE));
    } catch {
      status.classList.add('fiche-pin-error');
      status.textContent = 'Impossible de modifier cette épingle sur ce navigateur.';
    }
  });
  updateButton(button);
  host.append(button, status);
}

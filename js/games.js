// Las tres maquetas están en el HTML. Sin JavaScript se ven una debajo de otra;
// con JavaScript, los enlaces de arriba pasan a ser pestañas.
// El script va en el <head> sin "defer" para marcar la página antes de pintarla
// y que no se vean las tres por un instante.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const list = document.querySelector('.tabs');
  const tabs = [...list.querySelectorAll('.tab')];
  const panelOf = (tab) => document.getElementById(tab.hash.slice(1));
  const tabFor = (hash) => tabs.find((tab) => tab.hash === hash);

  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', 'Elige un juego');
  for (const tab of tabs) {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panelOf(tab).id);
    panelOf(tab).setAttribute('role', 'tabpanel');
    panelOf(tab).setAttribute('aria-labelledby', tab.id);
  }

  function select(chosen) {
    for (const tab of tabs) {
      const on = tab === chosen;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panelOf(tab).classList.toggle('is-active', on);
    }
    document.body.dataset.game = panelOf(chosen).id;
  }

  // Deja la dirección lista para compartir ese juego sin llenar el historial.
  function choose(tab) {
    select(tab);
    history.replaceState(null, '', tab.hash);
  }

  list.addEventListener('click', (event) => {
    const tab = event.target.closest('.tab');
    // Ctrl, Cmd o Mayús + clic abren otra pestaña del navegador, como en cualquier enlace.
    if (!tab || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    choose(tab);
  });

  list.addEventListener('keydown', (event) => {
    const at = tabs.indexOf(document.activeElement);
    const to = {
      ArrowRight: (at + 1) % tabs.length,
      ArrowLeft: (at - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
      ' ': at,
    }[event.key];
    if (at < 0 || to === undefined) return;
    event.preventDefault();
    tabs[to].focus();
    choose(tabs[to]);
  });

  window.addEventListener('hashchange', () => {
    const tab = tabFor(location.hash);
    if (tab) select(tab);
  });

  const linked = tabFor(location.hash);
  select(linked ?? tabs[0]);
  // El navegador saltó al panel cuando aún estaba oculto: se repite ya visible.
  if (linked) document.getElementById('juegos').scrollIntoView();
});

/* Shared Club Configuration — Nita Literary Club (NLC) */

window.NLC_CONFIG = {
  name: 'Nita Literary Club',
  shortName: 'NLC',
  tagline: 'Explore · Learn · Express',
  houses: [
    { id: 'gryffindor', name: 'Gryffindor', color: '#c4283b' },
    { id: 'slytherin',  name: 'Slytherin',  color: '#22935b' },
    { id: 'ravenclaw',  name: 'Ravenclaw',  color: '#3673d4' },
    { id: 'hufflepuff', name: 'Hufflepuff', color: '#e3af2c' }
  ]
};

window.NLC_UI = (function () {
  let toastTimer;
  function showToast(msg) {
    let el = document.getElementById('nlcToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'nlcToast';
      el.className = 'nlc-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  return { showToast };
})();

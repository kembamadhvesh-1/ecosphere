// Hides the "browser is too old" message. A browser that can't read the syntax below skips this whole file, so the message stays.
document.documentElement.className = (() => {
  let a; a ??= {}; a?.b; /\p{L}/u;
  return HTMLDialogElement.prototype.showModal && Element.prototype.replaceChildren ? 'wait' : 'no-run';
})();
// The habit list is empty until app.js has run, so it stays out of sight until then and nothing jumps
addEventListener('DOMContentLoaded', () => document.documentElement.classList.remove('wait'));

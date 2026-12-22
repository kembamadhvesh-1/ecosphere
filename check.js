// Hides the "browser is too old" message. A browser that can't read the syntax below skips this whole file, so the message stays.
document.documentElement.className = (() => {
  let a; a ??= {}; a?.b; /\p{L}/u;
  return HTMLDialogElement.prototype.showModal && Element.prototype.replaceChildren ? '' : 'no-run';
})();

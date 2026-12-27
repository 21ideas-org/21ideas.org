document.querySelectorAll('.playlist').forEach(playlist => {
  const toggle = playlist.querySelector('button');
  const player = document.getElementById(toggle.getAttribute('aria-controls'));
  const template = playlist.querySelector('template');

  // Leave third-party frames inert until requested. Removing the frame stops playback.
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    if (open) player.replaceChildren();
    else player.append(template.content.cloneNode(true));
    toggle.setAttribute('aria-expanded', String(!open));
  });
  toggle.hidden = false;
});

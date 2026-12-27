(() => {
  const finder = document.querySelector('article .video-finder');
  if (!finder) return;

  const article = finder.closest('article');
  const input = finder.querySelector('input');
  const status = finder.querySelector('output');
  const normalize = text => text.toLowerCase().replaceAll('ё', 'е');
  const videos = [...article.querySelectorAll('details')].filter(row => !row.querySelector('details'));
  const series = new Map();
  const headings = article.querySelectorAll(':scope > h2, :scope > h3');
  const entries = videos.map(row => {
    const parent = row.parentElement.closest('details');
    if (parent) series.set(parent, parent.open);
    const title = row.querySelector('summary').textContent;
    const name = parent ? parent.querySelector('summary').textContent : '';
    return { row, parent, text: normalize(name + ' ' + title) };
  });

  let filtering = false;
  function filter() {
    const query = normalize(input.value.trim());
    const matches = new Set();
    let count = 0;
    for (const { row, parent, text } of entries) {
      row.hidden = !text.includes(query);
      if (!row.hidden) {
        count++;
        if (parent) matches.add(parent);
      }
    }
    for (const [parent, wasOpen] of series) {
      if (query && !filtering) series.set(parent, parent.open);
      parent.hidden = !matches.has(parent);
      if (query) parent.open = !parent.hidden;
      else if (filtering) parent.open = wasOpen;
    }
    filtering = Boolean(query);

    // A section ends at the next heading of the same or higher rank.
    for (const heading of headings) {
      let next = heading.nextElementSibling;
      while (next && !next.matches('details:not([hidden]), h2') &&
             !(heading.matches('h3') && next.matches('h3'))) {
        next = next.nextElementSibling;
      }
      heading.hidden = Boolean(query) && !next?.matches('details');
    }
    status.textContent = query ? `Найдено: ${count} из ${videos.length}` : `Всего видео: ${videos.length}`;
  }

  // Unhide the destination before a table-of-contents jump.
  document.addEventListener('click', event => {
    if (filtering && event.target.closest('a[href^="#"]')) {
      input.value = '';
      filter();
    }
  });
  input.addEventListener('input', filter);
  finder.hidden = false;
  filter();
})();

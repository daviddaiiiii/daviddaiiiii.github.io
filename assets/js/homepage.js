(() => {
  const menu = document.querySelector('.site-menu');
  if (menu) {
    menu.querySelectorAll('nav a').forEach(link =>
      link.addEventListener('click', () => { menu.open = false; })
    );
    document.addEventListener('click', event => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  }

  const controls = document.getElementById('filter-container');
  const status = document.getElementById('publication-status');
  const list = document.getElementById('publications-wrapper');
  if (!controls || !status || !list) return;
  const papers = [...list.querySelectorAll('[data-tags]')].map(card => ({
    card,
    tags: new Set(card.dataset.tags.split(',').map(tag => tag.trim()).filter(Boolean)),
  }));
  const filters = ['Lead Authorship', 'Corresponding Author', 'AI for Life Science',
    'Representation Learning', 'NeuroAI', 'Robotics', 'Knowledge Distillation',
    'Transfer Learning', 'Unified Model'];
  const active = new Set();
  const buttons = new Map();
  const empty = document.createElement('p');
  empty.textContent = 'No publications match all selected filters. Use All papers to reset.';
  empty.className = 'empty-state';
  empty.hidden = true;
  list.append(empty);

  const refresh = () => {
    let visible = 0;
    papers.forEach(({card, tags}) => {
      card.hidden = ![...active].every(tag => tags.has(tag));
      if (!card.hidden) visible++;
    });
    buttons.forEach((button, tag) =>
      button.setAttribute('aria-pressed', String(tag ? active.has(tag) : active.size === 0))
    );
    status.textContent = `Showing ${visible} of ${papers.length} publications`;
    empty.hidden = visible > 0;
  };
  ['', ...filters.filter(tag => papers.some(paper => paper.tags.has(tag)))].forEach(tag => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-btn';
    button.textContent = tag || 'All papers';
    button.addEventListener('click', () => {
      if (!tag) active.clear();
      else if (active.has(tag)) active.delete(tag);
      else active.add(tag);
      refresh();
    });
    buttons.set(tag, button);
    controls.append(button);
  });
  controls.hidden = false;
  refresh();
})();

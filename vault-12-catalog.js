const filters = document.querySelector('.vault-filters');
const search = document.querySelector('#vault-search');
const category = document.querySelector('#vault-category');
const status = document.querySelector('#vault-results-status');
const results = document.querySelector('#vault-results');
const more = document.querySelector('#vault-more');
const batchSize = 24;

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

function listing(pair) {
  const name = pair.model + ' · ' + pair.color;
  const card = element('article', '', 'vault-card division-card');
  const link = element('a', 'Request a Pair', 'book-btn book-btn-primary');
  const subject = encodeURIComponent('Vault 12 request: ' + pair.code);
  const body = encodeURIComponent([
    'Pair: ' + name,
    'Style code: ' + pair.code,
    'US shoe size:',
    'Preferred condition:',
    ''
  ].join('\r\n'));
  link.href = 'mailto:thecommencement@icloud.com?subject=' + subject + '&body=' + body;
  link.setAttribute('aria-label', 'Request ' + name + ' (' + pair.code + ')');
  const image = element('img', '', 'vault-product-photo');
  image.src = pair.photo;
  image.alt = name;
  image.width = 640;
  image.height = 480;
  image.loading = 'lazy';
  image.decoding = 'async';
  card.append(image, element('h3', pair.model), element('p', pair.color),
    element('p', pair.code + ' · ' + pair.sizing, 'caption-line'), link);
  return card;
}

async function loadCatalog() {
  const response = await fetch('vault-12-catalog.json?v=jordan-expansion');
  if (!response.ok) throw new Error('Catalog request failed');
  const pairs = await response.json();
  const latestAddition = pairs.reduce((latest, pair) => pair.addedOn > latest ? pair.addedOn : latest, '');
  let matches = [];
  let shown = 0;

  function appendResults() {
    const next = matches.slice(shown, shown + batchSize);
    results.append(...next.map(listing));
    shown += next.length;
    status.textContent = matches.length
      ? 'Showing ' + shown + ' of ' + matches.length + ' styles.'
      : 'No matching styles. Try a different search or request another pair below.';
    more.hidden = shown >= matches.length;
    return next.length;
  }

  function filterResults() {
    const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    matches = pairs.filter(pair => {
      const details = [pair.model, pair.color, pair.code, pair.sizing].join(' ').toLowerCase();
      return (category.value === 'all' || category.value === pair.category
        || (category.value === 'recent' && pair.addedOn === latestAddition)
        || (category.value === 'jordans' && pair.category.startsWith('jordan-')))
        && terms.every(term => details.includes(term));
    });
    if (category.value === 'recent') matches.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
    results.replaceChildren();
    shown = 0;
    appendResults();
  }

  filters.hidden = false;
  filters.addEventListener('submit', event => event.preventDefault());
  search.addEventListener('input', filterResults);
  category.addEventListener('change', filterResults);
  more.addEventListener('click', () => {
    const nextIndex = shown;
    if (appendResults()) results.children[nextIndex].querySelector('a').focus();
  });
  const requestedCategory = new URLSearchParams(window.location.search).get('collection');
  if (Array.from(category.options).some(option => option.value === requestedCategory)) {
    category.value = requestedCategory;
  }
  filterResults();
}

loadCatalog().catch(() => {
  status.textContent = 'The full catalog is unavailable. You can still request a pair by email below.';
});

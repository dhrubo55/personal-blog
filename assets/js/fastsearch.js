import { fuseOpts } from '@params';

const field = document.getElementById('searchInput');
const list = document.getElementById('searchResults');
const status = document.getElementById('searchStatus');
let fuse;

function search() {
  list.replaceChildren();
  if (!fuse) return;
  const query = field.value.trim();
  if (query.length < fuseOpts.minmatchcharlength) {
    status.textContent = 'Enter at least two characters.';
    return;
  }
  const results = fuse.search(query, { limit: fuseOpts.limit });
  status.textContent = results.length ? 'Showing ' + results.length + (results.length === 1 ? ' result.' : ' results.') : 'No matches. Try a shorter phrase.';
  for (const { item } of results) {
    const row = document.createElement('li');
    const link = document.createElement('a');
    link.textContent = item.title;
    link.href = item.permalink;
    row.append(link);
    list.append(row);
  }
}

function reset() {
  field.value = '';
  search();
  field.focus();
}

field.addEventListener('input', search);
document.getElementById('resetSearch').addEventListener('click', reset);
document.getElementById('searchbox').addEventListener('keydown', event => {
  if (event.key === 'Escape') reset();
  if (event.target === field && event.key === 'Enter') list.querySelector('a')?.click();
  if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
  event.preventDefault();
  const items = [field, ...list.querySelectorAll('a')];
  const offset = event.key === 'ArrowDown' ? 1 : -1;
  items[(items.indexOf(event.target) + offset + items.length) % items.length].focus();
});

status.textContent = 'Loading articles…';
fetch('../index.json')
  .then(response => {
    if (!response.ok) throw new Error();
    return response.json();
  })
  .then(items => {
    if (!Array.isArray(items) || !items.every(item => typeof item.title === 'string'
      && typeof item.permalink === 'string' && item.permalink.startsWith('/')
      && new URL(item.permalink, location.href).origin === location.origin
      && typeof item.content === 'string' && typeof item.summary === 'string' && Array.isArray(item.topics))) throw new Error();
    fuse = new Fuse(items, {
      keys: fuseOpts.keys, threshold: fuseOpts.threshold,
      minMatchCharLength: fuseOpts.minmatchcharlength, ignoreLocation: true
    });
    search();
  })
  .catch(() => {
    status.textContent = 'Search is unavailable. Browse by topic or open Writing below.';
  });

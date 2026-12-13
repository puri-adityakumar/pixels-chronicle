const $ = selector => document.querySelector(selector);
const [sword, wave, rabbit] = classics.map(story => ({
  ...story, genre: 'Classics', href: `tale.html?story=${story.id}`
}));
const featured = [sword, wave, rabbit];
const tales = [
  { id: 'rain', title: 'Rain Duel', genre: 'Action', href: 'scenes/samurai-rain.html' },
  wave,
  { id: 'neon', title: 'Neon Rooftop', genre: 'Atmosphere', href: 'scenes/neon-rain.html' },
  { id: 'koi', title: 'Koi Garden', genre: 'Nature', href: 'scenes/koi-garden.html' },
  { id: 'noon', title: 'High Noon Duel', genre: 'Action', href: 'scenes/cowboy-duel.html' },
  { id: 'lighthouse', title: 'Lighthouse', genre: 'Atmosphere', href: 'scenes/lighthouse-storm.html' },
  rabbit,
  { id: 'sled', title: 'Blue Hour Run', genre: 'Adventure', href: 'scenes/arctic-sled.html' },
  { id: 'pond', title: 'Fish Pond', genre: 'Nature', href: 'dither-component.html' },
  { id: 'jungle', title: 'Jungle Hunt', genre: 'Action', href: 'predators-fight.html' },
  { id: 'wreck', title: 'The Wreck', genre: 'Adventure', href: 'scenes/deep-sea.html' },
  { id: 'bones', title: 'Old Bones', genre: 'Nature', href: 'scenes/bronto-swamp.html' },
  sword
];

const saved = new Set();
const key = 'pixel-tale:saved';
try {
  const ids = JSON.parse(localStorage.getItem(key) || '[]');
  if (Array.isArray(ids)) {
    for (const id of ids) saved.add(id);
  }
} catch {}

let current = 0;
let genre = 'All';
let noticeTimer;
const onShelf = () => location.hash === '#saved';

function setBookmark(button, tale) {
  const active = saved.has(tale.id);
  const label = active ? `Remove ${tale.title} from saved` : `Save ${tale.title}`;
  button.title = label;
  button.setAttribute('aria-label', label);
  button.setAttribute('aria-pressed', active);
  button.onclick = () => {
    if (active) saved.delete(tale.id);
    else saved.add(tale.id);
    let message = active ? 'Removed from saved' : 'Tale saved';
    try {
      localStorage.setItem(key, JSON.stringify([...saved]));
    } catch {
      message = 'Bookmarks updated for this page only';
    }
    $('#notice').textContent = message;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => $('#notice').textContent = '', 2200);
    if (tale === featured[current]) setBookmark($('#saveFeature'), tale);
    if (onShelf()) {
      const index = [...document.querySelectorAll('.grid .save')].indexOf(button);
      renderGrid();
      const remaining = document.querySelectorAll('.grid .save');
      (remaining[index] || remaining[index - 1] || $('.empty a')).focus();
    } else {
      setBookmark($(`#${tale.id} .save`), tale);
    }
  };
}

function showFeature(index) {
  current = (index + featured.length) % featured.length;
  const tale = featured[current];
  $('.hero').dataset.story = tale.id;
  $('#artwork').src = `assets/art/${tale.id}.webp`;
  $('h1').textContent = tale.title;
  $('#premise').textContent = tale.premise;
  $('#playLink').href = tale.href;
  setBookmark($('#saveFeature'), tale);
  [...$('.pagination').children].forEach((dot, i) => dot.setAttribute('aria-pressed', i === current));
}

function renderGrid() {
  const shelf = onShelf();
  const visible = tales.filter(tale => shelf ? saved.has(tale.id) : genre === 'All' || tale.genre === genre);
  $('.grid').replaceChildren();
  $('.empty').hidden = visible.length > 0;
  $('#collection').textContent = shelf ? 'Saved tales' : 'Explore tales';
  for (const filter of $('.filters').children) {
    filter.setAttribute('aria-pressed', genre === filter.textContent);
  }
  for (const tale of visible) {
    const card = $('#card').content.firstElementChild.cloneNode(true);
    card.id = tale.id;
    card.querySelector('a').href = tale.href;
    card.querySelector('img').src = `assets/art/${tale.id}.webp`;
    card.querySelector('h3').textContent = tale.title;
    card.querySelector('p').textContent = tale.source || tale.genre;
    setBookmark(card.querySelector('.save'), tale);
    $('.grid').append(card);
  }
}

function renderPage() {
  const shelf = onShelf();
  $('.hero').hidden = shelf;
  $('.filters').hidden = shelf;
  $('#exploreLink').setAttribute('aria-current', shelf ? 'false' : 'page');
  $('#savedLink').setAttribute('aria-current', shelf ? 'page' : 'false');
  renderGrid();
}

for (const [index, story] of featured.entries()) {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', `Feature ${story.title}`);
  dot.onclick = () => showFeature(index);
  $('.pagination').append(dot);
}
for (const name of ['All', 'Classics', 'Action', 'Adventure', 'Nature', 'Atmosphere']) {
  const button = document.createElement('button');
  button.textContent = name;
  button.onclick = () => {
    genre = name;
    renderGrid();
  };
  $('.filters').append(button);
}
$('#previous').onclick = () => showFeature(current - 1);
$('#next').onclick = () => showFeature(current + 1);
$('#about').onclick = () => $('dialog').showModal();
$('#top').onclick = () => {
  $('.brand').focus();
  window.scrollTo(0, 0);
};
window.addEventListener('hashchange', () => {
  renderPage();
  window.scrollTo(0, 0);
});
showFeature(0);
renderPage();

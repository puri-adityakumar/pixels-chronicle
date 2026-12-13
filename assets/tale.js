const id = new URLSearchParams(location.search).get('story');
const story = classics.find(tale => tale.id === id) || classics[0];
const stage = document.querySelector('.stage');
const actions = document.querySelector('.actions');
const sound = document.querySelector('#sound');
const opening = document.querySelector('#opening');
const ending = document.querySelector('#ending');

document.title = `${story.title} — Pixel Tale`;
document.querySelector('h1').textContent = story.title;
document.querySelector('.eyebrow').textContent = story.source;
opening.src = `assets/art/${story.id}.webp`;
opening.alt = story.premise;
ending.src = `assets/art/${story.id}-end.webp`;
ending.alt = story.ending;

let audio;
let enabled = false;
function chime(count) {
  if (!enabled) return;
  story.notes.slice(0, count).forEach((hz, i) => {
    const note = audio.createOscillator();
    const gain = audio.createGain();
    const start = audio.currentTime + i * .14;
    note.type = 'triangle';
    note.frequency.value = hz;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(.08, start + .02);
    gain.gain.exponentialRampToValueAtTime(.0001, start + .85);
    note.connect(gain).connect(audio.destination);
    note.start(start);
    note.stop(start + .9);
  });
}

sound.disabled = !window.AudioContext;
sound.onclick = () => {
  audio ??= new AudioContext();
  enabled = !enabled;
  if (enabled) audio.resume();
  else audio.suspend();
  sound.textContent = enabled ? 'Sound on (S)' : 'Sound off (S)';
  sound.setAttribute('aria-pressed', enabled);
  chime(1);
};
window.addEventListener('keydown', event => {
  if (!event.repeat && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 's') sound.click();
});

function action(label, run) {
  const button = document.createElement('button');
  button.className = 'primary';
  button.textContent = label;
  button.onclick = () => {
    run();
    actions.firstElementChild.focus({ preventScroll: true });
  };
  actions.append(button);
}

function show(step, text) {
  stage.dataset.step = step;
  opening.setAttribute('aria-hidden', step === 'end');
  ending.setAttribute('aria-hidden', step !== 'end');
  document.querySelector('#narration').textContent = text;
  actions.replaceChildren();
}

function begin() {
  show('opening', story.opening);
  for (const [label, middle, resolve, closing] of story.choices) {
    action(label, () => {
      chime(2);
      show('choice', middle);
      action(resolve, () => {
        chime(4);
        show('end', closing);
        action('Play again', begin);
        const next = classics[(classics.indexOf(story) + 1) % classics.length];
        const link = document.createElement('a');
        link.className = 'primary';
        link.href = `tale.html?story=${next.id}`;
        link.textContent = `Next: ${next.title} →`;
        actions.append(link);
      });
      action('Go back', begin);
    });
  }
}
begin();

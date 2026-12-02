import {isSoundEnabled,playSound,setSound} from './audio.js';
import {scenarios} from './systems-models.js';

const queue = scenarios.find(scenario => scenario.id === 'system-queue');
const workers = document.getElementById('demo-workers');
const workerCount = document.getElementById('worker-count');
const value = document.getElementById('demo-value');
const announcement = document.getElementById('demo-announcement');
const columns = document.querySelectorAll('.lab-demo-column');

if (queue && workers) {
  const update = () => {
    const count = workers.valueAsNumber;
    const waiting = queue.value(count);
    value.textContent = waiting;
    workerCount.textContent = count;
    announcement.textContent = waiting + ' requests waiting';
    for (const [index, column] of columns.entries()) {
      column.classList.toggle('active', index + 1 === count);
    }
  };
  workers.addEventListener('input', update);
  workers.addEventListener('change', () => playSound('move'));
  workers.closest('.lab-demo-control').hidden = false;
  update();
}

const effects = document.querySelector('[data-site-effects]');
if (effects) {
  const sync = () => effects.setAttribute('aria-pressed', String(isSoundEnabled()));
  effects.hidden = false;
  effects.addEventListener('click', () => setSound(!isSoundEnabled()));
  document.addEventListener('imon:sound', sync);
  sync();
  document.querySelectorAll('[data-nav-toggle], [data-command-palette-open]').forEach(button => {
    button.addEventListener('click', () => playSound('click'));
  });
}

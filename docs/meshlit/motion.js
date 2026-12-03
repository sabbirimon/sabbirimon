const diagram = document.querySelector('.diagram');
const control = diagram.querySelector('.motion-control');
const preference = matchMedia('(prefers-reduced-motion: reduce)');

function setPlaying(playing) {
  diagram.dataset.motion = playing ? 'playing' : 'paused';
  control.textContent = playing ? 'Pause animation' : 'Play animation';
}

setPlaying(!preference.matches);
control.hidden = false;
control.addEventListener('click', () => setPlaying(diagram.dataset.motion !== 'playing'));
preference.addEventListener('change', () => setPlaying(!preference.matches));

const chart = document.querySelector('.bench');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      chart.classList.add('in-view');
      observer.disconnect();
    }
  });
  observer.observe(chart);
}

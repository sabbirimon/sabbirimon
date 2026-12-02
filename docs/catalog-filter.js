const form = document.querySelector('.course-find');
const query = document.querySelector('#find-course');
const subject = document.querySelector('#course-subject');
const count = document.querySelector('#find-count');
const reset = form.querySelector('button[type="reset"]');
const cards = [...document.querySelectorAll('.catalog-card')].map(card => ({
  card,
  subject: card.dataset.subject,
  terms: [
    card.querySelector('h3').textContent,
    card.querySelector('.catalog-copy > p').textContent,
    card.dataset.subject,
    card.dataset.topics
  ].join(' ').toLowerCase()
}));

function filter() {
  const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const course of cards) {
    const inSubject = !subject.value || course.subject === subject.value;
    course.card.hidden = !inSubject || !words.every(word => course.terms.includes(word));
    if (!course.card.hidden) matches++;
  }
  reset.hidden = !words.length && !subject.value;
  count.textContent = matches
    ? `Showing ${matches} of ${cards.length} courses`
    : 'No matching courses. Try another topic or subject.';
}

form.addEventListener('submit', event => {
  event.preventDefault();
  filter();
});
function clearFilters() {
  query.value = '';
  subject.value = '';
  filter();
}

form.addEventListener('reset', event => {
  event.preventDefault();
  clearFilters();
  query.focus();
});
query.addEventListener('input', filter);
subject.addEventListener('change', filter);
window.addEventListener('hashchange', () => {
  const linkedCourse = cards.find(({card}) => location.hash === '#' + card.id);
  if (linkedCourse?.card.hidden) {
    clearFilters();
    linkedCourse.card.scrollIntoView();
  }
});

form.hidden = false;
filter();

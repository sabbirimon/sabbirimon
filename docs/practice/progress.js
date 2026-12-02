for (const box of document.querySelectorAll('[data-task]')) {
  const key = 'imon-interview:' + box.dataset.task;
  try { box.checked = localStorage.getItem(key) === 'done'; } catch {}
  box.addEventListener('change', () => {
    try {
      if (box.checked) localStorage.setItem(key, 'done');
      else localStorage.removeItem(key);
    } catch {}
  });
}

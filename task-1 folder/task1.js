const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggle');

toggleBtn.addEventListener('click', () => {
  const isCollapsed = sidebar.classList.toggle('collapsed');
  toggleBtn.setAttribute('aria-expanded', String(!isCollapsed));
});

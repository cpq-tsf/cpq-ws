
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle) {
  toggle.addEventListener('click', () => {
    const opened = nav.style.display === 'block';
    nav.style.display = opened ? 'none' : 'block';
    toggle.setAttribute('aria-expanded', (!opened).toString());
  });
}

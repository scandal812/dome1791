// Вкладки меню: стрелки влево/вправо, Home/End (WAI-ARIA tabs)
const tabs = [...document.querySelectorAll('[role="tab"]')];
const select = (tab) => {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    document.querySelector(`.menu__photos[data-for="${t.getAttribute('aria-controls')}"]`).hidden = !on;
  });
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(t));
  t.addEventListener('keydown', (e) => {
    const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    const next = tabs[(n + tabs.length) % tabs.length];
    select(next); next.focus();
  });
});

// Появление: лесенка первого экрана (MOT-01), шаг 50 мс в однородных группах
[['.nav', 420], ['.hero__kicker', 600], ['.hero__word', 900], ['.hero__photo', 1000],
  ['.hero__year', 1100], ['.hero__sub', 1040], ['.hero__btns', 1200]]
  .forEach(([s, d]) => document.querySelector(s)?.style.setProperty('--d', `${d}ms`));
document.querySelectorAll('.halls__grid, .facts, .years').forEach((g) => {
  [...g.children].forEach((el, i) => el.style.setProperty('--d', `${i * 50}ms`));
});
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add(e.target.matches('svg') ? 'is-drawn' : 'is-in');
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.rise').forEach((el) => {
  if (el.closest('.hero, .bar')) return;
  io.observe(el);
});
// Сигнатура: линии ар-деко дорисовываются, когда блок входит в экран
document.querySelectorAll('.deco').forEach((svg) => {
  svg.querySelectorAll('path').forEach((p) => p.setAttribute('pathLength', '1'));
  io.observe(svg);
});
requestAnimationFrame(() => document.querySelectorAll('.hero .rise, .bar .rise').forEach((el) => el.classList.add('is-in')));

// Шапка плотнеет после первого экрана
const bar = document.querySelector('.bar');
const onScroll = () => bar.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.85);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Cookie: при первом заходе, согласие запоминаем
const cookie = document.querySelector('.cookie');
let agreed = false;
try { agreed = localStorage.getItem('dome-cookie') === '1'; } catch (e) { /* приватный режим */ }
if (!agreed) setTimeout(() => { cookie.hidden = false; }, 1800);
cookie.querySelector('.cookie__ok').addEventListener('click', () => {
  cookie.hidden = true;
  try { localStorage.setItem('dome-cookie', '1'); } catch (e) { /* приватный режим */ }
});

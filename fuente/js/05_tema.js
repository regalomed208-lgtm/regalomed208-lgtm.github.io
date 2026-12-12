/* =====================================================================
   TEMA (claro clínico / oscuro) e ICONOS de línea compartidos
   ===================================================================== */
const TEMAS_GL = {
  claro: { top: [0.962, 0.955, 0.936], bot: [0.84, 0.868, 0.9], glow: [0.025, 0.025, 0.03], vig: 0.12, exp: 0.95,
    sel: [0.1, 0.48, 0.95], disc: [0.3, 0.45, 0.66], ring: [0.16, 0.42, 0.78], sh: [0.28, 0.32, 0.4] },
  oscuro: { top: [0.07, 0.1, 0.155], bot: [0.026, 0.036, 0.056], glow: [0.045, 0.07, 0.11], vig: 0.35, exp: 0.86,
    sel: [0.2, 0.75, 1.0], disc: [0.16, 0.3, 0.52], ring: [0.25, 0.6, 1.0], sh: [0, 0, 0] },
};
function temaActual() {
  try { return JSON.parse(localStorage.getItem('medatlas.tema')) === 'oscuro' ? 'oscuro' : 'claro'; } catch (e) { return 'claro'; }
}
function pintarBotonesTema() {
  const k = temaActual();
  document.querySelectorAll('.tema').forEach((b) => {
    b.innerHTML = ico(k === 'oscuro' ? 'sol' : 'luna');
    const t = k === 'oscuro' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'; b.title = t; b.setAttribute('aria-label', t);
  });
}
function aplicarTema(k) {
  k = k === 'oscuro' ? 'oscuro' : 'claro';
  try { localStorage.setItem('medatlas.tema', JSON.stringify(k)); } catch (e) { /* sin almacenamiento */ }
  document.documentElement.dataset.tema = k;
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.content = k === 'oscuro' ? '#0d1520' : '#f5f2ea';
  try { if (R && R.setTema) R.setTema(k); } catch (e) { /* visor aún no creado */ }
  pintarBotonesTema();
}
document.documentElement.dataset.tema = temaActual();
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('.tema');
  if (b) aplicarTema(temaActual() === 'oscuro' ? 'claro' : 'oscuro');
});
document.addEventListener('DOMContentLoaded', () => aplicarTema(temaActual()));

/* Iconos de línea (24×24) para carreras, herramientas y botones */
const ICO = {
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  luna: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  esteto: '<path d="M5 3v5a4 4 0 0 0 8 0V3"/><path d="M9 12v2a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="9" r="2"/>',
  voz: '<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4"/>',
  oido: '<path d="M6 9a6 6 0 0 1 12 0c0 3.5-2.5 4.5-3.5 6S13 18 13 19a3 3 0 0 1-6 0"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-1.5 2-2.5 2.5"/>',
  ojo: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  manzana: '<path d="M12 8c-1.5-1.5-4-2-6-.5C3.5 9.5 4 14 6 17.5 7.3 19.8 9 21 10.5 21c.7 0 1-.4 1.5-.4s.8.4 1.5.4c1.5 0 3.2-1.2 4.5-3.5 2-3.5 2.5-8-.5-10-2-1.5-4.5-1-5.5.5z"/><path d="M12 8c0-2 1-3.5 3-4.5"/>',
  movimiento: '<circle cx="14" cy="4.5" r="2"/><path d="M8 21l3-6 3 2v4M6 11l3-3h4l2 4 3 1M11 15l1.2-5"/>',
  diente: '<path d="M7.5 3C5 3 4 5 4 7.5c0 3 1 4.5 1.5 7.5.4 3 1.2 6 2.7 6 1.8 0 1.6-5.5 3.8-5.5s2 5.5 3.8 5.5c1.5 0 2.3-3 2.7-6 .5-3 1.5-4.5 1.5-7.5C20 5 19 3 16.5 3c-2 0-3 1-4.5 1S9.5 3 7.5 3z"/>',
  cruz: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7.5v9M7.5 12h9"/>',
  gestacion: '<circle cx="12" cy="4.8" r="2.2"/><path d="M10 21v-5l-2-1 1-5c.4-1.6 1.6-2.5 3-2.5 2 0 3.2 1.6 3.7 3.4.6 2.2-.3 4.6-2.7 5.1V21"/>',
  balanza: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',
  gota: '<path d="M12 3c3.5 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.5 6-11z"/>',
  corazon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M6 12h3l1.5-2.5 2 5 1.5-2.5h4"/>',
  pulmon: '<path d="M12 4v7M12 11c-1.5 0-2.5-1.5-4.5-1.5C5.5 9.5 4 12.5 4 16c0 2.5 1 4 3 4s5-1 5-4.5zM12 11c1.5 0 2.5-1.5 4.5-1.5 2 0 3.5 3 3.5 6.5 0 2.5-1 4-3 4s-5-1-5-4.5z"/>',
  jeringa: '<path d="M18 2l4 4M20 4l-3 3M17 7l-9 9-3-3 9-9zM5 13l-3 3M8 16l-1 1M2 22l3-3M10.5 10.5l1.5 1.5M13 8l1.5 1.5"/>',
  bebe: '<circle cx="12" cy="9" r="5"/><path d="M10 8.5h.01M14 8.5h.01M10.5 11c1 .7 2 .7 3 0M7 21c.5-3 2.5-5 5-5s4.5 2 5 5"/>',
  regla: '<rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>',
  matraz: '<path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7.5 15h9"/>',
  cerebro: '<path d="M12 5a3 3 0 0 0-5.5-1.5A3 3 0 0 0 4 7.5a3 3 0 0 0 0 5 3.5 3.5 0 0 0 3 5.5A3 3 0 0 0 12 19zM12 5a3 3 0 0 1 5.5-1.5A3 3 0 0 1 20 7.5a3 3 0 0 1 0 5 3.5 3.5 0 0 1-3 5.5A3 3 0 0 1 12 19z"/>',
  alerta: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  estomago: '<path d="M9 2v4c0 2-3.5 3-3.5 8a6.5 6.5 0 0 0 6.5 6.5h1a5.5 5.5 0 0 0 5.5-5.5c0-3.5-2.5-4.5-4.5-4.5-1.5 0-2.5 1-3.5.5S10 9 10 7.5V2"/>',
  reloj: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  libro: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
  nota: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M9 12h6M9 16h6"/>',
  conversor: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  grafico: '<path d="M4 19V9M10 19V5M16 19v-7M21 19H3"/>',
  escudo: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  lente: '<circle cx="7" cy="14" r="4"/><circle cx="17" cy="14" r="4"/><path d="M11 14h2M3 14l2-7h3M21 14l-2-7h-3"/>',
  capas: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  tijera: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1L20 20M8.1 15.9L20 4"/>',
  plato: '<circle cx="12" cy="12" r="6"/><path d="M12 2v2M3 12H2M22 12h-1M12 22v-2"/>',
};
const ico = (k, cls) => '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + (ICO[k] || ICO.libro) + '</svg>';

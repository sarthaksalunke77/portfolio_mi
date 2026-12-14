const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});
document.getElementById('year').textContent = new Date().getFullYear();

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const glow = document.querySelector('.cursor-glow');
  const ring = document.querySelector('.cursor-ring');
  const dot = document.querySelector('.cursor-dot');

  if (glow && ring && dot) {
    let mouseX = -999;
    let mouseY = -999;
    let ringX = -999;
    let ringY = -999;
    let visible = false;

    const showCursor = () => {
      if (!visible) {
        visible = true;
        glow.classList.add('cursor-visible');
        ring.classList.add('cursor-visible');
        dot.classList.add('cursor-visible');
      }
    };

    const hideCursor = () => {
      visible = false;
      glow.classList.remove('cursor-visible');
      ring.classList.remove('cursor-visible');
      dot.classList.remove('cursor-visible');
    };

    window.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (ringX < -500) {
        ringX = mouseX;
        ringY = mouseY;
      }
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      glow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      showCursor();

      const interactive = e.target.closest('a, button, .project-card, .skill-card');
      ring.classList.toggle('cursor-active', Boolean(interactive));
    });

    document.addEventListener('mouseleave', hideCursor);
    window.addEventListener('mousedown', () => ring.classList.add('cursor-down'));
    window.addEventListener('mouseup', () => ring.classList.remove('cursor-down'));

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);
  }
}

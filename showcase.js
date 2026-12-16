const gallery = document.querySelector('.studio');
const slides = [...gallery.querySelectorAll('.preview')];
const title = gallery.querySelector('.switcher a');
const number = gallery.querySelector('small');
const buttons = gallery.querySelectorAll('button');
let current = 0;
function advance(direction) {
  const refocus = slides.includes(document.activeElement);
  current = (current + direction + slides.length) % slides.length;
  slides.forEach((slide, index) => {
    slide.dataset.layer = (index - current + slides.length) % slides.length;
    slide.inert = index !== current;
  });
  const active = slides[current];
  title.textContent = active.querySelector('img').alt + ' \u2197';
  title.href = active.href;
  number.textContent = String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
  if(refocus) active.focus({preventScroll:true});
}
buttons[0].onclick = () => advance(-1);
buttons[1].onclick = () => advance(1);
gallery.onkeydown = event => {
  if(event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  advance(event.key === 'ArrowLeft' ? -1 : 1);
};
const deck = gallery.querySelector('.deck');
let start, swiped = false;
deck.onpointerdown = e => {
  if(!e.isPrimary || e.button !== 0) return;
  start = e;
  swiped = false;
  e.target.setPointerCapture(e.pointerId);
};
deck.onpointercancel = () => { start = null; };
deck.onpointerup = e => {
  if(start?.pointerId !== e.pointerId) return;
  const dx = e.clientX-start.clientX;
  if(Math.abs(dx)>38 && Math.abs(dx)>Math.abs(e.clientY-start.clientY)){
    swiped = true;
    advance(dx<0 ? 1 : -1);
  }
  start = null;
};
deck.onclick = e => { if(swiped && e.detail) e.preventDefault(); };
deck.ondragstart = event => event.preventDefault();

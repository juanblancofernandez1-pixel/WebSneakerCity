const imgs = document.querySelectorAll('.slides img');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let idx = 0;
let interval = null;

function show(i){
  imgs.forEach((img, j)=> img.classList.toggle('active', j===i));
}
function nextSlide(){
  idx = (idx + 1) % imgs.length;
  show(idx);
}
function prevSlide(){
  idx = (idx - 1 + imgs.length) % imgs.length;
  show(idx);
}

next.addEventListener('click', ()=>{ nextSlide(); resetAuto(); });
prev.addEventListener('click', ()=>{ prevSlide(); resetAuto(); });

function startAuto(){ interval = setInterval(nextSlide, 5000); }
function resetAuto(){ clearInterval(interval); startAuto(); }

show(idx);
startAuto();
const slides = document.querySelectorAll('.slide');
const next = document.querySelector('.right');
const prev = document.querySelector('.left');

let index = 0;

// Afficher un slide
function showSlide(i){
  slides.forEach(slide => slide.classList.remove('active'));
  slides[i].classList.add('active');
}

// Flèche droite
next.addEventListener('click', () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});

// Flèche gauche
prev.addEventListener('click', () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});


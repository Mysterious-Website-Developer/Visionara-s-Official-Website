// Smooth scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Image carousel
let slideIndex = 0;
const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');

function showSlide() {
  slides.style.transform = translateX(${-slideIndex * 100}%);
}

function nextSlide() {
  slideIndex = (slideIndex + 1) % images.length;
  showSlide();
}

function prevSlide() {
  slideIndex = (slideIndex - 1 + images.length) % images.length;
  showSlide();
}

// FAQ collapse
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(button => {
  button.addEventListener('click', () => {
   const answer = button.nextElementSibling;
   answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
  });
});
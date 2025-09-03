// Fade-in effect on scroll

const sections = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {

  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(sec => {

    const secTop = sec.getBoundingClientRect().top;

    if(secTop < triggerBottom){

      sec.classList.add('show');

    }

  });

});
// main.js - small interactions
document.addEventListener('DOMContentLoaded', function(){
  // highlight current page link
  const navLinks = document.querySelectorAll('.nav-link');
  const path = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a=>{
    const href = a.getAttribute('href');
    if(href===path) a.classList.add('active','fw-bold');
  });

  
  document.querySelectorAll('.img-click').forEach(img => {
    img.addEventListener('click', function () {
      document.getElementById('modalImg').src = this.src;
    });
  });

  // Simple contact form validation (frontend only)
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const message = contactForm.querySelector('#message').value.trim();
      if(!name||!email||!message){
        alert('Please fill all fields before submitting.');
        return;
      }
      // Just show a success message (no backend)
      contactForm.reset();
      alert('Thanks — your message was "sent" (frontend demo).');
    });
  }
});

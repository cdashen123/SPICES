/* =========================================================
   ASHEN CEYLON SPICES - Main JavaScript
   Vanilla JS - no frameworks or libraries
   ========================================================= */

// Wait until the HTML document is fully loaded
document.addEventListener('DOMContentLoaded', function () {

  /* ---------------------------------------------------------
     1. Mobile Navigation (Hamburger Menu)
  --------------------------------------------------------- */
  var hamburger = document.querySelector('.hamburger');
  var navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close the menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ---------------------------------------------------------
     2. Sticky Header Shadow on Scroll
  --------------------------------------------------------- */
  var header = document.querySelector('.header');

  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  /* ---------------------------------------------------------
     3. Scroll Reveal Animations (Intersection Observer)
  --------------------------------------------------------- */
  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback for very old browsers: show everything
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ---------------------------------------------------------
     4. Contact Form -> WhatsApp
        Builds a WhatsApp message from the form fields and
        opens it in a new tab (works on desktop & mobile).
  --------------------------------------------------------- */
  var contactForm = document.querySelector('#contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault(); // Stop the page from reloading

      var name = document.querySelector('#name').value.trim();
      var phone = document.querySelector('#phone').value.trim();
      var message = document.querySelector('#message').value.trim();

      if (!name || !phone || !message) {
        alert('Please fill in all fields before sending.');
        return;
      }

      // Compose the WhatsApp message
      var text =
        'Hello Ashen Ceylon Spices!\n' +
        'My name is ' + name + '.\n' +
        'Phone: ' + phone + '\n' +
        'Message: ' + message;

      // Open WhatsApp with the pre-filled message
      var url = 'https://wa.me/94781918510?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
    });
  }

  /* ---------------------------------------------------------
     5. Auto-update the copyright year in the footer
  --------------------------------------------------------- */
  var yearSpan = document.querySelector('#year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

});

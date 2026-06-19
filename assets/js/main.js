/* main.js - Navigation, active states, initialization */

(function () {
  'use strict';

  /* Set active nav link based on current page path */
  function setActiveNav() {
    var path = window.location.pathname;
    var page = 'home';

    if (path.endsWith('projects.html') || path.endsWith('projects')) {
      page = 'projects';
    } else if (path.endsWith('writing.html') || path.endsWith('writing')) {
      page = 'writing';
    } else if (path.endsWith('contact.html') || path.endsWith('contact')) {
      page = 'contact';
    }

    var links = document.querySelectorAll('.nav-links a');
    links.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('data-page') === page) {
        link.classList.add('active');
      }
    });
  }

  /* Initialize when DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setActiveNav);
  } else {
    setActiveNav();
  }
})();

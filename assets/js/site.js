(function () {
  'use strict';

  // Keep the reader at the same section when switching languages.
  var languageLink = document.querySelector('.language-switch a');
  if (languageLink) {
    var languagePath = languageLink.getAttribute('href');
    var updateLanguageLink = function () {
      languageLink.setAttribute('href', languagePath + window.location.hash);
    };
    updateLanguageLink();
    window.addEventListener('hashchange', updateLanguageLink);
    document.querySelectorAll('#site-nav a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        // The existing smooth-scroll plugin does not update the address hash.
        window.history.replaceState(null, '', link.getAttribute('href'));
        updateLanguageLink();
        var overflowMenu = document.getElementById('navigation-overflow');
        var navigationButton = document.querySelector('#site-nav button');
        if (overflowMenu && navigationButton) {
          overflowMenu.classList.add('hidden');
          navigationButton.classList.remove('close');
          navigationButton.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  var menuButton = document.querySelector('#site-nav button');
  if (menuButton) {
    menuButton.addEventListener('click', function () {
      menuButton.setAttribute('aria-expanded', String(menuButton.classList.contains('close')));
    });
  }
}());

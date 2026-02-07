(function () {
  'use strict';

  function renderGithubLink(githubLink) {
    var container = document.getElementById('github-link-container');
    if (!container || !githubLink) {
      return;
    }

    container.innerHTML =
      '<a href="' + githubLink.href + '" target="_blank">' +
      '<img style="position: absolute; top: 0; right: 0; border: 0;" src="' + githubLink.imageSrc + '" alt="' + githubLink.imageAlt + '" data-canonical-src="' + githubLink.canonicalSrc + '"></a>';
  }

  function renderPromoLink(promoLink) {
    var container = document.getElementById('promo-link-container');
    if (!container || !promoLink) {
      return;
    }

    container.innerHTML =
      promoLink.text +
      ' <a href="' + promoLink.href + '" target="_blank" style="background-color: dodgerblue;">' + promoLink.label + '</a>';
  }

  fetch('/data/login-links.json')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      if (!data || !data.bannerLinks) {
        return;
      }

      renderGithubLink(data.bannerLinks.github);
      renderPromoLink(data.bannerLinks.promo);
    })
    .catch(function () {
      // Skip rendering when links file is unavailable.
    });
})();

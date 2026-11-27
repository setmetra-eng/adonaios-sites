/* Cross-site navigation for the ADOnAIOS triad.
   On Netlify preview (and local files), links stay on this site as paths.
   Once the custom domains are attached and a visitor is on one of them,
   links go to the matching apex domain. */
(function () {
  var production = {
    com: "https://adonaios.com/",
    studio: "https://adonaios.studio/",
    services: "https://adonaios.services/"
  };
  var preview = {
    com: "/",
    studio: "/studio/",
    services: "/services/"
  };
  var host = window.location.hostname;
  var isProduction = /(^|\.)adonaios\.(com|studio|services)$/i.test(host);
  var urls = isProduction ? production : preview;

  document.querySelectorAll("[data-nav]").forEach(function (el) {
    var key = el.getAttribute("data-nav");
    if (urls[key]) {
      el.setAttribute("href", urls[key]);
    }
  });
})();

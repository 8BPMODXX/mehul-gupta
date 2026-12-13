(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Open/closed status (clinic closes 8 PM IST). Edit OPEN_HOUR if the client confirms a start time.
  var OPEN_HOUR = 9, CLOSE_HOUR = 20;
  var el = document.getElementById('open-status');
  if (el) {
    var hour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date()));
    if (hour >= OPEN_HOUR && hour < CLOSE_HOUR) {
      el.textContent = 'Open now · Closes 8 PM';
    } else {
      el.textContent = 'Closed now · Closes 8 PM daily';
      el.style.color = '#8A5A00';
    }
  }
})();

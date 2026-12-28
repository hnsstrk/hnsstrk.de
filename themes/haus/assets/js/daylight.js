// Season and daylight in Bad Münstereifel decide how the site looks, wherever the reader is.
// Runs in the head before the first paint. `?szene=herbst-nacht` shows any other combination.
window.daylight = function () {
  var r = Math.PI / 180, d = Date.now() / 864e5 - 10957.5, g = (357.529 + .98560028 * d) * r, q = 280.459 + .98564736 * d;
  var L = (q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * r, e = 23.439 * r, dec = Math.asin(Math.sin(e) * Math.sin(L));
  var ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), hour = (18.697374558 + 24.06570982441908 * d) * 15 * r + 6.76 * r - ra, lat = 50.55 * r;
  var height = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(hour)) / r;
  var month = +new Intl.DateTimeFormat('en', { timeZone: 'Europe/Berlin', month: 'numeric' }).format(new Date());
  var out = { season: ['winter', 'fruehling', 'sommer', 'herbst'][Math.floor(month % 12 / 3)], theme: height > -.833 ? 'light' : 'dark' };
  var wish = /[?&]szene=(fruehling|sommer|herbst|winter)-(tag|nacht)/.exec(location.search);
  if (wish) out = { season: wish[1], theme: wish[2] === 'tag' ? 'light' : 'dark' };
  // The lamp in the header overrides daylight until the tab is closed
  try { out.theme = !wish && sessionStorage.getItem('haus-theme') || out.theme; } catch (err) {}
  return out;
};
(function () { var now = window.daylight(), set = document.documentElement.dataset; set.theme = now.theme; set.season = now.season; })();

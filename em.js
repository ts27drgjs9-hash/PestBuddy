/* Pest Buddy: email addresses are stored encoded (reversed, then base64) so scrapers cannot read them. */
function em(s){return atob(s).split('').reverse().join('')}
document.querySelectorAll('[data-em]').forEach(function(a){a.setAttribute('href','mailto:'+em(a.getAttribute('data-em')))});
document.querySelectorAll('[data-emt]').forEach(function(s){s.textContent=em(s.getAttribute('data-emt'))});

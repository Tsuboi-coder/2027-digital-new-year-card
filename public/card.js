const $ = selector => document.querySelector(selector);
const settings = window.cardSettings;
const recipient = new URLSearchParams(location.hash.slice(1)).get('to')?.trim() || settings.recipient;
const letters = Array.from(recipient).slice(0, 24);
$('#recipient').textContent = letters.join('');
$('#recipient').style.fontSize = Math.min(8.6, 73 / letters.length) + 'cqw';
$('#address').textContent = settings.address;
$('#greeting').textContent = settings.greeting;
if (settings.handwriting) {
  const ink = $('#ink');
  ink.alt = settings.greeting;
  ink.onload = () => {
    ink.hidden = false;
    $('#greeting').hidden = true;
  };
  ink.src = settings.handwriting;
}
const sheep = new Image();
sheep.alt = '羊';
sheep.onload = () => $('.ram').replaceChildren(sheep);
sheep.src = 'sheep.svg';
const photos = [...document.querySelectorAll('.album img')];
let reverse = false, index = 0, timer;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function advance() {
  index = (index + 1) % photos.length;
  photos.forEach((photo, i) => {
    photo.classList.toggle('active', index === i);
    photo.setAttribute('aria-hidden', String(index !== i));
  });
  $('#count').textContent = '0' + (index + 1) + ' / 02';
}
function schedule() {
  clearInterval(timer);
  $('#play').textContent = playing ? 'Ⅱ' : '▶';
  $('#play').setAttribute('aria-label', playing ? '一時停止' : '再生');
  if (reverse && playing && !document.hidden)
    timer = setInterval(advance, Math.max(2, settings.seconds) * 1000);
}
function flip() {
  reverse = !reverse;
  $('.card').classList.toggle('turned', reverse);
  $('.front').inert = reverse;
  $('.back').inert = !reverse;
  $('#flip span').textContent = reverse ? '宛名面に戻る' : '年賀状をめくる';
  schedule();
}
$('#flip').onclick = flip;
$('.card').onclick = e => { if (!e.target.closest('button')) flip(); };
$('#play').onclick = () => { playing = !playing; schedule(); };
$('#next').onclick = () => { advance(); schedule(); };
document.addEventListener('visibilitychange', schedule);
photos[1].setAttribute('aria-hidden','true');
schedule();

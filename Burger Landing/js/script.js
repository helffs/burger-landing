const burger = document.createElement('div');
burger.classList.add('burger');
burger.innerHTML = '<span></span><span></span><span></span>';
document.querySelector('.header .container').prepend(burger);

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  document.querySelector('.header__nav').classList.toggle('open');
});

const animItems = document.querySelectorAll('.food-list__card, .product__card, .order, .feedback, .download');

function showOnScroll() {
  animItems.forEach(item => {
    const rect = item.getBoundingClientRect();
    const inView = rect.top < window.innerHeight - 100 && rect.bottom > 100;

    if (inView) {
      item.classList.add('visible');   // элемент в зоне видимости — показываем
    } else {
      item.classList.remove('visible'); // вышел из зоны — прячем
    }
  });
}

window.addEventListener('scroll', showOnScroll);
showOnScroll();

const preloader = document.createElement('div');
preloader.classList.add('preloader');
preloader.innerHTML = '<div class="loader"></div>';
document.body.append(preloader);
window.addEventListener('load', () => {
  setTimeout(() => preloader.classList.add('hide'), 800);
});

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  document.querySelector('.welcome').style.backgroundPositionY = `${scrollY * 0.5}px`;
});

const title = document.querySelector('.welcome__title');
const fullText = title.textContent;
title.textContent = '';
let i = 0;
function typeWriter() {
  if (i < fullText.length) {
    title.textContent += fullText.charAt(i);
    i++;
    setTimeout(typeWriter, 60);
  }
}
window.addEventListener('load', typeWriter);

const progressBar = document.createElement('div');
progressBar.classList.add('progress-bar');
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (scrollTop / docHeight) * 100;
  progressBar.style.width = `${scrolled}%`;
});

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    ripple.style.left = e.offsetX + 'px';
    ripple.style.top = e.offsetY + 'px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

let inactivityTimer;
const body = document.body;

function dimPage() {
  body.style.transition = 'opacity 1s ease';
  body.style.opacity = '0.5';
}

function resetDim() {
  body.style.opacity = '1';
  clearTimeout(inactivityTimer);
  inactivityTimer = setTimeout(dimPage, 5000); // 5 секунд бездействия
}

['mousemove', 'keydown', 'scroll', 'click'].forEach(event => {
  window.addEventListener(event, resetDim);
});

resetDim();

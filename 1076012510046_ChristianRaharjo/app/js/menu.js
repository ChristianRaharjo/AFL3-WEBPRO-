const btn = document.getElementById('menuBtn');
const menu = document.getElementById('mobileMenu');
const bar1 = document.getElementById('bar1');
const bar2 = document.getElementById('bar2');
const bar3 = document.getElementById('bar3');
let isOpen = false;

if (btn && menu && bar1 && bar2 && bar3) {
  btn.addEventListener('click', () => {
    isOpen = !isOpen;
    menu.classList.toggle('hidden', !isOpen);
    bar1.style.transform = isOpen ? 'translateY(6.5px) rotate(45deg)' : '';
    bar2.style.opacity = isOpen ? '0' : '1';
    bar3.style.transform = isOpen ? 'translateY(-6.5px) rotate(-45deg)' : '';
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      isOpen = false;
      menu.classList.add('hidden');
      bar1.style.transform = '';
      bar2.style.opacity = '1';
      bar3.style.transform = '';
    });
  });
}

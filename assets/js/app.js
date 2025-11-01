import { Router } from './router.js';

// Inicializa Router
const appRoot = document.querySelector('#app');
const router = new Router(appRoot);
router.start();

// Menu hambúrguer
const menuList = document.querySelector('#menuList');
const btnMenu = document.querySelector('#btnMenu');
btnMenu?.addEventListener('click', ()=>{
  const open = menuList.dataset.open === 'true';
  menuList.dataset.open = (!open).toString();
  btnMenu.setAttribute('aria-expanded', (!open).toString());
});

// Back-to-top
const backToTop = document.querySelector('#backToTop');
window.addEventListener('scroll', ()=>{
  backToTop.style.display = window.scrollY > 300 ? 'grid' : 'none';
});
backToTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

// Impressão
const btnPrint = document.querySelector('#btnPrint');
btnPrint?.addEventListener('click', ()=> window.print());

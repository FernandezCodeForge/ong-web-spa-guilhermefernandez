// Router simples baseado em hash (SPA)
import { templates } from './templates.js';

export class Router{
  constructor(root){
    this.root = root;
    this.routes = {
      '/': templates.home,
      '/projetos': templates.projetos,
      '/doacoes': templates.doacoes,
      '/contato': templates.contato
    };
  }
  currentPath(){
    const hash = location.hash || '#/';
    return hash.replace('#','');
  }
  render(){
    const path = this.currentPath();
    const view = this.routes[path] || templates.notFound;
    this.root.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'view-enter';
    el.innerHTML = view();
    this.root.appendChild(el);
    // move foco para acessibilidade
    this.root.focus({preventScroll:true});
    // Inicializações pós-render (ex.: formulários)
    if(path === '/contato'){
      import('./validators.js').then(({setupContatoForm})=> setupContatoForm());
    }
    if(path === '/doacoes'){
      import('./storage.js').then(({setupDoacoes})=> setupDoacoes());
    }
  }
  start(){
    window.addEventListener('hashchange', ()=> this.render());
    window.addEventListener('load', ()=> this.render());
    this.render();
  }
}

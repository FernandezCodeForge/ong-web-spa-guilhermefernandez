# Entrega III — Interatividade (SPA)

Projeto simples em HTML/CSS/JS com:
- SPA por hash (`#/`, `#/projetos`, `#/doacoes`, `#/contato`);
- Templates em JavaScript;
- Validação de formulários e consistência;
- Persistência local com `localStorage`;
- Menu responsivo, botão “voltar ao topo” e impressão.

## Estrutura
```
/
├─ index.html
├─ assets/
│  ├─ css/style.css
│  └─ js/{app,router,templates,validators,storage}.js
└─ assets/img/
```

## Executar
Abra `index.html`. Caso o navegador bloqueie módulos por `file://`, use um servidor local:
- Python: `python -m http.server 8080` → http://localhost:8080
- Node: `npx serve`


## Prints (exemplo de interações)

![Home](assets/img/prints/print-home.png)
![Doações](assets/img/prints/print-doacoes.png)
![Contato](assets/img/prints/print-contato.png)

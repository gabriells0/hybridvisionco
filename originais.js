/* ===== ORIGINAIS DA HYBRID VISION =====
   Esta lista alimenta a home (index.html) e a página Estúdio (projetos.html).
   youtube = só o código do vídeo (depois de /shorts/ ou de watch?v=). Vazio = aparece "Em breve".
   seguir  = link do botão "Seguir". */
var CANAL='https://www.instagram.com/hybridvision_co/';
var ORIGINAIS=[
  {id:'lacre', titulo:'O Lacre', tipo:'Websérie policial', youtube:'GWXXlcc2ny8', seguir:CANAL,
   texto:'Trama policial criada com IA e direção humana, em episódios verticais.'},
  {id:'saovicente', titulo:'São Vicente 1532', tipo:'Mockumentary · 8 episódios', youtube:'bdttLkf6iWw', seguir:CANAL,
   texto:'A fundação da vila contada como documentário, com personagens históricos que falam como a gente fala hoje.',
   nota:'Obra de ficção, sem vínculo com a Encenação oficial.'},
  {id:'nexo', titulo:'MC Nexo', tipo:'Artista virtual', youtube:'ZWV6AEqoDBU', seguir:'https://www.instagram.com/mc_n3x0/',
   texto:'Um MC criado com IA, com músicas e clipes próprios.'},
  {id:'megusta', titulo:'Megusta', tipo:'Imagens reais + IA', youtube:'bBWXq5vcgnk', seguir:CANAL,
   texto:'Surfe filmado de verdade, com efeitos feitos em IA.'}
];
(function(){
  function el(t,c,x){var e=document.createElement(t); if(c)e.className=c; if(x)e.textContent=x; return e;}
  function capa(id){
    var i=el('img'); i.alt=''; i.loading='lazy'; i.src='https://i.ytimg.com/vi/'+id+'/oardefault.jpg';
    i.onerror=function(){i.onerror=null; i.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';}; return i;
  }
  document.querySelectorAll('[data-originais]').forEach(function(box){
    ORIGINAIS.forEach(function(o){
      var card=el('article','og'), tela=el('div','og-tela'); card.id='original-'+o.id;
      var id=(o.youtube||'').trim();
      function tocar(){
        if(tela.querySelector('iframe')) return;
        var f=el('iframe'); f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&playsinline=1&rel=0&modestbranding=1';
        f.title=o.titulo; f.allow='autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen=true;
        tela.textContent=''; tela.appendChild(f); f.focus();
      }
      if(id){
        var b=el('button','og-play'); b.type='button'; b.setAttribute('aria-label','Assistir '+o.titulo);
        b.appendChild(capa(id)); b.appendChild(el('i')); b.addEventListener('click',tocar); tela.appendChild(b);
      } else {
        var s=el('div','og-breve'); s.appendChild(el('b','',o.titulo)); s.appendChild(el('span','','Em breve')); tela.appendChild(s);
      }
      card.appendChild(tela);
      card.appendChild(el('div','og-tipo',o.tipo)); card.appendChild(el('h3','',o.titulo)); card.appendChild(el('p','',o.texto));
      if(o.nota) card.appendChild(el('p','og-nota',o.nota));
      var ac=el('div','og-ac');
      if(id){var w=el('button','og-ver','Assistir'); w.type='button'; w.setAttribute('aria-label','Assistir '+o.titulo); w.addEventListener('click',function(){tocar(); tela.scrollIntoView({behavior:'smooth',block:'center'});}); ac.appendChild(w);}
      var a=el('a','og-seg','Seguir'); a.href=o.seguir; a.target='_blank'; a.rel='noopener'; a.setAttribute('aria-label','Seguir '+o.titulo); ac.appendChild(a);
      card.appendChild(ac); box.appendChild(card);
    });
  });
})();

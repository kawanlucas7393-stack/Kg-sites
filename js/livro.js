(()=>{
const sec=document.createElement('section');sec.id='livro';
sec.innerHTML='<h2>Nosso livro</h2><select id="indice" aria-label="Índice"></select><div id="pagina" aria-live="polite"></div><button id="ant">Voltar</button> <button id="prox">Avançar</button>';
$('historia').before(sec);
const ir=(txt,id)=>{const b=el('button',txt);b.onclick=()=>$(id).scrollIntoView({behavior:'smooth'});return b};
const capa=()=>{const d=el('div'),canto='<path d="M14 70V26q0-12 12-12h44M24 58q0-34 34-34M24 40q20 4 16-16" fill="none" stroke="url(#ouro)" stroke-width="2.5"/><circle cx="31" cy="31" r="4" fill="#E9A9C9"/>';
const folhas=Array.from({length:22},(_,i)=>'<ellipse cx="150" cy="118" rx="5" ry="11" fill="url(#ouro)" transform="rotate('+(i*360/22)+' 150 190) rotate(35 150 118)"/>').join('');
d.innerHTML='<svg viewBox="0 0 300 420" role="img" aria-label="Nosso Cantinho, Kawan e Sofia"><defs><linearGradient id="ouro" x2="1" y2="1"><stop stop-color="#fff0c4"/><stop offset=".5" stop-color="#D6B77C"/><stop offset="1" stop-color="#9c7a3c"/></linearGradient><radialGradient id="joia" cx=".35" cy=".3"><stop stop-color="#fbe3f0"/><stop offset=".45" stop-color="#d98fc0"/><stop offset="1" stop-color="#542477"/></radialGradient></defs><rect x="6" y="6" width="288" height="408" rx="8" fill="none" stroke="url(#ouro)" stroke-width="3"/><rect x="14" y="14" width="272" height="392" rx="4" fill="none" stroke="url(#ouro)" stroke-dasharray="1 6" stroke-width="2"/>'+[[1,1,0,0],[-1,1,300,0],[1,-1,0,420],[-1,-1,300,420]].map(([a,b,x,y])=>'<g transform="translate('+x+' '+y+') scale('+a+' '+b+')">'+canto+'</g>').join('')+folhas+'<circle cx="150" cy="190" r="56" fill="#202B58" stroke="url(#ouro)" stroke-width="3"/><path d="M150 226C90 188 118 138 150 168c32-30 60 20 0 58Z" fill="url(#joia)" stroke="url(#ouro)" stroke-width="3"/><path d="M122 180q4-18 20-13" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><g font-family="Cormorant Garamond,Georgia,serif" text-anchor="middle" fill="url(#ouro)"><text x="150" y="68" font-size="36" font-weight="600">Nosso</text><text x="150" y="102" font-size="36" font-weight="600">Cantinho</text><text x="150" y="334" font-size="22">Kawan e Sofia</text><text x="150" y="362" font-size="13" font-style="italic">uma história, dois corações</text></g><path d="M100 378h35q15-10 30 0h35" stroke="url(#ouro)" fill="none"/></svg>';return d};
function paginas(){
 const p=t=>el('p',t),carta=[...$('love').children];
 const l=[['Capa',()=>[capa()]],
 ['Uma história que começou',()=>[p('Dois corações que se encontraram e decidiram escrever uma história juntos.')]],
 ['O nosso primeiro encontro',()=>[p('17 de novembro de 2026, às 15:35.'),p('Foi nesse dia que nossos caminhos se cruzaram.')]],
 ['O dia em que começamos a namorar',()=>[p('10 de dezembro de 2026, às 16:35.'),p('O começo oficial de uma história que queremos continuar escrevendo juntos.')]],
 ['Nossa primeira foto',()=>{const f=fotosLivro.find(f=>(f.titulo||'').trim().toLowerCase()==='primeira');let q;
  if(f){q=el('img');q.src=URL_DB+'/storage/v1/object/public/fotos/'+f.imagem_path;q.alt='Nossa primeira foto juntos';q.style.cssText='display:block;width:100%;max-height:20rem;object-fit:contain'}
  else{q=p('Este cantinho está esperando a nossa primeira foto juntos.');q.style.cssText='min-height:12rem;display:grid;place-items:center;text-align:center;border:2px dashed #D6B77C;padding:1rem'}
  const m=el('div');m.style.cssText='background:#fff;padding:10px 10px 4px;box-shadow:0 10px 22px #0004;rotate:-2deg';m.append(q,p('Nós dois'));
  return[m,p('Que a gente sempre lembre de como tudo começou.'),ir('Montar o quebra-cabeça','puzzle')]}],
 ['Nossa linha do tempo',()=>[p('Os marcos do nosso caminho.'),ir('Ver a linha do tempo','historia')]]];
 for(let i=0;i<carta.length;i+=2)l.push(['Nossa carta de amor',()=>carta.slice(i,i+2).map(e=>e.cloneNode(true))]);
 l.push(['Nossas fotografias',()=>[p('As lembranças que vamos guardar.'),ir('Abrir o baú','bau')]],
 ...fotosLivro.filter(f=>(f.titulo||'').trim().toLowerCase()!=='primeira').map(f=>['Nossas fotografias',()=>{const i=el('img');i.src=URL_DB+'/storage/v1/object/public/fotos/'+f.imagem_path;i.alt=f.titulo||'Nossa foto';i.style.cssText='display:block;width:100%;max-height:22rem;object-fit:contain;border:8px solid #fff;box-shadow:0 8px 18px #0004';return[i,p([f.titulo!=='primeira'&&f.titulo,f.texto].filter(Boolean).join(' · '))]}]),
 ['Nossa música',()=>[p('Aliança.'),ir('Ouvir','musica')]],
 ['Cartas para momentos especiais',()=>[p('Uma cartinha para cada momento.'),ir('Escolher um envelope','abra')]],
 ['Uma história ainda sendo escrita',()=>[p('As próximas páginas são nossas.')]]);
 return l}
let fotosLivro=[],n=0,x=null,ocupado=false;
function desenhar(){const l=paginas(),pg=$('pagina');n=Math.max(0,Math.min(n,l.length-1));pg.className=n?'':'capa';
 pg.replaceChildren(...(n?[el('h2',l[n][0])]:[]),...l[n][1](),el('small',n?String(n):''));
 $('indice').replaceChildren(...l.map((c,i)=>new Option(c[0],i)).filter((o,i)=>!i||l[i][0]!==l[i-1][0]));
 const op=[...$('indice').options].filter(o=>+o.value<=n).pop();op.selected=true}
function virar(novo){if(ocupado||novo<0||novo>=paginas().length)return;ocupado=true;$('pagina').classList.add('vira');setTimeout(()=>{n=novo;desenhar();ocupado=false},350)}
$('ant').onclick=()=>virar(n-1);$('prox').onclick=()=>virar(n+1);$('indice').onchange=e=>virar(+e.target.value);
$('pagina').onpointerdown=e=>x=e.clientX;
$('pagina').onpointerup=e=>{if(x===null||e.target.closest('button'))return;const d=e.clientX-x;x=null;if(Math.abs(d)>50)virar(n+(d<0?1:-1));else{const r=$('pagina').getBoundingClientRect();virar(n+(e.clientX>r.left+r.width/2?1:-1))}};
desenhar();
fetch(URL_DB+'/rest/v1/itens?secao=eq.foto&imagem_path=not.is.null&select=*&order=data,criado_em',{headers:{apikey:KEY}}).then(r=>r.ok?r.json():[]).then(l=>{fotosLivro=l;desenhar()}).catch(console.warn);
})();

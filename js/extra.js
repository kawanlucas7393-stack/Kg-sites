(()=>{
const card=(id,t)=>{let c=document.querySelector('#'+id+' .card');if(!c){const s=el('section');s.id=id;c=el('div','','card');s.append(el('h2',t),c);$('fim')?$('fim').closest('section')?.before(s):0;if(!s.isConnected)document.querySelector('footer').before(s)}c.replaceChildren();return c};
const bt=(t,f)=>{const b=el('button',t);b.onclick=()=>f(b);return b};
const br=d=>d.split('-').reverse().join('/');
// player
const mu=document.querySelector('#musica .card');const pl=el('div');pl.id='player';pl.innerHTML='<div id="disco"></div><div id="ytp"></div><p id="estado" role="status">Toque para começar</p><input id="barra" type="range" max="100" value="0" aria-label="Progresso"><label>Volume<input id="vol" type="range" max="100" value="70"></label>';
const b0=$('tocar');mu.prepend(pl);let yt,pronto=false;
const api=document.createElement('script');api.src='https://www.youtube.com/iframe_api';api.onerror=()=>$('estado').textContent='Não foi possível carregar o player.';
b0.onclick=()=>{if(yt){if(pronto)yt.getPlayerState()==1?yt.pauseVideo():yt.playVideo();return}$('estado').textContent='Carregando…';
window.onYouTubeIframeAPIReady=()=>{yt=new YT.Player('ytp',{videoId:b0.dataset.v||'QtKQfNIl69o',playerVars:{playsinline:1},events:{onReady:()=>{pronto=true;yt.setVolume($('vol').value);yt.playVideo()},onError:()=>$('estado').textContent='Este vídeo não pôde tocar aqui.',onStateChange:e=>{const on=e.data==1;$('disco').className=on?'on':'';$('estado').textContent=on?'Tocando':'Pausado';b0.textContent=on?'Pausar':'Ouvir nossa música, meu amor'}}})};document.head.append(api)};
$('vol').oninput=e=>pronto&&yt.setVolume(e.target.value);$('barra').oninput=e=>pronto&&yt.seekTo(yt.getDuration()*e.target.value/100,true);
setInterval(()=>{if(pronto&&yt.getDuration())$('barra').value=yt.getCurrentTime()/yt.getDuration()*100},1000);
// caça ao tesouro
const tc=card('tesouro','Caça ao tesouro'),pistas=[['historia','Onde os nossos dias viram uma linha.'],['musica','Onde a nossa canção gira.'],['bau','Onde as fotos descansam.'],['contadores','Onde o tempo não para de contar.']];let k=-1;const tp=el('p');
tc.append(tp,bt('Começar',b=>{b.remove();k=0;tp.textContent='Pista 1: '+pistas[0][1]+' Toque no título de lá.'}));
pistas.forEach(([id],n)=>$(id).querySelector('h2').addEventListener('click',()=>{if(n!==k)return;k++;tp.textContent=k<4?'Pista '+(k+1)+': '+pistas[k][1]:'Tesouro encontrado: o meu amor é todo seu, minha princesa.';if(k==4)burst();tc.parentNode.scrollIntoView()}));
// quebra-cabeça de coração
const cc=card('cora','Monte nosso coração'),g=el('div'),cm=el('p','Toque em duas peças para trocar.');g.id='coracao';let p=[...Array(9).keys()].reverse(),s=null;
const des=()=>{g.replaceChildren(...p.map((v,i)=>{const b=bt('',()=>{if(p.every((v,i)=>v==i))return;if(s===null)s=i;else{[p[s],p[i]]=[p[i],p[s]];s=null}des()});b.className=s===i?'sel':'';b.setAttribute('aria-label','Peça '+(v+1));b.innerHTML='<svg viewBox="'+(v%3*100)+' '+((v/3|0)*100)+' 100 100"><rect width="300" height="300" fill="#392052"/><path d="M150 285C-90 135 60-60 150 75c90-135 240 60 0 210Z" fill="#E9A9C9" stroke="#D6B77C" stroke-width="8"/><path d="M40 90q90 90 230 20M70 190q80 20 170-10" stroke="#8061B5" stroke-width="9" fill="none"/></svg>';return b}));if(p.every((v,i)=>v==i)){cm.textContent='Coração completo, como o meu quando estou com você.';burst()}};cc.append(cm,g);des();
// garra
const mc=card('garra-jogo','Máquina de presentes'),maq=el('div','','maq'),vidro=el('div','','vidro'),gm=el('p','Posicione a garra em cima de um presente e desça.');
const cabo=el('i','','cabo'),pinca=el('i','','pinca');pinca.innerHTML='<svg viewBox="0 0 70 60" aria-hidden="true"><rect x="23" width="24" height="16" rx="5" fill="url(#metal)"/><defs><linearGradient id="metal" x2="1"><stop stop-color="#8d6f36"/><stop offset=".45" stop-color="#fff3cf"/><stop offset="1" stop-color="#b08d4b"/></linearGradient></defs><g fill="none" stroke="url(#metal)" stroke-width="6" stroke-linecap="round"><path class="de" d="M28 14Q4 28 14 52l7-4"/><path class="dd" d="M42 14Q66 28 56 52l-7-4"/></g><circle cx="35" cy="14" r="6" fill="#E9A9C9" stroke="#fff3cf"/></svg>';cabo.append(pinca);
const cores=[['#f6b7d6','#c9679c','#a94f83'],['#b9cdf5','#7299D8','#4f6fae'],['#d9c8f7','#8061B5','#5e4390']],pos=[18,50,82];
const caixas=cores.map(([t,f,l],i)=>{const c=el('i','','caixa');c.style.left=pos[i]+'%';c.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 24h40v36H6Z" fill="'+f+'"/><path d="M46 24l12-9v35L46 60Z" fill="'+l+'"/><path d="M6 24l12-9h40l-12 9Z" fill="'+t+'"/><path d="M21 24h10v36H21ZM21 24l12-9h10l-12 9ZM6 38h40v7H6Z" fill="#D6B77C"/><path d="M32 19C16 2 8 18 32 19c8-20 30-8 0 0Z" fill="#fff0c4" stroke="#b08d4b" stroke-width="2"/></svg>';return c});
vidro.append(el('i','','trilho'),cabo,...caixas);maq.append(el('div','Presentes do coração','letreiro'),vidro);
let x=50,oc=false;const mv=d=>{if(oc)return;x=Math.max(12,Math.min(88,x+d));cabo.style.left=x+'%'};mv(0);
const espera=t=>new Promise(r=>setTimeout(r,t));
const descer=async()=>{if(oc)return;oc=true;gm.textContent='Descendo…';cabo.classList.add('desce');await espera(1100);
const n=pos.findIndex(q=>Math.abs(q-x)<=8);pinca.classList.add('fecha');await espera(400);
if(n>=0)pinca.append(caixas[n]);cabo.classList.remove('desce');await espera(1100);
gm.textContent=n<0?'Quase! Tente de novo.':['Você pegou um abraço demorado.','Você pegou um elogio caprichado.','Você pegou um passeio à sua escolha.'][n];if(n>=0){burst();await espera(1600);vidro.append(caixas[n])}pinca.classList.remove('fecha');oc=false};
const painel=el('div','','painel');painel.append(bt('◀',()=>mv(-8)),bt('Pegar',descer),bt('▶',()=>mv(8)));painel.firstChild.setAttribute('aria-label','Esquerda');painel.lastChild.setAttribute('aria-label','Direita');maq.append(painel);mc.append(maq,gm);
// desenhos, calendário, máquina do tempo, cápsula
const base=[{data:'2026-11-17',titulo:'Nosso primeiro encontro'},{data:'2026-12-10',titulo:'Começamos a namorar'}];
function desenho(id,t,itens,flor){const c=card(id,t),msg=el('p','Toque para lembrar.'),NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');const alt=Math.ceil(itens.length/3)*110+20;svg.setAttribute('viewBox','0 0 300 '+alt);svg.classList.add('desenho');
const xy=itens.map((_,i)=>[55+i%3*95,65+(i/3|0)*110+(i%2)*20]);
let h=flor?'':'<polyline fill="none" stroke="#C6B3ED" points="'+xy.join(' ')+'"/>';
xy.forEach(([a,b],i)=>{h+='<g tabindex="0" data-i="'+i+'" transform="translate('+a+' '+b+')">'+(flor?'<path d="M0 8q-8 25 0 45M0 35q18-18 24-4-8 14-24 4" stroke="#8fc9a8" stroke-width="3" fill="#8fc9a8"/>'+[0,60,120,180,240,300].map(r=>'<ellipse cy="-14" rx="9" ry="15" transform="rotate('+r+')" fill="'+(i%2?'#C6B3ED':'#E9A9C9')+'"/>').join('')+'<circle r="8" fill="#D6B77C"/>':'<path d="m0-18 5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#D6B77C"/>')+'</g>'});svg.innerHTML=h;
svg.onclick=e=>{const g=e.target.closest('g');if(g){const y=itens[g.dataset.i];msg.textContent=[y.data&&br(y.data),y.titulo,y.texto].filter(Boolean).join(' · ')}};c.append(svg,msg)}
function montar(l){const datas=[...base,...l.filter(y=>y.secao=='data'&&y.data)];
desenho('jardim','Nosso jardim',[...base,...l.filter(y=>y.secao=='jardim')],true);desenho('constelacao','Nossa constelação',[...base,...l.filter(y=>y.secao=='estrela')],false);
const cal=card('calendario','Datas especiais'),h=new Date();let ano=h.getFullYear(),mes=h.getMonth();const tit=el('p'),gr=el('div','','cal'),ev=el('p');
const draw=()=>{const d=new Date(ano,mes,1);ano=d.getFullYear();mes=d.getMonth();tit.textContent=d.toLocaleDateString('pt-BR',{month:'long',year:'numeric'});gr.replaceChildren(...['D','S','T','Q','Q','S','S'].map(t=>el('small',t)),...Array(d.getDay()).fill().map(()=>el('span')),...Array.from({length:new Date(ano,mes+1,0).getDate()},(_,i)=>{const iso=ano+'-'+String(mes+1).padStart(2,'0')+'-'+String(i+1).padStart(2,'0'),a=datas.filter(y=>y.data==iso);const c=el(a.length?'b':'span',String(i+1));if(a.length)c.onclick=()=>ev.textContent=a.map(y=>y.titulo).join(', ');return c}))};
const prox=new Date(h.getFullYear(),h.getMonth()+(h.getDate()>10?1:0),10),dias=Math.round((prox-new Date(h.toDateString()))/864e5);
cal.append(tit,gr,ev,bt('Mês anterior',()=>{mes--;draw()}),bt('Próximo mês',()=>{mes++;draw()}),el('p',dias?'Faltam '+dias+' dias para o próximo dia 10.':'Hoje é dia 10, nosso dia!'));draw();
const tm=card('maquina','Máquina do tempo'),tudo=[...base,...l.filter(y=>y.data&&!['data','capsula','linha_do_tempo'].includes(y.secao))],sel=el('select'),out=el('div');sel.setAttribute('aria-label','Mês');
[...new Set(tudo.map(y=>y.data.slice(0,7)))].sort().forEach(m=>sel.add(new Option(br(m),m)));sel.onchange=()=>out.replaceChildren(...tudo.filter(y=>y.data.startsWith(sel.value)).map(y=>el('p',br(y.data)+' · '+(y.titulo||y.texto||''))));tm.append(sel,out);sel.onchange();
const so=l.filter(y=>y.secao=='sonho');if(so.length){const c=card('sonhos','Nossos sonhos');so.forEach(y=>c.append(el('p',(y.extra?.feito?'Realizado: ':'Sonho: ')+[y.titulo,y.texto].filter(Boolean).join(' · '))))}}
const get=u=>fetch(URL_DB+'/rest/v1/'+u,{headers:{apikey:KEY}}).then(r=>{if(!r.ok)throw r.status;return r.json()});
montar([]);get('itens?select=*&order=data,criado_em').then(montar).catch(console.warn);
get('rpc/datas_capsula').then(l=>{if(!l.length)return;const c=$('capsula').querySelector('.card'),p=el('p');c.append(p);const t=()=>{const s=Math.max(0,(new Date(l[0])-Date.now())/1000|0);p.textContent='Próxima mensagem em '+(s/86400|0)+'d '+((s/3600|0)%24)+'h '+((s/60|0)%60)+'min '+s%60+'s'};t();setInterval(t,1000)}).catch(console.warn);
// conquistas
const co=card('conquistas','Conquistas'),lista=[['Coração completo','#cora','Coração completo'],['Tesouro encontrado','#tesouro','Tesouro encontrado'],['Estrelas coletadas','#estrelas','Todas as estrelas'],['Memória vencida','#memoria','encontrou todos'],['Quiz concluído','#quiz','Você acertou'],['Primeira carta','#abra','']];
let tem=[];try{tem=JSON.parse(localStorage.conq||'[]')}catch(e){}
const ver=()=>{for(const[n,q,t]of lista){const e=document.querySelector(q);if(e&&!tem.includes(n)&&(t?e.textContent.includes(t):e.querySelector('details[open]'))){tem.push(n);try{localStorage.conq=JSON.stringify(tem)}catch(e){}}}co.replaceChildren(...lista.map(([n])=>el('p',(tem.includes(n)?'Conquistada: ':'Bloqueada: ')+n)))};ver();setInterval(ver,2000);
document.querySelector('footer').before($('fim'));
})();

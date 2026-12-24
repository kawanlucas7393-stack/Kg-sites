(()=>{
const secao=(id,titulo)=>{const s=el('section');s.id=id;const c=el('div','','card');s.append(el('h2',titulo),c);document.querySelector('footer').before(s);return c};
const bt=(t,f)=>{const b=el('button',t);b.onclick=()=>f(b);return b};
const sorte=a=>a[Math.random()*a.length|0];
const msgs=['Seu sorriso deixa meus dias melhores.','Você é a minha pessoa especial.','Adoro o seu jeitinho.','Quero construir meu futuro ao seu lado.','Você merece ser lembrada todos os dias do quanto é amada.','Eu escolheria conhecer você de novo.','Quero continuar criando lembranças com você.','Sua presença muda o meu dia.','Com você, quero crescer.','Quero rir de coisas bobas ao seu lado.','Você ganhou um lugar no meu coração.','Quero continuar sendo a sua escolha.'];
// motivos
let i=0;const m=secao('motivos','Motivos para escolher você'),mt=el('p','Toque para revelar.');m.append(mt,bt('Próximo motivo',()=>{mt.textContent=(i%msgs.length+1)+'. '+msgs[i%msgs.length];i++}));
// memória
const formas=['M12 21C-4 11 4-2 12 6c8-8 16 5 0 15Z','m12 2 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z','M16 2a10 10 0 1 0 6 16A9 9 0 0 1 16 2Z','M12 2 22 12 12 22 2 12Z','M12 2a10 10 0 1 0 .1 0Zm0 5a5 5 0 1 1-.1 0Z','M12 2c4 0 4 6 2 8 2-2 8-2 8 2s-6 4-8 2c2 2 2 8-2 8s-4-6-2-8c-2 2-8 2-8-2s6-4 8-2c-2-2-2-8 2-8Z'];
const mem=secao('memoria','Jogo da memória'),info=el('p'),grade=el('div','','g');
function novo(){let a=null,trava=false,t=0,ok=0;info.textContent='Encontre os 6 pares.';
grade.replaceChildren(...[...formas,...formas].map((f,n)=>[n%6,Math.random()]).sort((x,y)=>x[1]-y[1]).map(([k])=>{const b=el('button');b.setAttribute('aria-label','Carta');b.onclick=()=>{if(trava||b.innerHTML)return;b.innerHTML='<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+formas[k]+'"/></svg>';if(!a){a={b,k};return}t++;if(a.k===k){ok++;a=null}else{trava=true;const o=a.b;a=null;setTimeout(()=>{o.innerHTML=b.innerHTML='';trava=false},800)}info.textContent=ok<6?'Tentativas: '+t+' · Pares: '+ok:'Você encontrou todos em '+t+' tentativas, minha linda!';if(ok==6)burst()};return b}))}
mem.append(info,grade,bt('Jogar de novo',novo));novo();
// roleta
const r=secao('roleta','Roleta de surpresas'),roda=el('div'),res=el('p'),op=['Mensagem: eu escolho você.','Elogio: você é maravilhosa.','Desafio: me mande um áudio dizendo do que gosta em nós.','Lembrança: conte o que sentiu no nosso primeiro encontro.','Presente: vale um abraço demorado.','Surpresa: vale um passeio escolhido por você.'];roda.id='roda';let giro=0;
r.append(el('p','▼'),roda,bt('Girar',b=>{b.disabled=true;const k=Math.random()*6|0;giro+=1800+((330-k*60-giro%360+360)%360);roda.style.transform='rotate('+giro+'deg)';res.textContent='';setTimeout(()=>{res.textContent=op[k];b.disabled=false},3100)}),res);
// raspe
const rp=secao('raspe','Raspe e descubra'),box=el('div',sorte(msgs)),cv=el('canvas');box.id='rasp';box.append(cv);rp.append(box);cv.width=300;cv.height=100;const x=cv.getContext('2d');x.fillStyle='#8061B5';x.fillRect(0,0,300,100);x.fillStyle='#F8F3FA';x.textAlign='center';x.font='20px serif';x.fillText('Raspe aqui',150,56);x.globalCompositeOperation='destination-out';
cv.onpointermove=cv.onpointerdown=e=>{if(!e.buttons)return;const q=cv.getBoundingClientRect();x.beginPath();x.arc((e.clientX-q.left)*300/q.width,(e.clientY-q.top)*100/q.height,18,0,7);x.fill()};
// portas, biscoito, escolha, presente
const unico=(id,titulo,nomes,textos)=>{const c=secao(id,titulo),p=el('p');c.append(...nomes.map((n,k)=>bt(n,()=>{p.textContent=textos?textos[k]:sorte(msgs);burst()})),p)};
unico('portas','As três portas mágicas',['Porta lilás','Porta rosa','Porta azul'],['Atrás desta porta: um carinho guardado para você.','Atrás desta porta: vale escolher o nosso próximo filme.','Atrás desta porta: um sonho para planejarmos juntos.']);
unico('biscoito','Biscoito da sorte',['Abrir o biscoito']);
unico('escolha','Escolha uma surpresa',['Um carinho','Um desafio'],['Meu abraço está reservado para você.','Me conte um sonho que ainda não me contou.']);
unico('presente','Presente surpresa',['Abrir o presente'],['Minha princesa, o presente é este lugar, feito para guardar a nossa história.']);
// estrelas
const es=secao('estrelas','Colete as estrelas'),ceu=el('div','','ceu'),pe=el('p','0 de 8');let q=0;
[[12,15],[70,10],[40,32],[82,45],[18,55],[55,62],[75,80],[30,82]].forEach(([a,b],k)=>{const s=bt('',s=>{s.hidden=true;q++;pe.textContent=q<8?q+' de 8: '+msgs[k]:'Todas as estrelas são suas, meu amor. E o meu coração também.';if(q==8)burst()});s.setAttribute('aria-label','Estrela');s.style.cssText='left:'+a+'%;top:'+b+'%';ceu.append(s)});es.append(ceu,pe);
// corações escondidos
const ph=secao('caca','Corações escondidos'),pt=el('p','Há 5 corações escondidos pelo site.');ph.append(pt);let h=0;
['contadores','historia','musica','carta','bau'].forEach(id=>{const b=bt('',b=>{b.remove();h++;pt.textContent=h<5?h+' de 5 encontrados':'Você encontrou todos os corações, minha princesa. Mas existe um que nunca esteve escondido: o meu, que é todinho seu.';burst()});b.className='oculto';b.setAttribute('aria-label','Coração escondido');$(id).append(b)});
// quiz
const qz=secao('quiz','Quanto você conhece nossa história?'),Q=[['Quando nos conhecemos?',['17/11/2026','10/12/2026','17/12/2026'],0],['Quando começamos a namorar?',['10/11/2026','10/12/2026','17/11/2026'],1],['Qual é a nossa música?',['Promessa','Aliança','Infinito'],1],['Qual é o nome deste lugar?',['Nosso Jardim','Nosso Céu','Nosso Cantinho'],2]];
function quiz(n=0,p=0){if(n==Q.length){qz.replaceChildren(el('p','Você acertou '+p+' de '+n+'. O que vale mesmo é viver essa história com você.'),bt('Refazer',()=>quiz()));return}const[t,o,c]=Q[n];qz.replaceChildren(el('p',t),...o.map((a,k)=>bt(a,()=>quiz(n+1,p+(k==c)))))}quiz();
// conteúdo do painel
const areas={sonho:secao('sonhos','Nossos sonhos'),data:secao('calendario','Datas especiais'),jardim:secao('jardim','Nosso jardim'),estrela:secao('constelacao','Nossa constelação'),capsula:secao('capsula','Mensagem para o futuro')};
for(const k in areas)areas[k].append(el('p','Este espaço está esperando a primeira lembrança.'));
fetch(URL_DB+'/rest/v1/itens?select=*&order=data,criado_em',{headers:{apikey:KEY}}).then(r=>r.ok?r.json():[]).then(l=>{msgs.push(...l.filter(y=>y.secao=='motivo'&&y.texto).map(y=>y.texto));for(const k in areas){const it=l.filter(y=>y.secao==k);if(it.length)areas[k].replaceChildren(...it.map(y=>{const d=el('details');d.append(el('summary',[y.data&&y.data.split('-').reverse().join('/'),y.titulo].filter(Boolean).join(' · ')||'Lembrança'),el('p',y.texto||''));return d}))}}).catch(console.warn);
const fim=secao('fim','Continua…');fim.append(el('p','Esta página ainda não acabou, minha vida. Os próximos capítulos a gente escreve juntos.'));
const n=el('a','Brincadeiras');n.href='#memoria';document.querySelector('nav').append(n);
})();

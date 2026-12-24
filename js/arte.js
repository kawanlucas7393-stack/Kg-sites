(()=>{
const svg=(c,cls='arte')=>'<svg class="'+cls+'" viewBox="0 0 140 100" aria-hidden="true">'+c+'</svg>';
const O='#D6B77C',R='#E9A9C9',L='#C6B3ED',P='#8061B5',A='#7299D8';
const coracao=(f,x=70,y=50,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 34C-62-6-22-50 0-18 22-50 62-6 0 34Z" fill="'+f+'" stroke="'+O+'" stroke-width="2"/><path d="M-28-12q4-16 18-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></g>';
const rosa=(x,y,f)=>'<g transform="translate('+x+' '+y+')"><path d="M0 10q-4 25 4 40" stroke="#7fae93" stroke-width="3" fill="none"/><circle r="18" fill="'+f+'"/><path d="M-12 0q12-18 24 0-12 14-24 0M-6 1q6-9 12 0-6 7-12 0" fill="none" stroke="#fff" stroke-width="2"/></g>';
const lavanda=x=>'<path d="M'+x+' 98V35" stroke="#7fae93" stroke-width="2"/>'+[35,45,55,65].map(y=>'<ellipse cx="'+(x-5)+'" cy="'+y+'" rx="4" ry="7" fill="'+P+'"/><ellipse cx="'+(x+5)+'" cy="'+(y+4)+'" rx="4" ry="7" fill="'+L+'"/>').join('');
const estrela=(x,y,s)=>'<path transform="translate('+x+' '+y+') scale('+s+')" d="M0-10 3-3 10 0 3 3 0 10-3 3-10 0-3-3Z" fill="'+O+'"/>';
const lua='<path d="M80 12a40 40 0 1 0 28 62A34 34 0 0 1 80 12Z" fill="'+L+'"/>'+estrela(105,30,1)+estrela(30,25,.7)+estrela(115,62,.6);
const flores=lavanda(30)+rosa(70,38,R)+lavanda(112);
const presente='<rect x="38" y="42" width="64" height="52" rx="5" fill="'+P+'"/><rect x="32" y="32" width="76" height="16" rx="4" fill="'+L+'"/><path d="M70 32v62M70 32C40 30 45 2 70 30c25-28 30 0 0 2" stroke="'+O+'" stroke-width="6" fill="none"/>';
const cristal='<path d="M70 92 28 42 48 14h44l20 28Z" fill="'+A+'" stroke="'+O+'" stroke-width="2"/><path d="M28 42h84M48 14l8 28 14 50 14-50 8-28M56 42l14-28 14 28" stroke="#fff" fill="none" opacity=".6"/>';
const envelope='<rect x="25" y="25" width="90" height="62" rx="5" fill="#F8F3FA" stroke="'+O+'" stroke-width="2"/><path d="M25 28 70 62l45-34" fill="none" stroke="'+O+'" stroke-width="2"/>'+coracao(P,70,62,.3);
const mapa={contadores:'<circle cx="70" cy="50" r="42" fill="#392052" stroke="'+O+'" stroke-width="4"/><path d="M70 22v28l20 14" stroke="'+R+'" stroke-width="4" fill="none" stroke-linecap="round"/>'+estrela(20,20,.8)+estrela(122,75,.8),
historia:'<path d="M5 85C40 85 35 20 70 45s35-30 65-30" stroke="'+O+'" stroke-width="3" stroke-dasharray="2 7" fill="none"/>'+coracao(R,22,76,.35)+coracao(P,118,24,.35),
livro:lua,musica:coracao(P)+estrela(20,30,1)+estrela(120,66,1),carta:envelope,abra:envelope,puzzle:coracao('#fff8'),bau:coracao(R,55,50,.8)+coracao(L,95,55,.6),jardim:flores,constelacao:lua,estrelas:lua,sonhos:cristal,maquina:cristal,calendario:flores,capsula:cristal,presente:presente,'garra-jogo':presente,cora:coracao(R),motivos:flores,memoria:cristal,quiz:lua,portas:flores,fim:coracao(P)+estrela(25,75,1)+estrela(112,20,1.3)};
for(const id in mapa){const s=document.getElementById(id);if(s)s.insertAdjacentHTML('afterbegin',svg(mapa[id]))}
document.querySelector('#site>section').insertAdjacentHTML('afterbegin',svg(lua.replace(/<path d="M80[^>]*>/,'')+coracao('#8061B5',70,52,1.15),'arte'));
document.querySelectorAll('#site>section').forEach(s=>s.insertAdjacentHTML('beforeend','<svg class="divisa" viewBox="0 0 200 20" aria-hidden="true"><path d="M0 10h80q10-12 20 0-10 12-20 0M200 10h-80q-10-12-20 0 10 12 20 0" fill="none" stroke="'+O+'"/><circle cx="100" cy="10" r="3" fill="'+R+'"/></svg>'));
if('IntersectionObserver' in window){const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vista');o.unobserve(e.target)}}),{threshold:.05});document.querySelectorAll('#site .card').forEach(c=>{c.classList.add('revela');o.observe(c)})}
[0,9].forEach((d,i)=>{const b=document.createElement('div');b.innerHTML='<svg class="voa" viewBox="0 0 40 32" aria-hidden="true"><path d="M20 16C4-6-4 14 18 18 2 24 14 36 20 20 26 36 38 24 22 18 44 14 36-6 20 16Z" fill="'+(i?A:R)+'" opacity=".85"/></svg>';b.firstChild.style.animationDelay=d+'s';document.body.append(b.firstChild)});
})();
(()=>{
const d='M50 88C-28 40 18-12 50 24 82-12 128 40 50 88Z';
const camadas=Array.from({length:14},(_,i)=>'<svg viewBox="0 0 100 100" style="transform:translateZ('+(i-7)*2+'px)"><path d="'+d+'" fill="'+(i<13?'hsl(272 50% '+(24+i*2)+'%)':'url(#perola)')+'"/>'+(i<13?'':'<path d="M22 36q4-15 19-14" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>')+'</svg>').join('');
const topo=document.querySelector('#site>section');topo.querySelector('.arte')?.remove();
topo.insertAdjacentHTML('afterbegin','<div class="palco" aria-hidden="true"><svg width="0" height="0"><radialGradient id="perola" cx=".35" cy=".3"><stop stop-color="#fbe3f0"/><stop offset=".5" stop-color="#c597e0"/><stop offset="1" stop-color="#6a3296"/></radialGradient></svg><div class="coracao3d">'+camadas+'</div></div>');
const s=document.getElementById('presente');if(s){s.querySelector('.arte')?.remove();const c=document.createElement('div');c.className='cubo';c.innerHTML='<i></i><i></i><i></i><i></i><b></b>';s.querySelector('.card').prepend(c);s.querySelector('button').addEventListener('click',()=>c.classList.add('aberto'))}
})();
(()=>{
const b=document.getElementById('biscoito');if(b){b.querySelector('.arte')?.remove();
const metade=(c,x)=>'<g class="'+c+'"><path d="M118 42C'+(x<0?'70 20 18 48 22 96c2 28 40 40 62 24 16-12 14-30 34-38Z':'170 20 222 48 218 96c-2 28-40 40-62 24-16-12-14-30-34-38Z')+'" transform="translate('+x+' 0)" fill="url(#massa)" stroke="#a56a2a" stroke-width="2"/><path d="'+(x<0?'M40 80q10-36 56-36':'M200 80q-10-36-56-36')+'" stroke="#fff1cf" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/></g>';
const s='<svg class="doce" viewBox="0 0 240 150" aria-hidden="true"><defs><radialGradient id="massa" cx=".4" cy=".25" r=".9"><stop stop-color="#ffe3a8"/><stop offset=".55" stop-color="#e3a752"/><stop offset="1" stop-color="#a9652a"/></radialGradient></defs><g class="tira"><rect x="62" y="72" width="116" height="24" fill="#F8F3FA" stroke="#D6B77C" transform="rotate(-4 120 84)"/><text x="120" y="88" text-anchor="middle" font-size="11" fill="#542477" transform="rotate(-4 120 84)">para minha princesa</text></g>'+metade('e',-1)+metade('d',1)+'</svg>';
const c=b.querySelector('.card');c.insertAdjacentHTML('afterbegin',s);const d=c.querySelector('.doce'),bt=c.querySelector('button');bt.addEventListener('click',()=>d.classList.add('aberto'));d.onclick=()=>bt.click()}
const t=document.querySelector('.cubo b');if(t)t.parentNode.querySelector('b').insertAdjacentHTML('beforeend','<svg viewBox="0 0 100 100"><g fill="#F6DCE9" stroke="#D6B77C" stroke-width="3"><path d="M50 50C20 10 2 42 50 50ZM50 50c30-40 48-8 0 0ZM50 50C10 62 30 92 50 50ZM50 50c40 12 20 42 0 0Z"/><circle cx="50" cy="50" r="8"/></g></svg>');
})();
(()=>{
const parado=()=>document.body.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const criar=(classe,estilo,ms)=>{if(parado())return;const e=document.createElement('i');e.className=classe;e.style.cssText=estilo;document.body.append(e);setTimeout(()=>e.remove(),ms)};
addEventListener('pointerdown',e=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;criar('faisca','left:'+e.clientX+'px;top:'+e.clientY+'px;--x:'+Math.cos(a)*40+'px;--y:'+Math.sin(a)*40+'px',800)}});
setInterval(()=>criar('cadente','top:'+Math.random()*50+'%',1700),6000);
setInterval(()=>criar('petala','left:'+Math.random()*95+'%',11000),1800);
})();

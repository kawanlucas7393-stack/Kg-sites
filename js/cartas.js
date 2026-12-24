(()=>{
const c=[
['sentir saudade','Minha vida, saudade é o coração pedindo mais um pouco de nós. Respira e me chama: quero saber do seu dia.'],
['precisar sorrir','Minha linda, pensa na coisa mais boba que já te fez rir hoje. Se não teve nenhuma, me cobra uma piada ruim.'],
['quiser lembrar do nosso começo','17 de novembro nos encontramos; 10 de dezembro começamos a namorar. E ainda temos tanta página pela frente.'],
['estiver com um dia difícil','Meu amor, você não precisa resolver tudo agora. Descansa um pouco e me deixa ficar ao seu lado.'],
['quiser se sentir especial','Minha perfeita, este lugar inteiro foi pensado para uma única pessoa. É você.'],
['quiser lembrar o quanto é amada','Você é amada nos dias bonitos e também nos confusos. Meu carinho não depende de você estar bem o tempo todo.'],
['estivermos longe','A distância muda onde a gente está, não quem eu escolho. Guarda um abraço meu para o reencontro.'],
['quiser sonhar com nosso futuro','Imagina uma casa com a nossa cara, fotos na parede e a nossa música tocando. Quero construir isso com calma, ao seu lado.'],
['precisar de carinho','Minha neném, fecha os olhos e imagina meu abraço. Depois vem pedir o de verdade.'],
['quiser recordar nossos momentos','Abre o baú de fotos e a linha do tempo. E quando faltar alguma lembrança, vamos criar outra.'],
['quiser imaginar nossa história daqui a alguns anos','Quero olhar para trás com você e dizer que a gente cresceu junto, aprendeu junto e continuou se escolhendo.'],
['quiser ler algo meu','Minha princesa, não precisa de data especial: eu gosto de você hoje, numa quarta qualquer. Com amor, Kawan.']];
const sec=document.createElement('section');sec.id='abra';sec.append(el('h2','Abra quando…'));
for(const [t,m] of c){const d=document.createElement('details'),b=document.createElement('div');d.dataset.t='abra quando '+t;b.append(el('p',m));d.append(el('summary','Abra quando '+t),b);d.ontoggle=()=>{if(d.open)burst()};sec.append(d)}
$('puzzle').before(sec);
fetch(URL_DB+'/rest/v1/itens?secao=eq.carta&select=titulo,texto',{headers:{apikey:KEY}}).then(r=>r.ok?r.json():[]).then(l=>{for(const i of l){const d=[...sec.querySelectorAll('details')].find(d=>d.dataset.t===(i.titulo||'').trim().toLowerCase().replace(/\.$/,''));if(d&&i.texto)d.lastChild.replaceChildren(...pars(i.texto))}}).catch(console.warn);
})();

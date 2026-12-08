const E=window.EMOVERE,themes=E.temas;
const contexts=['Na faculdade ou nos estudos','No estágio ou no trabalho','Nas minhas relações pessoais','Em mais de um desses contextos'];
const intentions=['Entender e organizar o que estou sentindo','Preparar uma conversa ou um pedido de ajuda','Pensar em um próximo passo possível'];
const $=s=>document.querySelector(s);let step=0;let answers=[null,null,null,null];
function question(){const key=answers[0];return [
 {title:'O que está pedindo mais atenção no seu dia?',items:E.ordem.map(k=>[k,themes[k].opcaoQuiz])},
 {title:'Qual destas situações se aproxima do que você está vivendo?',items:((themes[key]||{}).situacoes||[]).map((v,i)=>[String(i),v])},
 {title:'Em que parte da sua rotina isso aparece?',items:contexts.map((v,i)=>[String(i),v])},
 {title:'O que você gostaria de fazer primeiro?',items:intentions.map((v,i)=>[String(i),v])}
 ][step]}
function show(id){['quiz-intro','quiz-questions','quiz-result'].forEach(s=>$('#'+s).hidden=s!==id)}
function focusHeading(id){$(id).focus({preventScroll:true});window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
function render(){show('quiz-questions');const q=question();$('#step-label').textContent=`${step+1} de 4`;$('#progress-fill').style.width=`${(step+1)*25}%`;$('#question-title').textContent=q.title;$('#quiz-options').replaceChildren();for(const [value,label] of q.items){const el=document.createElement('label');el.className='quiz-option';const input=document.createElement('input');input.type='radio';input.name='answer';input.value=value;input.checked=answers[step]===value;input.addEventListener('change',()=>{if(step===0&&answers[0]!==value)answers[1]=null;answers[step]=value;$('#next').disabled=false});const span=document.createElement('span');span.textContent=label;el.append(input,span);$('#quiz-options').append(el)}$('#next').disabled=answers[step]===null;$('#next').textContent=step===3?'Ver meu conteúdo ':'Continuar ';focusHeading('#question-title')}
function li(text){const el=document.createElement('li');el.textContent=text;return el}
function p(text,cls){const el=document.createElement('p');el.textContent=text;if(cls)el.className=cls;return el}
function result(){show('quiz-result');const key=answers[0],t=themes[key],scenario=t.situacoes[Number(answers[1])],intent=Number(answers[3]);
 $('#result-heading').textContent=t.resultado;
 const extra=[`Antes de agir, você pode começar nomeando o que sente e separando fatos de suposições.`,`Para preparar uma conversa, anote o que aconteceu, como isso afetou você e o que gostaria de pedir.`,`Para dar um primeiro passo, escolha uma ação pequena e possível dentro dos seus limites.`][intent];
 $('#result-explanation').textContent=`Você trouxe a situação: “${scenario}”. ${extra} Seu ponto de partida é o roteiro “${t.guia}”.`;
 $('#answer-summary').replaceChildren();[t.label,contexts[Number(answers[2])],intentions[intent]].forEach(s=>{const el=document.createElement('span');el.textContent=s;$('#answer-summary').append(el)});
 $('#resource-title').textContent=t.guia;$('#resource-desc').textContent=t.desc;
 $('#download-result').href=`guias/${key}.pdf`;$('#download-result').setAttribute('aria-label',`Baixar PDF: ${t.guia}`);
 $('#guide-steps').replaceChildren(...t.passos.map(li));
 const after=[];if(t.exemplo)after.push(p(t.exemplo,'guide-example'));after.push(p(E.palavrasEmocao,'guide-example'));if(t.fechamento)after.push(p(t.fechamento,'guide-closing'));if(t.conversa)after.push(p(E.avisoConversa,'care-note'));
 $('#guide-after').replaceChildren(...after);
 // Quem quer preparar uma conversa fora do tema de conversas recebe também um conteúdo de conversa da biblioteca.
 const tip=$('#result-extra');if(intent===1&&key!=='conversas'){tip.hidden=false;$('#result-extra-link').href='conteudos.html#ajuda';}else tip.hidden=true;
 const v=t.video,fig=$('#result-video'),vid=$('#result-video-el');const vl=$('#result-video-link');vl.hidden=!(v&&v.link);if(v&&v.link){vl.href=v.link;$('#result-video-link-t').textContent=v.titulo}if(v&&v.src){vid.src=v.src;vid.poster=v.poster;$('#result-video-cap').textContent='Vídeo: '+v.titulo+' · '+v.duracao+'. Tenha papel e caneta por perto.';fig.hidden=false}else{vid.pause();vid.removeAttribute('src');fig.hidden=true}
 $('#inline-guide').hidden=true;$('#read-result').textContent='Ler roteiro ';$('#read-result').setAttribute('aria-expanded','false');focusHeading('#result-heading')}
$('#begin').onclick=()=>{step=0;render()};$('#back').onclick=()=>{if(step===0){if(embedded)parent.document.querySelector('.quiz-popup').close();else history.back()}else{step--;render()}};$('#quiz-form').onsubmit=e=>{e.preventDefault();if(answers[step]===null)return;if(step<3){step++;render()}else result()};$('#read-result').onclick=()=>{const open=$('#inline-guide').hidden;$('#inline-guide').hidden=!open;$('#read-result').textContent=open?'Recolher roteiro ':'Ler roteiro ';$('#read-result').setAttribute('aria-expanded',String(open))};$('#read-result').setAttribute('aria-controls','inline-guide');$('#restart').onclick=()=>{answers=[null,null,null,null];step=0;render()};
$('#result-care').textContent=E.cuidado;

/* Vindo da prévia da página inicial (quiz.html#prazos): a primeira resposta já vem marcada */
function startFromHash(){const key=location.hash.slice(1);if(themes[key]){answers=[key,null,null,null];step=1;render()}}
const embedded = window.parent !== window && new URLSearchParams(location.search).has('popup');
if (embedded) {
 document.body.classList.add('quiz-embedded');
 const shell = document.querySelector('.quiz-shell');
 new ResizeObserver(() => {
   window.frameElement.style.height = Math.ceil(shell.getBoundingClientRect().height) + 'px';
 }).observe(shell);
 document.querySelectorAll('a[href]:not([download])').forEach(link => link.target = '_parent');
 document.addEventListener('keydown', event => {
   if (event.key === 'Escape') parent.document.querySelector('.quiz-popup').close();
 });
}
render();startFromHash();addEventListener('hashchange',startFromHash);

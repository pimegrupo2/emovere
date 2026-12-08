const E=window.EMOVERE,themes=E.temas;
const $=s=>document.querySelector(s);let step=0;let answers=[null,null,null,null];
function question(){const key=answers[0];return [
 {title:'O que está pedindo mais atenção no seu dia?',items:E.ordem.map(k=>[k,themes[k].opcaoQuiz])},
 {title:'Qual destas situações se aproxima do que você está vivendo?',items:((themes[key]||{}).situacoes||[]).map((v,i)=>[String(i),v])},
 {title:'Em que parte da sua rotina isso aparece?',items:contexts.map((v,i)=>[String(i),v])},
 {title:'O que você gostaria de fazer primeiro?',items:intentions.map((v,i)=>[String(i),v])}
 ][step]}
function show(id){['quiz-intro','quiz-questions'].forEach(s=>$('#'+s).hidden=s!==id)}
function focusHeading(id){$(id).focus({preventScroll:true});window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
function render(){show('quiz-questions');const q=question();$('#step-label').textContent=`${step+1} de 4`;$('#progress-fill').style.width=`${(step+1)*25}%`;$('#question-title').textContent=q.title;$('#quiz-options').replaceChildren();for(const [value,label] of q.items){const el=document.createElement('label');el.className='quiz-option';const input=document.createElement('input');input.type='radio';input.name='answer';input.value=value;input.checked=answers[step]===value;input.addEventListener('change',()=>{if(step===0&&answers[0]!==value)answers[1]=null;answers[step]=value;$('#next').disabled=false});const span=document.createElement('span');span.textContent=label;el.append(input,span);$('#quiz-options').append(el)}$('#next').disabled=answers[step]===null;$('#next').textContent=step===3?'Ver meu conteúdo ':'Continuar ';focusHeading('#question-title')}
$('#begin').onclick=()=>{step=0;render()};$('#back').onclick=()=>{if(step===0){if(embedded)parent.document.querySelector('.quiz-popup').close();else history.back()}else{step--;render()}};$('#quiz-form').onsubmit=e=>{e.preventDefault();if(answers[step]===null)return;if(step<3){step++;render()}else {
 const url = 'resultado.html#respostas=' + answers.join('.');
 const tab = window.open('about:blank', '_blank');
 if (tab) {
   tab.opener = null;
   tab.location.replace(new URL(url, location.href).href);
   if (embedded) parent.document.querySelector('.quiz-popup').close();
 } else {
   window.top.location.href = url;
 }
}};/* Vindo da prévia da página inicial (quiz.html#prazos): a primeira resposta já vem marcada */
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

const E = window.EMOVERE, themes = E.temas;
const $ = selector => document.querySelector(selector);
const answers = new URLSearchParams(location.hash.slice(1)).get('respostas')?.split('.') || [];
const theme = Object.hasOwn(themes, answers[0]) && themes[answers[0]];
const valid = theme && answers.length === 4 && [theme.situacoes, contexts, intentions].every(
  (options, index) => /^\d+$/.test(answers[index + 1]) && options[Number(answers[index + 1])] !== undefined
);
function li(text){const el=document.createElement('li');el.textContent=text;return el}
function p(text,cls){const el=document.createElement('p');el.textContent=text;if(cls)el.className=cls;return el}
function result(){const key=answers[0],t=themes[key],scenario=t.situacoes[Number(answers[1])],intent=Number(answers[3]);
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
 $('#inline-guide').hidden=true;$('#read-result').textContent='Ler roteiro ';$('#read-result').setAttribute('aria-expanded','false');$('#full-library').href='conteudos.html?biblioteca='+key}
$('#read-result').onclick=()=>{const open=$('#inline-guide').hidden;$('#inline-guide').hidden=!open;$('#read-result').textContent=open?'Recolher roteiro ':'Ler roteiro ';$('#read-result').setAttribute('aria-expanded',String(open))};$('#read-result').setAttribute('aria-controls','inline-guide');
if (valid) { result(); $('#result-care').textContent = E.cuidado; document.title = theme.guia + ' · Emovere'; } else { location.replace('conteudos.html'); }

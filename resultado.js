const E = window.EMOVERE, themes = E.temas;
const $ = selector => document.querySelector(selector);
const answers = new URLSearchParams(location.hash.slice(1)).get('respostas')?.split('.') || [];
const theme = Object.hasOwn(themes, answers[0]) && themes[answers[0]];
const valid = theme && answers.length === 4 && [theme.situacoes, contexts, intentions].every(
  (options, index) => /^\d+$/.test(answers[index + 1]) && options[Number(answers[index + 1])] !== undefined
);
function li(text){const el=document.createElement('li');el.textContent=text;return el}
function p(text,cls){const el=document.createElement('p');el.textContent=text;if(cls)el.className=cls;return el}
const materialsBySituation = {
  "decisoes": [
    "medo-erro",
    "opcoes",
    "decidir-pressao",
    "opcoes"
  ],
  "prazos": [
    "prazos",
    "cobranca",
    "rotina",
    "rotina"
  ],
  "conversas": [
    "discussao",
    "limites",
    "grupo",
    "expressar",
    "ajuda"
  ],
  "apresentar": [
    "nervosismo",
    "falar",
    "falar",
    "entrevista"
  ],
  "incerteza": [
    "comparacao",
    "fase-nova",
    "futuro",
    "nao"
  ]
};
const materialTitles = {
  "ajuda": "Pedir ajuda também é um próximo passo",
  "cobranca": "Foi pedido ou é cobrança minha?",
  "comparacao": "Quando a comparação ocupa espaço",
  "decidir-pressao": "Quando parece que você precisa decidir agora",
  "discussao": "Depois de uma discussão, por onde começar?",
  "entrevista": "Antes de uma entrevista",
  "expressar": "Coloque em palavras o que você sente",
  "falar": "Antes de falar em grupo",
  "fase-nova": "Começar algo novo, com um pouco mais de clareza",
  "futuro": "Quando pensar no futuro dá medo",
  "grupo": "Quando o grupo não se entende",
  "limites": "Antes de dizer “sim” de novo",
  "medo-erro": "E se eu errar?",
  "nao": "Depois de um “não”",
  "nervosismo": "O nervosismo na hora de falar",
  "opcoes": "Duas opções, o que pesa em cada uma?",
  "prazos": "Muitos prazos, um primeiro passo",
  "rotina": "Uma rotina que precisa de espaço"
};
function result(){const key=answers[0],t=themes[key],scenario=t.situacoes[Number(answers[1])],intent=Number(answers[3]);
 $('#result-heading').textContent=t.resultado;
 const prompts = [
   ['Pense na última aula ou entrega em que isso aconteceu. O que você sentiu naquele momento?', 'Que fato e que pedido você levaria a um colega ou professor?', 'Escolha uma ação que caiba antes da próxima aula.'],
   ['Lembre de uma situação concreta do estágio ou trabalho. O que aconteceu e o que você interpretou?', 'Como você explicaria a um colega ou gestor o que aconteceu e o apoio de que precisa?', 'Escolha algo que dependa de você e que possa começar no próximo expediente.'],
   ['Pense em um encontro ou conversa recente. O que você sentiu e do que precisava?', 'Escreva uma frase que diga como você se sentiu e o que gostaria de combinar com a outra pessoa.', 'Escolha uma atitude pequena que respeite seu limite na próxima interação.'],
   ['Compare dois momentos em que isso apareceu. O que você sentiu em comum?', 'Escolha uma pessoa de um desses contextos. Que pedido específico você gostaria de fazer a ela?', 'Escolha apenas um dos contextos para experimentar o primeiro passo do roteiro.']
 ];
 $('#result-explanation').textContent = `Você trouxe a situação: “${scenario}”. ${prompts[Number(answers[2])][intent]}`;
 const recommended = materialsBySituation[key][Number(answers[1])];
 const link = $('#recommended-material');
 link.textContent = materialTitles[recommended];
 link.href = 'conteudos.html#' + recommended;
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

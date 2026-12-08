const E=window.EMOVERE;
/* Associações: palavras do dia a dia que levam a cada tema (sem acento, minúsculas) */
const assoc={
 conversas:'chefe gestor gestora lider colega colegas amigo amiga namorado namorada mae pai familia briga brigar brigou discutir discuti discussao desentendimento conflito magoa magoou chateado chateada injustica credito limite limites dizer recusar pedido grosseiro grosseria conversa conversar desabafar ajuda pedir grupo equipe professor professora',
 prazos:'prazo tarefa entrega entregar tcc monografia prova trabalho relatorio atrasado atraso procrastinar procrastinacao adiar adiando cansaco cansado cansada sobrecarga sobrecarregado sobrecarregada rotina tempo organizar organizacao estudar estudo semana cobranca desempenho nota notas energia foco faculdade emails',
 apresentar:'apresentacao apresentar seminario reuniao entrevista falar fala publico plateia nervoso nervosa nervosismo travar travei trava gaguejar timido timida vergonha palco banca pergunta perguntas opiniao ideia ideias voz',
 decisoes:'decidir decisao escolher escolha opcao opcoes duvida curso trocar trancar mudar emprego proposta aceitar estagio efetivar efetivacao oportunidade cidade',
 incerteza:'futuro medo incerteza inseguro insegura inseguranca recusa recusado recusada feedback critica criticado criticada rejeicao reprovado reprovada passei vaga processo seletivo curriculo comparacao comparar comparo redes instagram linkedin fracasso fracassar errar erro carreira mercado'
};
/* Roteiros de 5 passos (um por tema), vindos de temas.js */
const situacaoRoteiro={decisoes:'escolhas',prazos:'sobrecarga',conversas:'conversa',apresentar:'preparar',incerteza:'futuro'};
const roteiros=E.ordem.map(k=>{const t=E.temas[k];return{id:k+'-pdf',topic:k,situation:situacaoRoteiro[k],contexts:['estudos','trabalho','relacoes'],type:'PDF',title:t.guia,desc:t.desc,steps:t.passos,example:t.exemplo,closing:t.fechamento,keywords:'roteiro cinco passos',pdf:`guias/${k}.pdf`}});
const library=[
 {id:'discussao',topic:'conversas',situation:'conversa',contexts:['estudos','trabalho','relacoes'],type:'Exercício',title:'Depois de uma discussão, por onde começar?',desc:'Separe o que aconteceu, o que você sentiu e o que gostaria de conversar.',intro:'Faça este exercício depois que a raiva baixar.',steps:['Anote o que aconteceu usando fatos que você observou.','Em outra linha, escreva as interpretações que fez sobre a situação.','Nomeie como você se sentiu e o que ficou importante para você.','Pense no que gostaria de compreender ou pedir antes de retomar a conversa.'],keywords:'raiva retomar'},
 {id:'limites',topic:'conversas',situation:'limites',contexts:['trabalho','relacoes'],type:'Checklist',title:'Antes de dizer “sim” de novo',desc:'Uma pausa para reconhecer seus limites e preparar um pedido concreto.',steps:['O que sinto quando penso em dizer não?','O pedido está claro para mim?','Tenho tempo e condições para assumir isso?','O que precisaria ser ajustado para que fosse possível?','Como posso expressar meu limite com clareza, sem falar pela outra pessoa?'],keywords:'dizer nao sim sobrecarga'},
 {id:'grupo',topic:'conversas',situation:'grupo',contexts:['estudos','trabalho'],type:'Roteiro',title:'Quando o grupo não se entende',desc:'Organize um desacordo sobre tarefas, expectativas ou decisões em equipe.',steps:['Liste os pontos de desacordo sem atribuir intenções às pessoas.','Identifique o objetivo que o grupo tem em comum.','Separe o que já foi combinado do que ainda precisa ser discutido.','Proponha um próximo acordo concreto: quem faz o quê e até quando?'],keywords:'equipe trabalho em grupo'},
 {id:'expressar',topic:'conversas',situation:'expressar',contexts:['trabalho','relacoes'],type:'Exercício',title:'Coloque em palavras o que você sente',desc:'Experimente organizar uma mensagem antes de uma conversa importante.',steps:['Complete: “Quando aconteceu…, eu me senti…”.','Acrescente o que é importante para você nessa situação.','Escreva um pedido específico, em vez de esperar que a outra pessoa adivinhe.','Releia e veja se deixou espaço para ouvir uma resposta.'],closing:'No trabalho, você também pode dizer o efeito concreto, como “isso atrasou minha entrega”, no lugar do sentimento.',keywords:'sentimentos expressar mensagem'},
 {id:'ajuda',topic:'conversas',situation:'ajuda',contexts:['estudos','trabalho','relacoes'],type:'Roteiro',title:'Pedir ajuda também é um próximo passo',desc:'Prepare uma mensagem para explicar uma dificuldade e o apoio de que precisa.',steps:['Descreva a dificuldade em uma frase concreta.','Anote o que você já tentou e o que ainda precisa entender.','Pense em quem poderia oferecer a informação ou o apoio de que precisa.','Formule um pedido possível e confirme se a pessoa pode ajudar.'],closing:'Se a dificuldade for emocional e estiver durando, pedir ajuda inclui procurar um profissional ou o serviço de apoio da sua faculdade.',keywords:'pedir ajuda apoio duvidas'},
 {id:'feedback',topic:'conversas',situation:'feedback',contexts:['estudos','trabalho'],type:'Roteiro',tempo:'10 min',title:'Ouvir um feedback sem se fechar',desc:'Para quando você recebeu uma crítica ou um feedback e ainda está remoendo.',steps:['Escreva o que foi dito, com as palavras mais próximas das que a pessoa usou. Só isso, sem o que você achou.','Nomeie o que você sentiu na hora e o que sente agora. Vergonha, raiva e frustração são respostas comuns a uma crítica.','Separe a parte útil da parte que doeu. Pergunte: o que, nesse feedback, eu posso usar? Mesmo um comentário mal feito costuma ter uma informação aproveitável.','Escolha uma coisa para fazer diferente na próxima vez. Uma só, pequena e possível esta semana.','Se faltou clareza, prepare uma pergunta para a pessoa: “Você pode me dar um exemplo do que você quis dizer?”'],closing:'Receber um feedback não significa concordar com tudo. Significa escolher o que serve.',keywords:'feedback critica avaliacao remoendo'},
 {id:'falar',topic:'apresentar',situation:'preparar',contexts:['estudos','trabalho'],type:'Checklist',title:'Antes de falar em grupo',desc:'Um lembrete para organizar a ideia principal de uma apresentação ou reunião.',steps:['Qual é a mensagem principal que quero compartilhar?','Que exemplo pode tornar essa mensagem mais clara?','Qual informação preciso conferir antes de falar?','Que pergunta posso fazer para saber se fui compreendido(a)?'],keywords:'mensagem principal'},
 {id:'nervosismo',topic:'apresentar',situation:'nervosismo',contexts:['estudos','trabalho'],type:'Exercício',tempo:'5 min',title:'O nervosismo na hora de falar',desc:'Para os minutos antes de uma apresentação ou de uma fala em reunião.',steps:['Nomeie o que está sentindo: “estou nervoso(a)”. Dizer isso, em silêncio ou para alguém, costuma ajudar.','Respire três vezes soltando o ar devagar, mais devagar do que puxou. Não precisa de técnica especial.','Leia sua frase principal uma vez. Ela é o seu ponto de apoio.','Lembre que a plateia vê menos do que você sente. As mãos trêmulas e o coração acelerado aparecem muito mais para você do que para quem assiste.','Comece pela primeira frase, só ela. A segunda vem depois.'],closing:'O nervosismo costuma cair depois do primeiro minuto de fala. Ele não precisa ir embora para você começar.',keywords:'respirar maos tremulas coracao acelerado'},
 {id:'entrevista',topic:'apresentar',situation:'entrevista',contexts:['trabalho'],type:'Checklist',tempo:'15 min',title:'Antes de uma entrevista',desc:'Para preparar uma entrevista de estágio, de emprego ou de seleção.',steps:['Anote três coisas que você já fez e que têm a ver com a vaga: um trabalho, um projeto, uma experiência. Para cada uma, uma frase sobre o que você fez e o que aprendeu.','Escreva a resposta para “fale sobre você” em três frases: o que você estuda ou faz, o que gosta de fazer e por que essa vaga.','Preveja uma pergunta difícil e escreva uma resposta curta e verdadeira. “Não tenho experiência nisso, mas aprendi X rápido quando precisei” é uma resposta boa.','Prepare uma pergunta para fazer no fim. Mostra interesse e devolve um pouco do controle para você.','Separe o que depende de você do que não depende. Preparação, pontualidade e clareza dependem; o perfil que a empresa procura, não.'],closing:'A entrevista avalia um encaixe, não o seu valor. Você pode ir bem e não ser escolhido(a).',keywords:'entrevista vaga estagio emprego selecao curriculo'},
 {id:'perguntas',topic:'apresentar',situation:'perguntas',contexts:['estudos','trabalho'],type:'Roteiro',tempo:'5 min',title:'Quando a plateia faz perguntas',desc:'Para responder a perguntas depois de uma apresentação.',steps:['Ouça a pergunta até o fim e repita a parte principal: “Você está perguntando se...”. Isso confirma o que foi dito e dá alguns segundos.','Se souber, responda em duas frases. Resposta curta é resposta boa.','Se não souber, diga. “Não sei agora, posso verificar e te responder” é uma resposta completa e respeitada.','Se a pergunta parecer uma crítica, responda ao conteúdo, não ao tom. “É um ponto que não cobri; o que eu pensei foi...”','Agradeça a pergunta e passe para a próxima. Não precisa ganhar a discussão.'],closing:'Perguntas são sinal de que alguém ouviu. Uma resposta honesta vale mais do que uma resposta completa.',keywords:'plateia perguntas banca'},
 {id:'prazos',topic:'prazos',situation:'prazos',contexts:['estudos','trabalho'],type:'Checklist',title:'Muitos prazos, um primeiro passo',desc:'Visualize as entregas e escolha uma ação possível para começar.',steps:['Liste as tarefas e os prazos conhecidos.','Marque o que depende de você e o que depende de outra pessoa.','Escolha uma tarefa e descreva apenas o primeiro passo.','Veja se algum prazo precisa ser esclarecido ou negociado.'],keywords:'primeiro passo'},
 {id:'cobranca',topic:'prazos',situation:'cobranca',contexts:['estudos','trabalho'],type:'Exercício',title:'Foi pedido ou é cobrança minha?',desc:'Diferencie o que foi pedido das expectativas que você está colocando sobre si.',steps:['Escreva o que foi solicitado, de forma objetiva.','Anote separadamente o que você imagina que esperam de você.','Observe quais expectativas precisariam ser confirmadas.','Pense em uma pergunta que ajude a alinhar o que é possível entregar.'],keywords:'desempenho notas perfeicao autocobranca'},
 {id:'rotina',topic:'prazos',situation:'sobrecarga',contexts:['estudos','trabalho'],type:'Reflexão',title:'Uma rotina que precisa de espaço',desc:'Olhe para o que ocupa sua semana antes de assumir mais uma demanda.',steps:['Liste os compromissos que já existem na sua semana.','Inclua deslocamentos, pausas, sono e tarefas fora dos estudos ou do trabalho.','Observe onde há acúmulo e quais demandas podem ser reorganizadas.','Escolha uma conversa ou um ajuste possível, sem tentar resolver tudo de uma vez.'],keywords:'conciliar sono semana'},
 {id:'opcoes',topic:'decisoes',situation:'escolhas',contexts:['estudos','trabalho','relacoes'],type:'Exercício',title:'Duas opções, o que pesa em cada uma?',desc:'Compare possibilidades a partir do que importa para você.',steps:['Escreva as opções que está considerando.','Para cada opção, anote o que você ganha, o que deixa para trás e o que ainda não sabe.','Identifique quais critérios são mais importantes para você.','Escolha uma informação que ainda precisa buscar antes de decidir.'],keywords:'comparar'},
 {id:'decidir-pressao',topic:'decisoes',situation:'pressao',contexts:['estudos','trabalho','relacoes'],type:'Checklist',title:'Quando parece que você precisa decidir agora',desc:'Confira o prazo real e o espaço que existe para pensar.',steps:['Qual é o prazo real para essa decisão?','O que acontece se eu pedir mais informação ou um pouco de tempo?','Estou levando em conta o que importa para mim?','Quem pode ajudar a esclarecer uma dúvida sem decidir por mim?'],keywords:'urgente urgencia'},
 {id:'primeiro-passo',topic:'decisoes',situation:'passo',contexts:['estudos','trabalho'],type:'Roteiro',title:'Transforme uma escolha em um pequeno passo',desc:'Dê forma a uma decisão sem precisar prever tudo o que vem depois.',steps:['Descreva a escolha que você fez ou está considerando.','Liste o que seria necessário para começar.','Escolha uma ação pequena que esteja ao seu alcance.','Defina quando vai rever o que aprendeu com esse passo.'],keywords:'acao comecar'},
 {id:'medo-erro',topic:'incerteza',situation:'errar',contexts:['estudos','trabalho','relacoes'],type:'Reflexão',title:'E se eu errar?',desc:'Diferencie uma possibilidade do que você já sabe sobre a situação.',intro:'Reserve até 10 minutos. Se a preocupação aumentar, pare e retome outro dia.',steps:['Anote o erro que você teme cometer.','Separe o que é uma possibilidade do que já aconteceu.','Se esse erro acontecesse, o que você faria e quem poderia ajudar?','Imagine um próximo passo possível, mesmo sem ter todas as certezas.'],keywords:'medo de errar julgamento'},
 {id:'comparacao',topic:'incerteza',situation:'comparacao',contexts:['estudos','trabalho','relacoes'],type:'Exercício',title:'Quando a comparação ocupa espaço',desc:'Volte o olhar para seu contexto e para os recursos que você já tem.',steps:['Descreva com quem ou com o que você está se comparando.','Observe quais partes da história da outra pessoa você não conhece.','Anote algo que você aprendeu ou desenvolveu recentemente, mesmo que pareça pequeno.','Escolha um critério seu para acompanhar um próximo passo.'],keywords:'redes sociais adiantado atrasado'},
 {id:'fase-nova',topic:'incerteza',situation:'novo',contexts:['estudos','trabalho'],type:'Checklist',title:'Começar algo novo, com um pouco mais de clareza',desc:'Organize dúvidas e apoios para uma nova fase na faculdade ou no trabalho.',steps:['O que eu já sei sobre esse novo contexto?','Quais são as primeiras dúvidas que preciso esclarecer?','Quem pode explicar os combinados e as expectativas?','Qual é uma ação simples que posso experimentar primeiro?'],keywords:'novo estagio adaptacao primeira vez'},
 {id:'futuro',topic:'incerteza',situation:'futuro',contexts:['estudos','trabalho','relacoes'],type:'Reflexão',tempo:'10 min',title:'Quando pensar no futuro dá medo',desc:'Para quando o futuro vira uma nuvem e você não sabe por onde pegar.',steps:['Escreva o pensamento que mais aparece, do jeito que ele vem: “não vou conseguir emprego”, “vou escolher errado”.','Coloque na frente dele: “Estou tendo o pensamento de que...”. Leia de novo. O pensamento continua ali, mas um pouco mais longe. Ele é uma previsão, não um fato.','Separe o que está na sua mão hoje do que não está. O mercado, a economia e as escolhas dos outros não estão. O que você faz nesta semana, está.','Escolha o que importa para você nesse assunto: aprender, ter autonomia, ajudar alguém, ter estabilidade. Escreva uma palavra.','Faça um passo pequeno nessa direção esta semana, mesmo com o medo junto. O medo pode ir no banco de trás; ele não precisa dirigir.'],closing:'Ninguém decide o futuro inteiro de uma vez. Decide-se a semana.',keywords:'futuro carreira mercado'},
 {id:'nao',topic:'incerteza',situation:'nao',contexts:['estudos','trabalho'],type:'Exercício',tempo:'10 min',title:'Depois de um “não”',desc:'Para quando você não passou em uma vaga, uma prova ou uma seleção e pensou em parar de tentar.',steps:['Nomeie o que você sente. Frustração, vergonha e desânimo são respostas comuns a uma recusa. Dê um tempo para elas antes de fazer qualquer coisa.','Escreva o fato e só o fato: “não fui chamado(a) para a vaga X”. Não é “ninguém vai me querer”. Esse segundo é uma previsão, e previsões depois de um “não” costumam ser mais negativas do que a realidade.','Fale consigo como falaria com um amigo na mesma situação. Escreva a frase que diria a ele. Agora leia para você.','Procure uma informação, não uma culpa: o que esse processo pedia que eu posso melhorar? Se não houver resposta, a vaga pode ter sido preenchida por outro motivo, e isso acontece.','Decida o próximo passo com uma data: enviar outra candidatura, pedir um feedback, revisar o currículo. Um passo, uma data.'],closing:'Um “não” é uma informação sobre uma vaga. Não é um veredito sobre você.',keywords:'recusa reprovado reprovada nao passei vaga prova selecao'}
];
const libraries = {
  decisoes: {
    label: 'Quando parece que você precisa decidir agora',
    first: 'decidir-pressao',
    sub: {escolhas:'Comparar escolhas',pressao:'Decidir sob pressão',passo:'Dar o primeiro passo',novo:'Uma fase nova',futuro:'Medo do futuro'}
  },
  conversas: {
    label: 'Depois de uma discussão, por onde começar?',
    first: 'discussao',
    sub: {conversa:'Depois de uma discussão',limites:'Limites e pedidos',grupo:'Desacordos em grupo',expressar:'Dizer o que sente',ajuda:'Pedir ajuda'}
  },
  apresentar: {
    label: 'O nervosismo na hora de falar',
    first: 'nervosismo',
    sub: {preparar:'Preparar a fala',nervosismo:'Nervosismo',entrevista:'Entrevistas',perguntas:'Perguntas da plateia'}
  },
  prazos: {
    label: 'Muitos prazos, um primeiro passo',
    first: 'prazos',
    sub: {sobrecarga:'Rotina e sobrecarga',prazos:'Tarefas e prazos',cobranca:'Cobrança e desempenho'}
  },
  incerteza: {
    label: "Depois de um 'não'",
    first: 'nao',
    sub: {nao:'Lidar com uma recusa',feedback:'Ouvir um feedback',errar:'Medo de errar',comparacao:'Comparação',futuro:'Incerteza e próximos passos'}
  }
};

const libraryByItem = {feedback:'incerteza', 'fase-nova':'decisoes', futuro:'decisoes'};
const contents = [...roteiros, ...library].map(item => ({
  ...item,
  library: libraryByItem[item.id] || item.topic
}));
const contexts={estudos:'Faculdade e estudos',trabalho:'Estágio e trabalho',relacoes:'Relações pessoais'};
const $ = selector => document.querySelector(selector);
const requestedLibrary = new URLSearchParams(location.search).get('biblioteca');
const currentLibrary = Object.hasOwn(libraries, requestedLibrary) ? requestedLibrary : '';
const state = {query:'',situation:'',context:'',format:''};
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const synonyms={briga:'conflito',brigas:'conflito',discussoes:'discussao',desentendimento:'conflito',conflitos:'conflito',conversas:'conversa',prazos:'prazo',tarefas:'tarefa',decisoes:'decisao',escolhas:'escolha',relacoes:'relacao',estagio:'trabalho',emprego:'trabalho',faculdade:'estudos',universidade:'estudos',estudo:'estudos',criticas:'critica',feedbacks:'feedback',entrevistas:'entrevista',apresentacoes:'apresentacao',seminarios:'seminario',passei:'recusa',passou:'recusa',passar:'recusa',reprovei:'reprovado',rejeitado:'recusa',rejeitada:'recusa'};
const stops=new Set(['a','o','as','os','de','da','do','das','dos','em','no','na','nos','nas','e','com','para','por','eu','me','estou','tenho','um','uma','que','ao','muito','muita']);
/* Termos clínicos: o aviso de cuidado aparece antes de qualquer resultado */
const clinical=['ansiedade','ansioso','ansiosa','depressao','deprimido','deprimida','panico','crise','crises','burnout','suicidio','suicida','automutilacao','desespero','desaparecer','morrer'];
function tokens(s){return norm(s).split(' ').filter(x=>x&&!stops.has(x)).map(x=>synonyms[x]||x)}
/* Raiz simples: compara o começo das palavras (brigou/briga, nervoso/nervosismo, entrevista/entrevistas) */
const stem=w=>w.length>=6?w.slice(0,5):w.length>=4?w.slice(0,4):w;
function same(q,w){if(q===w)return true;if(q.length<4||w.length<4)return false;const a=stem(q),b=stem(w);return a.startsWith(b)||b.startsWith(a)}
const assocWords={};Object.entries(assoc).forEach(([k,v])=>assocWords[k]=norm(v).split(' '));
const itemWords=new Map();
function wordsOf(item){if(!itemWords.has(item.id))itemWords.set(item.id,{title:tokens(item.title),desc:tokens(item.desc),keys:tokens(item.keywords||''),steps:tokens(item.steps.join(' ')+' '+(item.closing||''))});return itemWords.get(item.id)}
function queryTokens(){return tokens(state.query).filter(w=>!clinical.includes(w))}
function score(item,qs){if(!qs.length)return 1;const w=wordsOf(item);let total=0,hit=0;
 for(const q of qs){let sc=0;
  if(w.title.some(x=>same(q,x)))sc+=4;
  if(w.desc.some(x=>same(q,x)))sc+=3;
  if(w.keys.some(x=>same(q,x)))sc+=3;
  if(w.steps.some(x=>same(q,x)))sc+=1;
  if(assocWords[item.library].some(x=>same(q,x)))sc+=2;
  if(sc){hit++;total+=sc}}
 return total?total+hit*3:0}
function topicGuess(qs){const count={};for(const q of qs)for(const k of Object.keys(libraries))if(assocWords[k].some(x=>same(q,x)))count[k]=(count[k]||0)+1;const best=Object.entries(count).sort((a,b)=>b[1]-a[1])[0];return best?best[0]:''}
function match(item){if(currentLibrary&&item.library!==currentLibrary)return false;if(state.situation&&item.situation!==state.situation)return false;if(state.context&&!item.contexts.includes(state.context))return false;if(state.format&&item.type!==state.format)return false;return true}
function button(label,value,current,onClick,cls='filter-chip'){const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.dataset.filterValue=value;b.setAttribute('aria-pressed',String(value===current));b.onclick=()=>onClick(value);return b}
function filters(){
$('#situation-section').hidden=!currentLibrary;$('#situation-filters').replaceChildren();if(currentLibrary){[['','Todas as situações'],...Object.entries(libraries[currentLibrary].sub)].forEach(([v,label])=>$('#situation-filters').append(button(label,v,state.situation,value=>{state.situation=value;state.context='';render()})))}
$('#context-section').hidden=!state.situation;$('#context-filters').replaceChildren();[['','Todos os contextos'],...Object.entries(contexts)].forEach(([v,label])=>$('#context-filters').append(button(label,v,state.context,value=>{state.context=value;render()})));
$('#format-filters').replaceChildren();['','PDF','Exercício','Checklist','Roteiro','Reflexão'].forEach(v=>$('#format-filters').append(button(v||'Todos os formatos',v,state.format,value=>{state.format=value;render()})))}
function active(){const parent=$('#active-filters');parent.replaceChildren();const tags=[];if(state.query)tags.push(['Busca: '+state.query,()=>{state.query='';$('#content-search').value=''}]);if(state.situation)tags.push([libraries[currentLibrary].sub[state.situation],()=>{state.situation='';state.context=''}]);if(state.context)tags.push([contexts[state.context],()=>state.context='']);if(state.format)tags.push([state.format,()=>state.format='']);tags.forEach(([label,remove])=>{const b=document.createElement('button');b.type='button';b.textContent=label+' ×';b.setAttribute('aria-label','Remover filtro: '+label);b.onclick=()=>{remove();render()};parent.append(b)});$('#clear-filters').hidden=!tags.length;}
function materialRow(item, headingTag = 'h3'){
  const row = document.createElement('li');
  row.className = 'library-material';
  const heading = document.createElement(headingTag);
  const link = document.createElement('a');
  link.href = '#' + item.id;
  link.textContent = item.title;
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openReader(item);
  });
  heading.append(link);

  const meta = [item.type, item.steps.length + ' passos', item.tempo].filter(Boolean);
  if (!currentLibrary && state.query) meta.push(libraries[item.library].label);
  row.append(heading, para(meta.join(' · '), 'library-material-meta'), para(item.desc, 'library-material-desc'));
  return row;
}

function libraryUrl(key){
  return 'conteudos.html?biblioteca=' + encodeURIComponent(key);
}

function libraryLink(key, label, className){
  const link = document.createElement('a');
  link.href = key ? libraryUrl(key) : 'conteudos.html#catalog-results';
  link.textContent = label;
  if (className) link.className = className;
  return link;
}

function setupLibrary(){
  const links = $('#library-links');
  links.hidden = !!currentLibrary;
  if (!currentLibrary) {
    const tiles = Object.entries(libraries).map(([key, library]) => libraryLink(key, library.label, 'topic-square'));
    const all = libraryLink('', 'Todos', 'topic-square');
    all.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      clear();
    });
    links.append(...tiles, all);
    return;
  }

  const library = libraries[currentLibrary];
  const theme = E.temas[currentLibrary];
  const video = theme.video;
  document.title = library.label + ' · Emovere';
  $('#library-back').hidden = false;
  $('#library-title').textContent = library.label;
  $('#library-intro').textContent = theme.desc;

  $('#library-video-title').textContent = video.titulo;
  $('#library-video-duration').textContent = video.duracao;
  const player = $('#library-player');
  player.src = video.src;
  player.poster = video.poster;
  player.setAttribute('aria-label', video.titulo);

  $('#library-script-title').textContent = theme.guia;
  $('#library-script-description').textContent = theme.desc;
  $('#library-script-steps').append(...theme.passos.map(step => {
    const li = document.createElement('li');
    li.textContent = step;
    return li;
  }));
  const after = $('#library-script-after');
  if (theme.exemplo) after.append(para(theme.exemplo, 'guide-example'));
  if (theme.fechamento) after.append(para(theme.fechamento, 'guide-closing'));
  if (theme.conversa) after.append(para(E.avisoConversa, 'care-note'));
  $('#library-video').hidden = false;
}

function para(text,cls){const p=document.createElement('p');p.className=cls;p.textContent=text;return p}
const shareField = $('#material-url');
$('#copy-material').onclick = async () => {
  try {
    await navigator.clipboard.writeText(shareField.value);
    $('#copy-status').textContent = ' Link copiado.';
  } catch {
    shareField.hidden = false;
    shareField.focus();
    shareField.select();
    $('#copy-status').textContent = ' Copie o endereço selecionado.';
  }
};
function openReader(item){
 shareField.value = new URL(libraryUrl(item.library) + '#' + item.id, location.href).href;
 shareField.hidden = true;
 $('#copy-status').textContent = '';
 $('#reader-type').textContent=item.type+' · '+libraries[item.library].label;$('#content-title').textContent=item.title;$('#reader-desc').textContent=item.desc;
 $('#reader-intro').hidden=!item.intro;$('#reader-intro').textContent=item.intro||'';
 $('#reader-steps').replaceChildren(...item.steps.map(s=>{const li=document.createElement('li');li.textContent=s;return li}));
 const after=[];if(item.example)after.push(para(item.example,'guide-example'));if(item.closing)after.push(para(item.closing,'guide-closing'));if(item.topic==='conversas')after.push(para(E.avisoConversa,'care-note'));after.push(para(E.cuidado,'care-note'));
 $('#reader-after').replaceChildren(...after);
 $('#reader-download').hidden=!item.pdf;if(item.pdf)$('#reader-download').href=item.pdf;else $('#reader-download').removeAttribute('href');$('#content-dialog').showModal();$('#content-dialog').scrollTop=0;document.body.classList.add('reader-open')}
function materialList(items, headingTag){
  const list = document.createElement('ul');
  list.className = 'library-materials';
  list.append(...items.map(item => materialRow(item, headingTag)));
  return list;
}

function renderMaterials(list, hasSearch){
  const results = $('#content-grid');
  if (currentLibrary || hasSearch) {
    results.replaceChildren(...(list.length ? [materialList(list, 'h3')] : []));
    return;
  }

  const sections = [];
  for (const [key, library] of Object.entries(libraries)) {
    const items = list.filter(item => item.library === key);
    if (!items.length) continue;

    const section = document.createElement('section');
    section.className = 'catalog-library';
    const heading = document.createElement('h3');
    heading.id = 'biblioteca-' + key;
    heading.append(libraryLink(key, library.label));
    section.setAttribute('aria-labelledby', heading.id);
    section.append(heading, materialList(anchorFirst(items, key), 'h4'));
    sections.push(section);
  }
  results.replaceChildren(...sections);
}

function anchorFirst(items, key){
  const anchor = libraries[key].first;
  return items.slice().sort((a, b) => Number(b.id === anchor) - Number(a.id === anchor));
}

function render(){const focused=document.activeElement;const focusGroup=focused?.parentElement?.id;const focusValue=focused?.dataset?.filterValue;const wasChip=focusGroup==='active-filters';filters();active();
 const clinicalQuery=tokens(state.query).some(w=>clinical.includes(w));$('#care-banner').hidden=!clinicalQuery;
 const qs=queryTokens();const list=contents.filter(match).map((item,i)=>({item,i,sc:score(item,qs)})).filter(x=>x.sc>0).sort((a,b)=>qs.length?b.sc-a.sc||a.i-b.i:a.i-b.i).map(x=>x.item);
 $('#results-title').textContent=state.query?`Resultados para “${state.query}”`:(currentLibrary?'Materiais da biblioteca':'Todas as bibliotecas');
 const guess=!currentLibrary&&qs.length?topicGuess(qs):'';const sug=$('#search-suggest');sug.hidden=!guess;if(guess){const link=$('#search-suggest-link');link.href=libraryUrl(guess);link.textContent=libraries[guess].label}$('#result-count').textContent=list.length+' '+(list.length===1?'material encontrado':'materiais encontrados');renderMaterials(currentLibrary && !qs.length ? anchorFirst(list, currentLibrary) : list, !!state.query);$('#empty-state').hidden=!!list.length;if(focusValue!==undefined&&focusGroup){const replacement=Array.from(document.getElementById(focusGroup)?.children||[]).find(el=>el.dataset.filterValue===focusValue);replacement?.focus({preventScroll:true})}else if(wasChip){const next=$('#active-filters button')||(!$('#clear-filters').hidden?$('#clear-filters'):$('#content-search'));next.focus({preventScroll:true})}}
$('#content-dialog').addEventListener('close',()=>document.body.classList.remove('reader-open'));
function clear(){Object.keys(state).forEach(k=>state[k]='');$('#content-search').value='';render();$('#content-search').focus({preventScroll:true})}
if (document.querySelector('.pains__track')) {
  const dialog = $('#content-dialog');
  for (const link of document.querySelectorAll('.pains__track a')) {
    const item = contents.find(material => material.id === link.hash.slice(1));
    if (!item) continue;
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      $('#reader-library').href = libraryUrl(item.library);
      openReader(item);
    });
  }
  $('#close-reader').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
} else {
$('#content-search').addEventListener('input',e=>{state.query=e.target.value.trim();render()});$('#search-form').onsubmit=e=>{e.preventDefault();state.query=$('#content-search').value.trim();render();$('#catalog-results').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};document.querySelectorAll('[data-query]').forEach(b=>b.onclick=()=>{state.query=b.dataset.query;$('#content-search').value=state.query;render()});$('#clear-filters').onclick=clear;$('#reset-empty').onclick=clear;$('#close-reader').onclick=()=>$('#content-dialog').close();$('#content-dialog').addEventListener('click',e=>{if(e.target===e.currentTarget){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
$('#care-banner-text').textContent=E.cuidado;
setupLibrary();
render();
/* Link direto para um conteúdo: conteudos.html#ajuda abre o leitor */
function openFromHash(){const item=contents.find(c=>c.id===location.hash.slice(1));if(item&&!$('#content-dialog').open)openReader(item)}openFromHash();addEventListener('hashchange',openFromHash);

}

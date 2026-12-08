/* Emovere · conteúdo educativo compartilhado (quiz, biblioteca, página inicial e PDFs).
   Textos conforme a consultoria técnica de 20 nov. 2026. Ao mudar um texto aqui,
   confira o checklist ético antes de publicar. */
window.EMOVERE = {
  cuidado: "Se o que você está vivendo atrapalha dormir, comer ou sair de casa, procure acompanhamento de um profissional. Em sofrimento intenso, ligue 188 (CVV), gratuito e 24 horas.",
  avisoConversa: "Este material é para desentendimentos do dia a dia. Em caso de assédio, ameaça ou violência, não tente resolver sozinho(a): procure a ouvidoria, o RH, a coordenação do curso ou alguém de confiança.",
  palavrasEmocao: "Palavras que podem ajudar a nomear o que você sente: medo, raiva, vergonha, frustração, culpa, alívio.",
  ordem: ["decisoes", "prazos", "conversas", "apresentar", "incerteza"],
  temas: {
    decisoes: {
      label: "Tomar decisões",
      video: { src: "videos/decisoes.mp4", poster: "videos/decisoes.jpg", titulo: "Decidir com medo de errar", duracao: "2 min" },
      paraQuando: "Para quando você precisa escolher e tem medo de errar.",
      opcaoQuiz: "Uma decisão que preciso tomar",
      resultado: "Uma pausa antes de decidir",
      guia: "Passos para refletir antes de uma escolha",
      desc: "Um roteiro curto para organizar o que você sente e pensa antes de tomar uma decisão.",
      passos: [
        "Descreva a decisão que está diante de você. O que precisa ser escolhido, até quando, e o que pode esperar?",
        "Nomeie o que você sente ao pensar nessa escolha, sem classificar a emoção como certa ou errada.",
        "Anote as opções disponíveis e o que é importante para você em cada uma.",
        "Separe o que você sabe, o que está supondo e o que ainda precisa descobrir. Quem poderia ajudar com uma informação?",
        "Escolha um próximo passo pequeno e possível. Se fizer sentido, reserve um momento para rever sua escolha."
      ],
      exemplo: "Exemplo para o passo 4: “o estágio fica a uma hora de casa” é um fato; “vou odiar o ambiente” é uma suposição.",
      fechamento: "",
      situacoes: [
        "Tenho medo de fazer a escolha errada",
        "Tenho opções demais e não sei por onde começar",
        "Sinto pressão para decidir logo",
        "Quero entender o que é importante para mim nesta escolha"
      ]
    },
    prazos: {
      video: { src: "videos/prazos.mp4", poster: "videos/prazos.jpg", titulo: "Muitos prazos e nenhuma energia", duracao: "2 min e meio" },
      label: "Organizar prazos",
      paraQuando: "Para quando as tarefas se acumulam, a energia some e nada sai do lugar.",
      opcaoQuiz: "Prazos e excesso de tarefas",
      resultado: "Um passo possível para hoje",
      guia: "Olhe para sua rotina com mais clareza",
      desc: "Um roteiro para visualizar demandas, reconhecer limites e escolher por onde começar.",
      passos: [
        "Liste as tarefas que estão ocupando sua atenção e os prazos que você conhece.",
        "Nomeie o que você sente diante dessa lista. Que limites de tempo e energia precisam ser considerados?",
        "Diferencie o que precisa ser feito agora do que pode ser reorganizado.",
        "Escolha uma tarefa e divida-a em um primeiro passo pequeno e concreto, que caiba em cerca de 15 minutos.",
        "Pense se precisa pedir informação, negociar um prazo ou conversar com alguém sobre a carga atual."
      ],
      exemplo: "Exemplo para o passo 4: “fazer o relatório” ainda é grande demais; “abrir o arquivo e escrever o título” é um primeiro passo.",
      fechamento: "Nem toda sobrecarga se resolve com organização pessoal. Às vezes, o próximo passo é conversar sobre a carga.",
      situacoes: [
        "Estou com muitas tarefas e prazos",
        "Sinto cobrança pelo meu desempenho",
        "Não estou conseguindo conciliar estudo, trabalho e outras atividades",
        "Não sei como reorganizar minha rotina"
      ]
    },
    conversas: {
      label: "Conduzir conversas difíceis",
      video: { src: "videos/conversas.mp4", poster: "videos/conversas.jpg", titulo: "A conversa difícil que está sendo adiada", duracao: "2 min e meio" },
      paraQuando: "Para quando há uma conversa que você está adiando ou um feedback difícil de ouvir.",
      opcaoQuiz: "Uma conversa difícil",
      resultado: "Um espaço antes da conversa",
      guia: "Organize o que você quer dizer",
      desc: "Perguntas para refletir sobre uma situação difícil e preparar uma conversa com mais clareza.",
      passos: [
        "Descreva o que aconteceu com fatos que você observou, separando-os das suas interpretações.",
        "Nomeie o que você sentiu e o que considera importante nessa relação.",
        "Anote o que gostaria de compreender sobre o ponto de vista da outra pessoa e prepare uma pergunta para ouvi-la.",
        "Escreva em uma frase o que você gostaria que a outra pessoa entendesse e um pedido concreto, sem presumir qual será a resposta.",
        "Avalie se este é um momento adequado para conversar. Você pode fazer uma pausa ou buscar apoio."
      ],
      exemplo: "Exemplo para o passo 1: o fato é “meu nome não estava no slide”; a interpretação, “ele quis ficar com o crédito”.",
      fechamento: "Releia sua mensagem. Ela expressa o que você precisa sem falar pela outra pessoa?",
      conversa: true,
      situacoes: [
        "Uma conversa virou discussão",
        "Preciso dizer “não” a um pedido e não sei como",
        "Preciso resolver um desacordo em grupo",
        "Quero conversar, mas não sei como começar",
        "Preciso pedir ajuda e não sei como"
      ]
    },
    apresentar: {
      video: { src: "videos/apresentar.mp4", poster: "videos/apresentar.jpg", titulo: "Saber o que dizer e travar na hora", duracao: "2 min" },
      label: "Apresentar suas ideias",
      paraQuando: "Para quando você vai falar numa reunião, apresentação ou entrevista e trava.",
      opcaoQuiz: "Uma apresentação, reunião ou entrevista",
      resultado: "Uma frase e um exemplo",
      guia: "Encontre um jeito de se expressar",
      desc: "Passos para preparar uma apresentação, uma fala em reunião ou uma entrevista.",
      passos: [
        "Descreva a situação. Onde você vai falar, para quem e por quanto tempo? Escreva em duas linhas. Saber o tamanho da tarefa costuma tirar parte do peso.",
        "Nomeie o que você sente ao imaginar esse momento, sem classificar a emoção como certa ou errada. Nervosismo antes de falar é comum e costuma diminuir nos primeiros minutos.",
        "Separe o que você sabe sobre quem vai ouvir do que está supondo que vão pensar. “Vão achar que eu não entendo do assunto” é uma suposição. “A professora pediu cinco minutos sobre o tema” é um fato. Fique com os fatos.",
        "Escreva em uma frase a mensagem principal e escolha um exemplo concreto que a deixe mais clara. Se a pessoa só lembrar de uma coisa, que seja essa frase.",
        "Ensaie uma vez em voz alta, para você ou para alguém de confiança, e anote um único ajuste. Um ensaio costuma bastar; não precisa decorar o texto."
      ],
      exemplo: "",
      fechamento: "Você não precisa falar perfeitamente. Precisa dizer a sua frase principal e o seu exemplo. O resto é conversa.",
      situacoes: [
        "Vou apresentar um trabalho e tenho medo de travar",
        "Tenho uma ideia na reunião e não consigo falar",
        "Apresento minhas ideias e sinto que não me entendem",
        "Tenho uma entrevista e fico nervoso(a) só de pensar"
      ]
    },
    incerteza: {
      video: { src: "videos/incerteza.mp4", poster: "videos/incerteza.jpg", titulo: "Não passou naquela vaga... de novo?", duracao: "2 min" },
      label: "Lidar com a incerteza",
      paraQuando: "Para quando o medo do futuro, ou mais um “não”, dá vontade de parar de tentar.",
      opcaoQuiz: "A incerteza sobre o futuro ou um “não” que recebi",
      resultado: "Um próximo passo, mesmo com dúvidas",
      guia: "Reconheça suas dúvidas e seus recursos",
      desc: "Perguntas para olhar para uma situação de incerteza e pensar em um próximo passo possível.",
      passos: [
        "Descreva a situação que trouxe a incerteza e nomeie o que você sentiu.",
        "Anote o que você sabe sobre essa situação, o que ainda é uma suposição e o que não depende de você.",
        "Lembre de um recurso, experiência ou pessoa que possa ajudar neste momento.",
        "Pense em uma informação que você poderia buscar antes de decidir como agir.",
        "Escolha uma ação pequena e possível, respeitando seus limites. Você não precisa resolver tudo agora."
      ],
      exemplo: "Exemplo para o passo 2: “não fui chamado(a) para a vaga X” é um fato; “ninguém vai me querer” é uma previsão, não um fato.",
      fechamento: "",
      situacoes: [
        "Me comparo com quem parece estar mais adiantado(a)",
        "Estou começando uma fase nova e me sinto inseguro(a)",
        "Penso no futuro e sinto medo",
        "Recebi mais um “não” e pensei em parar de tentar"
      ]
    }
  }
};

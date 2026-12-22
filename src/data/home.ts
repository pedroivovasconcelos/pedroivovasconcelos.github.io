/** Copy for the English and Portuguese home pages. Same structure in both languages. */
export type Lang = 'en' | 'pt';

const LINKEDIN = 'https://www.linkedin.com/in/pedro-ivo-vasconcelos-bb4632a5/';
const GITHUB = 'https://github.com/pedroivovasconcelos';
const GAMES = 'https://workslop-games.vercel.app/games';
export const links = { LINKEDIN, GITHUB };

export const home = {
  en: {
    title: 'Pedro Ivo Vasconcelos, data engineer',
    description:
      'Pedro Ivo Vasconcelos is a data engineer at Playlist who trained in control engineering at UFMG. See his work and open the 3D games and web apps he builds.',
    hero: {
      heading: 'I keep data platforms on target.',
      lead: 'I’m Pedro Ivo, a data engineer at Playlist. I studied control engineering, where the job is to hold a system steady while the world pushes on it. Snowflake and shower heaters have more in common than you’d think.',
      projects: 'See the projects',
      resume: 'Read my resume',
    },
    loop: {
      caption: 'Try to upset it. A controller, simulated in your browser, keeps the shower at the temperature you ask for.',
      canvas: 'Chart of water temperature following its target, with heater power below it',
      target: 'Target',
      gain: 'Controller',
      calm: 'calm',
      nervous: 'nervous',
      cold: 'Open a cold tap',
      labels: { heater: 'Heater power', pause: 'Pause', resume: 'Resume' },
    },
    projects: {
      heading: 'Open one and play with it',
      lead: 'I design and build these outside work. Everything here runs in the browser, and the pictures and clips were captured from the real thing.',
      games: {
        name: 'Work & Slop Games',
        text: 'Thirteen 3D games and simulators that start without an install or an account.',
        link: 'Browse all 13 games',
        href: 'https://workslop-games.vercel.app/',
        items: [
          { img: 'kerbline', name: 'Kerbline', text: 'Arcade racing through a salt desert', href: `${GAMES}/kerbline/`, alt: 'Red car racing between striped desert mountains at sunset in Kerbline' },
          { img: 'vila-cct', name: 'Vila do CCT', text: 'A village whose people work, eat and sleep on their own', href: `${GAMES}/vila-cct/`, alt: 'Red-roofed village with fields, a river and a windmill in Vila do CCT' },
          { img: 'sternafly', name: 'SternaFly', text: 'Fly around the world as an Arctic tern', href: `${GAMES}/sternafly/`, alt: 'Birds flying near Christ the Redeemer in SternaFly' },
          { img: 'atol-estrela', name: 'Atol Estrela', text: 'A capybara and her pup solve island puzzles', href: `${GAMES}/atol-estrela/`, alt: 'Capybara about to push a star block to a locked gate in Atol Estrela', small: true },
          { img: 'parque-aurora', name: 'Pirueta 99', text: 'Build a theme park and ride it', href: `${GAMES}/roller-coaster/`, alt: 'Wooden roller coaster and rides in Pirueta 99', small: true },
          { img: 'bioscope', name: 'BioScope 3D', text: 'Take the human body apart, layer by layer', href: `${GAMES}/bio-body-3d/`, alt: 'Heart, lungs and blood vessels in BioScope 3D', small: true },
        ],
      },
      apps: [
        { img: 'habitat-os', clip: true, name: 'HabitatOS', text: 'Visit Niemeyer’s Copan building in 3D: the facade, the floor plans and furnished apartments you can walk through.', link: 'Visit the Copan', href: 'https://habitat-os-3d.vercel.app/', alt: 'The curved Copan building among simplified blocks of São Paulo', wide: true },
        { img: 'sternaway', name: 'SternaWay', text: 'A trip planner that turns your dates and pace into an itinerary you can edit.', link: 'Plan a trip', href: 'https://sternaway.vercel.app/en', alt: 'SternaWay trip form beside a map of Sydney' },
        { img: 'dioio', name: 'Dióio', text: 'A property search for Brazilian cities that shows where each listing came from and when it was checked.', link: 'Search properties', href: 'https://dioio.vercel.app/', alt: 'Dióio home page with city filters and an illustrated city block' },
        { img: 'duupy', clip: true, name: 'DUUPY', text: 'The site of a concept fashion studio, tuned like a pirate TV station. Clothes and models are fictional.', link: 'See the collection', href: 'https://duupy.vercel.app/', alt: 'DUUPY collection page with chrome lettering and lookbook windows', wide: true },
      ],
      studio: { text: 'Quantorin is the studio name I publish these under.', link: 'Visit Quantorin', href: 'https://quantorin-ai.vercel.app/' },
    },
    work: {
      heading: 'What I do at work',
      lead: 'I’m on the Data Platform Engineering team at Playlist (formerly Mindbody).',
      items: [
        { name: 'Keep Snowflake reliable', text: 'I work on platform reliability and on incident investigations that use Snowflake Cortex to get to a root cause sooner.' },
        { name: 'Give AI access without widening it', text: 'I contribute to read-only Model Context Protocol access that goes through OAuth, existing Snowflake roles and dynamic masking.' },
        { name: 'Automate the routine', text: 'I build Python and Streamlit-in-Snowflake tools, such as a self-service workflow for access reviews.' },
      ],
      before: 'Before that, at CI&T, I helped cut Snowflake storage by about 60% and PostgreSQL query latency by up to 90%.',
      link: 'See my full experience',
    },
    early: {
      heading: 'Where it started',
      lead: 'Public code from my engineering degree and first prototypes. The drawings illustrate the idea behind each one; they are not measured data.',
      items: [
        { art: 'shower', name: 'Shower controller', text: 'The lab behind the chart at the top: a real-time loop in Python reading and driving a National Instruments board.', repo: 'laboratorio_de_controle_ii_chuveiro' },
        { art: 'ph', name: 'pH plant control', text: 'Notebooks that model a neutralisation plant and design digital controllers for it.', repo: 'controledigitalUFMG' },
        { art: 'fall', name: 'MinewBLE', text: 'An AWS Lambda prototype that reads badge accelerometers and flags a possible fall.', repo: 'MinewBLE' },
        { art: 'convoy', name: 'CarPlatooning', text: 'An early graduation-project prototype for vehicle convoys in the CARLA simulator.', repo: 'CarPlatooning' },
        { art: 'invaders', name: 'Space Invaders', text: 'A 2019 Pygame version where screen, ship and aliens each run in their own thread.', repo: 'SpaceInavders' },
      ],
    },
    about: {
      heading: 'About me',
      photo: 'Pedro Ivo Vasconcelos smiling, wearing a cap and a white T-shirt',
      text: [
        'I live in Belo Horizonte, Brazil, and work remotely. My degree is in Control and Automation Engineering from UFMG.',
        'It shaped how I look at data platforms: monitoring is the sensor, alerts are the feedback, and a change without a way to measure it is a guess.',
        'After hours I build games, 3D scenes and web apps, with AI tools as part of the process.',
      ],
      link: 'More about me',
    },
    contact: {
      heading: 'Say hello',
      text: 'LinkedIn is the fastest way to reach me. I’m happy to talk about data platforms, reliability and putting AI to work on production data.',
      linkedin: 'Message me on LinkedIn',
      github: 'See my GitHub',
    },
  },
  pt: {
    title: 'Pedro Ivo Vasconcelos, engenheiro de dados',
    description:
      'Pedro Ivo Vasconcelos é engenheiro de dados na Playlist, formado em Engenharia de Controle e Automação pela UFMG. Veja o trabalho dele e abra os jogos 3D e apps que ele cria.',
    hero: {
      heading: 'Eu mantenho plataformas de dados no alvo.',
      lead: 'Sou o Pedro Ivo, engenheiro de dados na Playlist. Estudei engenharia de controle, em que o trabalho é manter um sistema estável enquanto o mundo empurra. Snowflake e chuveiro elétrico têm mais em comum do que parece.',
      projects: 'Ver os projetos',
      resume: 'Ler o currículo (em inglês)',
    },
    loop: {
      caption: 'Tente atrapalhar. Um controlador, simulado no seu navegador, mantém o chuveiro na temperatura que você pedir.',
      canvas: 'Gráfico da temperatura da água seguindo o alvo, com a potência do aquecedor embaixo',
      target: 'Alvo',
      gain: 'Controlador',
      calm: 'calmo',
      nervous: 'nervoso',
      cold: 'Abrir a torneira fria',
      labels: { heater: 'Potência do aquecedor', pause: 'Pausar', resume: 'Continuar' },
    },
    projects: {
      heading: 'Abra um e brinque',
      lead: 'Eu projeto e construo tudo isto fora do trabalho. Tudo roda no navegador, e as imagens e os vídeos foram capturados deles rodando.',
      games: {
        name: 'Work & Slop Games',
        text: 'Treze jogos e simuladores 3D que começam sem instalar nada e sem criar conta.',
        link: 'Ver os 13 jogos',
        href: 'https://workslop-games.vercel.app/',
        items: [
          { img: 'kerbline', name: 'Kerbline', text: 'Corrida arcade num deserto de sal', href: `${GAMES}/kerbline/`, alt: 'Carro vermelho correndo entre montanhas listradas ao pôr do sol no Kerbline' },
          { img: 'vila-cct', name: 'Vila do CCT', text: 'Uma vila em que os moradores trabalham, comem e dormem sozinhos', href: `${GAMES}/vila-cct/`, alt: 'Vila de telhados vermelhos com plantações, rio e moinho na Vila do CCT' },
          { img: 'sternafly', name: 'SternaFly', text: 'Dê a volta ao mundo como uma andorinha-do-ártico', href: `${GAMES}/sternafly/`, alt: 'Aves voando perto do Cristo Redentor no SternaFly' },
          { img: 'atol-estrela', name: 'Atol Estrela', text: 'Uma capivara e seu filhote resolvem enigmas numa ilha', href: `${GAMES}/atol-estrela/`, alt: 'Capivara prestes a empurrar um bloco com estrela até um portão trancado no Atol Estrela', small: true },
          { img: 'parque-aurora', name: 'Pirueta 99', text: 'Monte um parque de diversões e ande nele', href: `${GAMES}/roller-coaster/`, alt: 'Montanha-russa de madeira e brinquedos no Pirueta 99', small: true },
          { img: 'bioscope', name: 'BioScope 3D', text: 'Desmonte o corpo humano, camada por camada', href: `${GAMES}/bio-body-3d/`, alt: 'Coração, pulmões e vasos sanguíneos no BioScope 3D', small: true },
        ],
      },
      apps: [
        { img: 'habitat-os', clip: true, name: 'HabitatOS', text: 'Visite o Copan de Niemeyer em 3D: a fachada, as plantas e apartamentos mobiliados para percorrer a pé.', link: 'Visitar o Copan', href: 'https://habitat-os-3d.vercel.app/', alt: 'O edifício curvo do Copan entre quarteirões simplificados de São Paulo', wide: true },
        { img: 'sternaway', name: 'SternaWay', text: 'Um planejador que transforma suas datas e seu ritmo num roteiro que você pode editar.', link: 'Planejar uma viagem', href: 'https://sternaway.vercel.app/', alt: 'Formulário de viagem do SternaWay ao lado de um mapa de Sydney' },
        { img: 'dioio', name: 'Dióio', text: 'Uma busca de imóveis que mostra de onde veio cada anúncio e quando ele foi conferido.', link: 'Buscar imóveis', href: 'https://dioio.vercel.app/', alt: 'Página inicial do Dióio com filtros de cidade e um quarteirão ilustrado' },
        { img: 'duupy', clip: true, name: 'DUUPY', text: 'O site de um estúdio de moda conceitual, sintonizado como uma TV pirata. Roupas e modelos são fictícios.', link: 'Ver a coleção', href: 'https://duupy.vercel.app/', alt: 'Página da coleção DUUPY com letreiro cromado e janelas de lookbook', wide: true },
      ],
      studio: { text: 'Quantorin é o nome do estúdio com que publico estes projetos.', link: 'Conhecer a Quantorin', href: 'https://quantorin-ai.vercel.app/' },
    },
    work: {
      heading: 'O que faço no trabalho',
      lead: 'Estou na equipe de Data Platform Engineering da Playlist (antiga Mindbody).',
      items: [
        { name: 'Manter o Snowflake confiável', text: 'Trabalho na confiabilidade da plataforma e em investigações de incidentes que usam o Snowflake Cortex para chegar antes à causa.' },
        { name: 'Dar acesso à IA sem abrir demais', text: 'Contribuo com acessos somente leitura via Model Context Protocol, com OAuth, os papéis que já existem no Snowflake e mascaramento dinâmico.' },
        { name: 'Automatizar a rotina', text: 'Crio ferramentas em Python e Streamlit no Snowflake, como um fluxo de autoatendimento para revisar acessos.' },
      ],
      before: 'Antes, na CI&T, ajudei a reduzir o armazenamento no Snowflake em cerca de 60% e a latência de consultas no PostgreSQL em até 90%.',
      link: 'Ver a experiência completa (em inglês)',
    },
    early: {
      heading: 'Onde começou',
      lead: 'Código público da faculdade e dos primeiros protótipos. Os desenhos ilustram a ideia de cada um; não são dados medidos.',
      items: [
        { art: 'shower', name: 'Controlador de chuveiro', text: 'O laboratório por trás do gráfico lá em cima: um laço em tempo real, em Python, que lê e aciona uma placa da National Instruments.', repo: 'laboratorio_de_controle_ii_chuveiro' },
        { art: 'ph', name: 'Controle de uma planta de pH', text: 'Cadernos que modelam uma planta de neutralização e projetam controladores digitais para ela.', repo: 'controledigitalUFMG' },
        { art: 'fall', name: 'MinewBLE', text: 'Um protótipo em AWS Lambda que lê acelerômetros de crachás e avisa de uma possível queda.', repo: 'MinewBLE' },
        { art: 'convoy', name: 'CarPlatooning', text: 'Um protótipo inicial do projeto de fim de curso, com comboios de veículos no simulador CARLA.', repo: 'CarPlatooning' },
        { art: 'invaders', name: 'Space Invaders', text: 'Uma versão de 2019 em Pygame em que tela, nave e alienígenas rodam cada um na sua thread.', repo: 'SpaceInavders' },
      ],
    },
    about: {
      heading: 'Sobre mim',
      photo: 'Pedro Ivo Vasconcelos sorrindo, de boné e camiseta branca',
      text: [
        'Moro em Belo Horizonte e trabalho remoto. Sou formado em Engenharia de Controle e Automação pela UFMG.',
        'O curso mudou como vejo plataformas de dados: o monitoramento é o sensor, os alertas são a realimentação, e uma mudança que não dá para medir é um palpite.',
        'Fora do expediente, faço jogos, cenas 3D e aplicativos web, com ferramentas de IA como parte do processo.',
      ],
      link: 'Mais sobre mim (em inglês)',
    },
    contact: {
      heading: 'Vamos conversar',
      text: 'O LinkedIn é o caminho mais rápido. Gosto de falar sobre plataformas de dados, confiabilidade e IA trabalhando com dados de produção.',
      linkedin: 'Falar comigo no LinkedIn',
      github: 'Ver meu GitHub',
    },
  },
} as const;

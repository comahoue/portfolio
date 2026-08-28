const portrait = document.querySelector('.portrait-placeholder');
if (portrait) {
  portrait.style.backgroundImage = "url('portofoliomarc.png')";
  portrait.style.backgroundSize = 'cover';
  portrait.style.backgroundPosition = 'center 15%';
  portrait.style.fontSize = '0';
}

const responsiveStyles = document.createElement('style');
responsiveStyles.textContent = `
  .contact { overflow: hidden; isolation: isolate; }
  .contact > div, .hero-copy, .project-copy { min-width: 0; }
  .contact h2, .email, .links a { overflow-wrap: anywhere; }
  .email { max-width: 100%; line-height: 1.12; }
  .links, .actions { flex-wrap: wrap; row-gap: 14px; }
  .language-switcher { flex: 0 0 auto; background: #ffd600; border: 3px solid #111; padding: 8px 10px; font-weight: 600; cursor: pointer; box-shadow: 3px 3px 0 #111; }
  .language-switcher:hover { transform: translate(2px, 2px); box-shadow: 1px 1px 0 #111; }

  @media (min-width: 801px) and (max-width: 1050px) {
    .contact { grid-template-columns: 1.15fr .85fr; gap: 36px; padding: 55px 38px; }
    .contact h2 { font-size: clamp(3.1rem, 6.2vw, 5rem); }
    .email { font-size: clamp(1.05rem, 2.15vw, 1.45rem); }
    .hero { grid-template-columns: minmax(0, 1fr) minmax(350px, .82fr); }
    .hero h1 { font-size: clamp(4rem, 7.2vw, 5.2rem); }
    .hero-visual { transform: scale(.88); transform-origin: right center; }
    .project { grid-template-columns: 60px minmax(0, 1fr) 300px; }
  }

  @media (max-width: 800px) {
    .hero { padding-top: 62px; }
    .hero h1 { font-size: clamp(3.15rem, 12.2vw, 4.6rem); letter-spacing: -.09em; }
    .hero .position { line-height: 1.45; }
    .hero-visual { width: 100%; height: 410px; transform: none; margin: 45px 0 0; }
    .yellow-block { width: 78%; height: 340px; right: 5%; top: 25px; }
    .portrait { width: 72%; height: 340px; right: 13%; top: 42px; padding: 13px; }
    .portrait-placeholder { height: 255px; }
    .label-one { right: 0; top: 45px; }
    .label-two { left: 3%; bottom: 34px; }
    .label-three { right: 1%; bottom: 12px; }
    .cross { left: 0; top: 45px; }
    .about h2, .section-heading h2 { overflow-wrap: normal; word-break: normal; }
    .project { width: 100%; }
    .project-copy p { max-width: 100%; }
    .contact { width: calc(100% - 30px); padding: 36px 22px 40px; box-shadow: 7px 7px 0 #111; }
    .contact h2 { font-size: clamp(2.65rem, 12.1vw, 4.4rem); line-height: .9; letter-spacing: -.07em; }
    .contact > div + div { margin-top: 34px; }
    .email { font-size: clamp(1.05rem, 5.1vw, 1.42rem); margin: 27px 0; }
    .links { gap: 12px 18px; }
  }

  @media (max-width: 430px) {
    .availability { display: none; }
    .hero-visual { height: 370px; }
    .yellow-block { height: 305px; }
    .portrait { height: 305px; }
    .portrait-placeholder { height: 225px; }
    .label-one { font-size: .56rem; }
    .label-three { font-size: .54rem; }
    .project, .contact { box-shadow: 6px 6px 0 #111; }
    .process-grid { gap: 9px; }
    .process-grid div { padding: 15px; }
    .footer { align-items: flex-end; }
  }
`;
document.head.appendChild(responsiveStyles);

const copy = {
  en: {
    title: 'MARC. — Digital builder',
    description: 'Marc COMAHOUE — web developer, AI builder and digital entrepreneur based in Benin.',
    strings: {
      'nav a:nth-child(1)': 'Work', 'nav a:nth-child(2)': 'About', 'nav a:nth-child(3)': 'Services', 'nav a:nth-child(4)': 'Contact',
      '.availability': '<i></i> Available for projects', '.eyebrow': '&lt; DEVELOPER /&gt; <b>BASED IN BENIN</b>',
      '.position': 'Web developer <b>•</b> AI builder <b>•</b> Digital creator',
      '.intro': 'I build applications, AI-powered tools and digital experiences that turn ideas into useful products.',
      '.button.dark': 'View my work ↗', '.button.light': "Let's talk",
      '.label-one': 'AI • WEB • AUTOMATION', '.label-three': '● AVAILABLE<br>FOR PROJECTS',
      '.ticker-track': 'WEB DEVELOPMENT <b>✳</b> AI &amp; AUTOMATION <b>✳</b> DIGITAL PRODUCTS <b>✳</b> SAP CONSULTING <b>✳</b> WEB DEVELOPMENT <b>✳</b>',
      '#about .section-label': '01 — ABOUT', '#about h2': "I DON'T JUST<br>WRITE CODE.<br><mark>I BUILD THINGS<br>PEOPLE USE.</mark>",
      '#about .lead': 'At the intersection of technology, product and creativity.',
      '#about .about-grid > div > p:not(.lead)': 'With a degree in computer systems and software, I work as an IT technician, SAP consultant and SaaS product builder. I also explore new ways to create with artificial intelligence, especially in video production.',
      '.terminal div:first-child': '$ whoami', '.terminal div:nth-of-type(2)': 'digital_builder<br>web_developer<br>ai_enthusiast', '.terminal div:nth-of-type(3)': '&gt; currently_building...',
      '.skills .section-label': '02 — TOOLBOX', '#work .section-label': '03 — SELECTED WORK', '#work h2': "THINGS I'VE<br><mark>BUILT.</mark>",
      '.project-orange .project-copy p:not(.tech)': 'A SaaS solution designed to turn business needs into simple, effective digital experiences.',
      '.project-yellow .project-copy h3': 'AI content lab', '.project-yellow .project-copy p:not(.tech)': 'Exploring creative workflows to imagine, produce and publish video content with AI.',
      '.project-orange .project-copy a': 'View project ↗', '.project-yellow .project-copy a': 'Discuss a project ↗',
      '.lab-art span': 'CREATE<br>MORE', '#services .section-label': '04 — SERVICES',
      '.service-list > div:nth-child(1) h3': 'WEB DEVELOPMENT', '.service-list > div:nth-child(2) h3': 'AI SOLUTIONS', '.service-list > div:nth-child(3) h3': 'AUTOMATION', '.service-list > div:nth-child(4) h3': 'DIGITAL PRODUCTS',
      '.service-list > div:nth-child(1) p': 'Modern websites and web applications.', '.service-list > div:nth-child(2) p': 'AI-powered tools and intelligent workflows.', '.service-list > div:nth-child(3) p': 'Systems that reduce repetitive work.', '.service-list > div:nth-child(4) p': 'From concept to functional product.',
      '.process .section-label': '05 — PROCESS', '.process-grid > div:nth-child(1) strong': 'IDEA', '.process-grid > div:nth-child(2) strong': 'STRATEGY', '.process-grid > div:nth-child(3) strong': 'BUILD', '.process-grid > div:nth-child(4) strong': 'LAUNCH',
      '#contact .section-label': "06 — LET'S CONNECT", '#contact h2': "HAVE AN IDEA?<br><span>LET'S BUILD IT.</span>", '.contact > div + div > p:first-child': 'A mission, a product or an idea to challenge? Write to me.', '.email': 'EMAIL ME ↗', '.footer span:nth-child(2)': 'WEB • AI • DIGITAL'
    }
  },
  fr: {
    title: 'MARC. — Créateur digital',
    description: 'Marc COMAHOUE — développeur web, builder IA et entrepreneur digital au Bénin.',
    strings: {
      'nav a:nth-child(1)': 'Projets', 'nav a:nth-child(2)': 'À propos', 'nav a:nth-child(3)': 'Services', 'nav a:nth-child(4)': 'Contact',
      '.availability': '<i></i> Disponible pour projets', '.eyebrow': '&lt; DÉVELOPPEUR /&gt; <b>AU BÉNIN</b>',
      '.position': 'Développeur web <b>•</b> Builder IA <b>•</b> Créateur digital',
      '.intro': 'Je conçois des applications, des outils augmentés par l’IA et des expériences digitales qui transforment les idées en produits utiles.',
      '.button.dark': 'Voir mes projets ↗', '.button.light': 'Parlons-en',
      '.label-one': 'IA • WEB • AUTOMATISATION', '.label-three': '● DISPONIBLE<br>POUR PROJETS',
      '.ticker-track': 'DÉVELOPPEMENT WEB <b>✳</b> IA &amp; AUTOMATISATION <b>✳</b> PRODUITS DIGITAUX <b>✳</b> CONSULTING SAP <b>✳</b> DÉVELOPPEMENT WEB <b>✳</b>',
      '#about .section-label': '01 — À PROPOS', '#about h2': 'JE NE FAIS PAS QUE<br>DU CODE.<br><mark>JE CONSTRUIS DES<br>OUTILS UTILES.</mark>',
      '#about .lead': 'À la croisée de la technologie, du produit et de la création.',
      '#about .about-grid > div > p:not(.lead)': 'Titulaire d’une licence en systèmes informatiques et logiciels, je suis technicien informatique, consultant SAP et créateur de solutions SaaS. J’explore aussi les nouvelles façons de produire avec l’intelligence artificielle, notamment dans la création vidéo.',
      '.terminal div:first-child': '$ qui_suis_je', '.terminal div:nth-of-type(2)': 'créateur_digital<br>développeur_web<br>passionné_ia', '.terminal div:nth-of-type(3)': '&gt; projet_en_cours...',
      '.skills .section-label': '02 — COMPÉTENCES', '#work .section-label': '03 — PROJETS SÉLECTIONNÉS', '#work h2': 'CE QUE J’AI<br><mark>CONSTRUIT.</mark>',
      '.project-orange .project-copy p:not(.tech)': 'Une solution SaaS pensée pour transformer des besoins métier en expériences numériques simples et efficaces.',
      '.project-yellow .project-copy h3': 'Laboratoire IA', '.project-yellow .project-copy p:not(.tech)': 'Exploration de workflows créatifs pour imaginer, produire et publier du contenu vidéo avec l’IA.',
      '.project-orange .project-copy a': 'Voir le projet ↗', '.project-yellow .project-copy a': 'Discuter du projet ↗',
      '.lab-art span': 'CRÉER<br>PLUS', '#services .section-label': '04 — SERVICES',
      '.service-list > div:nth-child(1) h3': 'DÉVELOPPEMENT WEB', '.service-list > div:nth-child(2) h3': 'SOLUTIONS IA', '.service-list > div:nth-child(3) h3': 'AUTOMATISATION', '.service-list > div:nth-child(4) h3': 'PRODUITS DIGITAUX',
      '.service-list > div:nth-child(1) p': 'Sites web et applications modernes.', '.service-list > div:nth-child(2) p': 'Outils IA et processus intelligents.', '.service-list > div:nth-child(3) p': 'Des systèmes qui réduisent le travail répétitif.', '.service-list > div:nth-child(4) p': 'De l’idée au produit fonctionnel.',
      '.process .section-label': '05 — PROCESSUS', '.process-grid > div:nth-child(1) strong': 'IDÉE', '.process-grid > div:nth-child(2) strong': 'STRATÉGIE', '.process-grid > div:nth-child(3) strong': 'CRÉATION', '.process-grid > div:nth-child(4) strong': 'LANCEMENT',
      '#contact .section-label': '06 — CONTACT', '#contact h2': 'UNE IDÉE ?<br><span>CONSTRUISONS-LA.</span>', '.contact > div + div > p:first-child': 'Une mission, un produit ou une idée à challenger ? Écris-moi.', '.email': 'M’ÉCRIRE ↗', '.footer span:nth-child(2)': 'WEB • IA • DIGITAL'
    }
  }
};

function setLanguage(language, updateUrl = false) {
  const selected = copy[language] ? language : 'en';
  const translation = copy[selected];

  document.documentElement.lang = selected;
  document.title = translation.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', translation.description);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', translation.description);

  Object.entries(translation.strings).forEach(([selector, html]) => {
    const element = document.querySelector(selector);
    if (element) element.innerHTML = html;
  });

  const switcher = document.querySelector('.language-switcher');
  if (switcher) {
    switcher.textContent = selected === 'fr' ? 'EN' : 'FR';
    switcher.setAttribute('aria-label', selected === 'fr' ? 'Afficher le site en anglais' : 'Display the site in French');
  }

  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', selected);
    history.replaceState({}, '', url);
  }
}

const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
const browserLanguage = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
const initialLanguage = ['fr', 'en'].includes(requestedLanguage) ? requestedLanguage : browserLanguage.startsWith('fr') ? 'fr' : 'en';

const switcher = document.createElement('button');
switcher.className = 'language-switcher mono';
switcher.type = 'button';
document.querySelector('.nav')?.appendChild(switcher);
switcher.addEventListener('click', () => setLanguage(document.documentElement.lang === 'fr' ? 'en' : 'fr', true));
setLanguage(initialLanguage);

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => document.body.classList.add('navigated'));
});

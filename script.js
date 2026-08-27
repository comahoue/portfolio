const portrait = document.querySelector('.portrait-placeholder');
const responsiveStyles = document.createElement('style');
responsiveStyles.textContent = `
  .contact { overflow: hidden; isolation: isolate; }
  .contact > div { min-width: 0; }
  .contact h2, .email, .links a { overflow-wrap: anywhere; }
  .email { max-width: 100%; line-height: 1.12; }
  .links { flex-wrap: wrap; row-gap: 14px; }
  .language-switcher { flex: 0 0 auto; }
  @media (min-width: 801px) and (max-width: 1050px) {
    .contact { grid-template-columns: 1.15fr .85fr; gap: 36px; padding: 55px 38px; }
    .contact h2 { font-size: clamp(3.1rem, 6.2vw, 5rem); }
    .email { font-size: clamp(1.05rem, 2.15vw, 1.45rem); }
    .hero { grid-template-columns: 1fr .82fr; }
    .hero h1 { font-size: clamp(4rem, 7.2vw, 5.2rem); }
    .hero-visual { transform: scale(.9); transform-origin: right center; }
  }
  @media (max-width: 800px) {
    .hero h1 { font-size: clamp(3.15rem, 12.2vw, 4.6rem); letter-spacing: -.09em; }
    .contact { width: calc(100% - 30px); padding: 36px 22px 40px; box-shadow: 7px 7px 0 #111; }
    .contact h2 { font-size: clamp(2.65rem, 12.1vw, 4.4rem); line-height: .9; letter-spacing: -.07em; }
    .contact > div + div { margin-top: 34px; }
    .email { font-size: clamp(1.05rem, 5.1vw, 1.42rem); margin: 27px 0; }
    .links { gap: 12px 18px; }
  }
  @media (max-width: 430px) {
    .availability { display: none; }
    .hero-visual { transform: scale(.76); margin-bottom: -48px; }
    .project, .contact { box-shadow: 6px 6px 0 #111; }
  }
`;
document.head.appendChild(responsiveStyles);

if (portrait) {
  portrait.style.backgroundImage = "url('portofoliomarc.png')";
  portrait.style.backgroundSize = 'cover';
  portrait.style.backgroundPosition = 'center 15%';
  portrait.style.fontSize = '0';
}

const translations = {
  fr: {
    'nav a:nth-child(1)': 'Projets', 'nav a:nth-child(2)': 'À propos', 'nav a:nth-child(3)': 'Services', 'nav a:nth-child(4)': 'Contact',
    '.availability': '● Disponible pour projets', '.eyebrow': '&lt; DÉVELOPPEUR /&gt; <b>AU BÉNIN</b>',
    '.position': 'Développeur web <b>•</b> Builder IA <b>•</b> Créateur digital',
    '.intro': 'Je conçois des applications, des outils augmentés par l’IA et des expériences digitales qui transforment les idées en produits utiles.',
    '.button.dark': 'Voir mes projets ↗', '.button.light': 'Parlons-en',
    '.ticker-track': 'DÉVELOPPEMENT WEB <b>✳</b> IA &amp; AUTOMATISATION <b>✳</b> PRODUITS DIGITAUX <b>✳</b> CONSULTING SAP <b>✳</b> DÉVELOPPEMENT WEB <b>✳</b>',
    '#about .section-label': '01 — À PROPOS', '#about h2': 'JE NE FAIS PAS QUE<br>ÉCRIRE DU CODE.<br><mark>JE CONSTRUIS DES<br>CHOSES UTILES.</mark>',
    '#about .lead': 'À la croisée de la technologie, du produit et de la création.',
    '#about .about-grid > div > p:not(.lead)': 'Titulaire d’une licence en systèmes informatiques et logiciels, je suis technicien informatique, consultant SAP et créateur de solutions SaaS. J’explore les nouvelles façons de produire avec l’intelligence artificielle, notamment dans la création vidéo.',
    '.skills .section-label': '02 — COMPÉTENCES', '#work .section-label': '03 — PROJETS SÉLECTIONNÉS', '#work h2': 'CE QUE J’AI<br><mark>CONSTRUIT.</mark>',
    '.project-orange .project-copy p:not(.tech)': 'Une solution SaaS pensée pour transformer des besoins métier en expériences numériques simples et efficaces.',
    '.project-yellow .project-copy p:not(.tech)': 'Exploration de nouveaux workflows créatifs pour imaginer, produire et publier du contenu vidéo avec l’IA.',
    '.project-orange .project-copy a': 'Voir le projet ↗', '.project-yellow .project-copy a': 'Discuter du projet ↗',
    '#services .section-label': '04 — SERVICES', '.service-list > div:nth-child(1) h3': 'DÉVELOPPEMENT WEB', '.service-list > div:nth-child(2) h3': 'SOLUTIONS IA', '.service-list > div:nth-child(3) h3': 'AUTOMATISATION', '.service-list > div:nth-child(4) h3': 'PRODUITS DIGITAUX',
    '.service-list > div:nth-child(1) p': 'Sites web et applications modernes.', '.service-list > div:nth-child(2) p': 'Outils IA et workflows intelligents.', '.service-list > div:nth-child(3) p': 'Des systèmes qui réduisent le travail répétitif.', '.service-list > div:nth-child(4) p': 'De l’idée au produit fonctionnel.',
    '.process .section-label': '05 — PROCESSUS', '#contact .section-label': '06 — CONTACT', '#contact h2': 'UNE IDÉE ?<br><span>CONSTRUISONS-LA.</span>', '.contact > div + div > p:first-child': 'Une mission, un produit ou une idée à challenger ? Écris-moi.', '.email': 'M’ÉCRIRE ↗', '.footer span:nth-child(2)': 'WEB • IA • DIGITAL'
  }
};

function setLanguage(language) {
  document.documentElement.lang = language;
  document.title = language === 'fr' ? 'MARC. — Créateur digital' : 'MARC. — Digital builder';
  if (language === 'fr') Object.entries(translations.fr).forEach(([selector, html]) => {
    const element = document.querySelector(selector);
    if (element) element.innerHTML = html;
  });
  const switcher = document.querySelector('.language-switcher');
  if (switcher) switcher.textContent = language === 'fr' ? 'EN' : 'FR';
  localStorage.setItem('portfolio-language', language);
}

const browserLanguage = (navigator.languages?.[0] || navigator.language || 'fr').toLowerCase();
const savedLanguage = localStorage.getItem('portfolio-language');
const initialLanguage = savedLanguage || (browserLanguage.startsWith('fr') ? 'fr' : 'en');
const switcher = document.createElement('button');
switcher.className = 'language-switcher mono';
switcher.type = 'button';
switcher.setAttribute('aria-label', 'Changer de langue');
switcher.style.cssText = 'background:#ffd600;border:3px solid #111;padding:8px 10px;font-weight:600;cursor:pointer;';
document.querySelector('.nav')?.appendChild(switcher);
switcher.addEventListener('click', () => setLanguage(document.documentElement.lang === 'fr' ? 'en' : 'fr'));
setLanguage(initialLanguage);

document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', () => document.body.classList.add('navigated')));

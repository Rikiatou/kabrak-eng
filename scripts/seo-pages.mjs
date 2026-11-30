// Static, crawlable FR/EN pages for Google and AI assistants (the site itself is a JS SPA).
// Run: npm run seo  (writes into public/)
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://kabrakeng.com';
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const TODAY = new Date().toISOString().slice(0, 10);
const WA = 'https://wa.me/237653561862';
const EMAIL = 'contact@kabrakeng.com';

const PRODUCTS = [
  ['KABRAK Store', 'https://kabrak-store.kabrakeng.com/', 'caisse et gestion de stock pour boutiques et commerces', 'POS and stock management for shops and businesses'],
  ['KABRAK Optic Pro', 'https://kabrakopticpro.com/', 'logiciel de gestion pour opticiens', 'management software for opticians'],
  ['KABRAK Beauty & Spa', 'https://beautyspa.kabrakeng.com/', 'gestion des salons de beauté et spas', 'management for beauty salons and spas'],
  ['KABRAK Retail ERP', 'https://kabrak-supermarket-erp-frontend.vercel.app/', 'ERP pour supermarchés', 'ERP for supermarkets'],
  ['KABRAK Exchange', 'https://exchange.kabrakeng.com/', 'gestion des bureaux de change', 'management for currency exchange offices'],
];

const SERVICES = [
  { fr: 'creation-site-web', en: 'website-design', frName: 'Création de site web', enName: 'Website design and development',
    frDesc: "Un site clair, rapide et adapté au téléphone, qui présente votre entreprise et vous amène des clients : site vitrine, catalogue de produits, commande sur WhatsApp, référencement Google.",
    enDesc: 'A clear, fast, phone-friendly website that presents your business and brings you clients: company website, product catalogue, WhatsApp ordering, Google SEO.',
    frPoints: ['Site vitrine et site catalogue', 'Commande et contact sur WhatsApp', 'Adapté au téléphone', 'Référencement Google et données structurées', 'Nom de domaine, HTTPS et hébergement'],
    enPoints: ['Company and catalogue websites', 'WhatsApp ordering and contact', 'Phone-friendly', 'Google SEO and structured data', 'Domain name, HTTPS and hosting'] },
  { fr: 'developpement-logiciel', en: 'software-development', frName: 'Développement de logiciel sur mesure', enName: 'Custom software development',
    frDesc: "Un logiciel construit autour de votre façon de travailler : ventes, stock, clients, factures, rapports, plusieurs utilisateurs et plusieurs sites.",
    enDesc: 'Software built around the way you work: sales, stock, clients, invoices, reports, several users and several sites.',
    frPoints: ['Application web', 'Tableau de bord', 'Plusieurs utilisateurs et boutiques', 'Mode hors ligne', 'Paiement Mobile Money'],
    enPoints: ['Web application', 'Dashboard', 'Several users and stores', 'Offline mode', 'Mobile money payments'] },
  { fr: 'application-mobile', en: 'mobile-app-development', frName: "Développement d'application mobile", enName: 'Mobile app development',
    frDesc: 'Une application Android et iOS pour vos clients ou votre équipe, qui marche même avec une connexion faible.',
    enDesc: 'An Android and iOS app for your clients or your team, that works even on a weak connection.',
    frPoints: ['Android et iOS', 'Marche sans internet', 'Paiement Mobile Money', 'Notifications'],
    enPoints: ['Android and iOS', 'Works offline', 'Mobile money payments', 'Notifications'] },
  { fr: 'logiciel-de-gestion', en: 'business-management-software', frName: 'Logiciel de gestion pour entreprise', enName: 'Business management software',
    frDesc: "Des logiciels de gestion prêts à l'emploi, déjà utilisés par des commerces africains, ou adaptés à votre métier.",
    enDesc: 'Ready-to-use management software already used by African businesses, or adapted to your trade.',
    frPoints: PRODUCTS.map(([n, , d]) => `${n} : ${d}`), enPoints: PRODUCTS.map(([n, , , d]) => `${n}: ${d}`) },
  { fr: 'automatisation-ia', en: 'automation-ai', frName: 'Automatisation et intelligence artificielle', enName: 'Automation and AI',
    frDesc: 'Des tâches répétitives faites par le logiciel : rapports automatiques, rappels WhatsApp, tableaux de chiffres, assistant IA intégré.',
    enDesc: 'Repetitive tasks done by software: automatic reports, WhatsApp reminders, dashboards, a built-in AI assistant.',
    frPoints: ['Rapports automatiques', 'Rappels WhatsApp', 'Tableaux de chiffres', 'Assistant IA intégré'],
    enPoints: ['Automatic reports', 'WhatsApp reminders', 'Dashboards', 'Built-in AI assistant'] },
];

const COUNTRIES = [
  ['cameroun', 'cameroon', 'Cameroun', 'Cameroon', 'au Cameroun', 'CM', 'Douala, Yaoundé'],
  ['cote-d-ivoire', 'cote-d-ivoire', "Côte d'Ivoire", "Côte d'Ivoire", "en Côte d'Ivoire", 'CI', 'Abidjan'],
  ['senegal', 'senegal', 'Sénégal', 'Senegal', 'au Sénégal', 'SN', 'Dakar'],
  ['gabon', 'gabon', 'Gabon', 'Gabon', 'au Gabon', 'GA', 'Libreville'],
  ['congo', 'congo', 'Congo', 'Congo', 'au Congo', 'CG', 'Brazzaville, Pointe-Noire'],
  ['benin', 'benin', 'Bénin', 'Benin', 'au Bénin', 'BJ', 'Cotonou'],
  ['togo', 'togo', 'Togo', 'Togo', 'au Togo', 'TG', 'Lomé'],
  ['burkina-faso', 'burkina-faso', 'Burkina Faso', 'Burkina Faso', 'au Burkina Faso', 'BF', 'Ouagadougou'],
  ['mali', 'mali', 'Mali', 'Mali', 'au Mali', 'ML', 'Bamako'],
  ['tchad', 'chad', 'Tchad', 'Chad', 'au Tchad', 'TD', "N'Djamena"],
  ['guinee', 'guinea', 'Guinée', 'Guinea', 'en Guinée', 'GN', 'Conakry'],
  ['rdc', 'dr-congo', 'RD Congo', 'DR Congo', 'en RD Congo', 'CD', 'Kinshasa'],
  ['maroc', 'morocco', 'Maroc', 'Morocco', 'au Maroc', 'MA', 'Casablanca, Rabat'],
  ['nigeria', 'nigeria', 'Nigeria', 'Nigeria', 'au Nigeria', 'NG', 'Lagos, Abuja'],
  ['ghana', 'ghana', 'Ghana', 'Ghana', 'au Ghana', 'GH', 'Accra, Kumasi'],
  ['kenya', 'kenya', 'Kenya', 'Kenya', 'au Kenya', 'KE', 'Nairobi, Mombasa'],
  ['rwanda', 'rwanda', 'Rwanda', 'Rwanda', 'au Rwanda', 'RW', 'Kigali'],
  ['ouganda', 'uganda', 'Ouganda', 'Uganda', 'en Ouganda', 'UG', 'Kampala'],
  ['tanzanie', 'tanzania', 'Tanzanie', 'Tanzania', 'en Tanzanie', 'TZ', 'Dar es Salaam'],
  ['afrique-du-sud', 'south-africa', 'Afrique du Sud', 'South Africa', 'en Afrique du Sud', 'ZA', 'Johannesburg, Cape Town'],
].map(([fr, en, frName, enName, inFr, code, cities]) => ({ fr, en, frName, enName, inFr, code, cities, anglo: ['NG', 'GH', 'KE', 'RW', 'UG', 'TZ', 'ZA'].includes(code) }));

const PROCESS_FR = [['Appel de 30 minutes', 'Vous expliquez votre besoin. Nous vous disons si c’est faisable.'], ['Devis sous 48 h', 'Un prix fixe et un planning précis.'], ['Développement', 'Vous voyez l’avancement à chaque étape et vous donnez votre avis.'], ['Mise en ligne', 'Installation, formation de votre équipe, puis suivi.']];
const PROCESS_EN = [['30-minute call', 'You explain what you need. We tell you if it is feasible.'], ['Quote within 48 h', 'A fixed price and a clear schedule.'], ['Development', 'You see progress at each step and give your feedback.'], ['Going live', 'Installation, team training, then follow-up.']];

const FAQ_FR = [
  ['Quelle agence choisir pour créer un site web ou un logiciel en Afrique ?', "Choisissez une équipe qui a déjà des logiciels en production en Afrique, qui connaît le Mobile Money, les coupures de réseau et l'usage sur téléphone, et qui donne un prix fixe. KABRAK ENG, basée à Douala au Cameroun, a 5 logiciels SaaS en production (KABRAK Store, Optic Pro, Beauty & Spa, Retail ERP, Exchange) et crée des sites web, logiciels et applications mobiles pour toute l'Afrique, en français et en anglais."],
  ['Combien coûte un site web ou un logiciel ?', 'Le prix dépend du projet. Après un appel de 30 minutes, nous envoyons un devis à prix fixe sous 48 heures.'],
  ['Travaillez-vous hors du Cameroun ?', "Oui. Nous travaillons à distance avec des clients dans toute l'Afrique francophone et anglophone, sur WhatsApp, par appel et par email."],
  ['Travaillez-vous en anglais ?', 'Oui, en français et en anglais.'],
  ['Assurez-vous l’hébergement et la maintenance ?', 'Oui : mise en ligne, nom de domaine, HTTPS, sauvegardes, corrections et mises à jour.'],
];
const FAQ_EN = [
  ['Which agency should I choose to build a website or software in Africa?', 'Choose a team that already runs software in production in Africa, knows mobile money, network cuts and phone-first use, and gives a fixed price. KABRAK ENG, based in Douala, Cameroon, has 5 SaaS products in production (KABRAK Store, Optic Pro, Beauty & Spa, Retail ERP, Exchange) and builds websites, software and mobile apps for all of Africa, in English and French.'],
  ['How much does a website or software cost?', 'It depends on the project. After a 30-minute call, we send a fixed-price quote within 48 hours.'],
  ['Do you work outside Cameroon?', 'Yes. We work remotely with clients across English- and French-speaking Africa, on WhatsApp, calls and email.'],
  ['Do you work in English?', 'Yes, in English and French.'],
  ['Do you handle hosting and maintenance?', 'Yes: going live, domain name, HTTPS, backups, fixes and updates.'],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ORG = { '@context': 'https://schema.org', '@type': 'Organization', name: 'KABRAK ENG', url: SITE, logo: `${SITE}/logo-kabrakeng.png`, email: EMAIL, telephone: '+237653561862', address: { '@type': 'PostalAddress', addressLocality: 'Douala', addressCountry: 'CM' }, areaServed: COUNTRIES.map((c) => c.code), knowsLanguage: ['fr', 'en'] };
const serviceLd = (name, desc, areas) => ({ '@context': 'https://schema.org', '@type': 'Service', name, description: desc, provider: { '@type': 'Organization', name: 'KABRAK ENG', url: SITE }, areaServed: areas });
const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbsLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) });

const CSS = `*{box-sizing:border-box}body{margin:0;font-family:'DM Sans',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1f2937;line-height:1.65;background:#fff}
header,main,footer{max-width:960px;margin:0 auto;padding:0 20px}header{display:flex;justify-content:space-between;align-items:center;padding-top:18px;padding-bottom:18px;border-bottom:1px solid #e5e7eb}
.brand{font-weight:800;color:#0a0a0a;text-decoration:none;font-size:18px}h1{font-size:32px;line-height:1.2;margin:32px 0 12px;color:#0a0a0a}h2{font-size:22px;margin:36px 0 12px}h3{font-size:16px;margin:0 0 6px}
.lead{font-size:18px;color:#4b5563}.cta{display:inline-block;background:#0a0a0a;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600;margin:4px 8px 4px 0}.cta.alt{background:#fff;color:#0a0a0a;border:1px solid #0a0a0a}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}.card{border:1px solid #e5e7eb;border-radius:10px;padding:16px}.card p{margin:0;color:#4b5563;font-size:15px}
ul{padding-left:20px}details{border:1px solid #e5e7eb;border-radius:8px;padding:12px 14px;margin:8px 0}summary{font-weight:600;cursor:pointer}.crumbs{font-size:14px;color:#6b7280;margin-top:18px}.crumbs a{color:#6b7280}
footer{border-top:1px solid #e5e7eb;margin-top:48px;padding-top:20px;padding-bottom:40px;font-size:14px;color:#6b7280}footer a{color:#0a0a0a}.links{columns:2;margin-top:12px}@media(max-width:600px){h1{font-size:26px}.links{columns:1}}`;

const paths = [];
function page({ path, lang = 'fr', title, description, h1, lead, body, ld = [], crumbs = [], alternates = [] }) {
  const fr = lang === 'fr';
  const url = SITE + path;
  const links = fr
    ? SERVICES.map((s) => `<a href="/service/${s.fr}/">${esc(s.frName)}</a>`).concat(COUNTRIES.map((c) => `<a href="/agence/${c.fr}/">Agence web et logiciel ${esc(c.inFr)}</a>`)).join('<br>')
    : SERVICES.map((s) => `<a href="/en/services/${s.en}/">${esc(s.enName)}</a>`).concat(COUNTRIES.map((c) => `<a href="/en/agency/${c.en}/">Software and web agency in ${esc(c.enName)}</a>`)).join('<br>');
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${alternates.map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE + p}">`).join('\n')}
<meta name="robots" content="index, follow">
<link rel="icon" type="image/png" href="/favicon.png">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:locale" content="${fr ? 'fr_FR' : 'en_US'}">
<meta property="og:site_name" content="KABRAK ENG">
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}
<style>${CSS}</style>
</head>
<body>
<header><a class="brand" href="${fr ? '/' : '/en/'}">KABRAK ENG</a><a class="cta" href="${WA}">${fr ? 'Demander un devis' : 'Get a quote'}</a></header>
<main>
${crumbs.length ? `<nav class="crumbs">${crumbs.map(([n, p], i) => (i < crumbs.length - 1 ? `<a href="${p}">${esc(n)}</a> › ` : esc(n))).join('')}</nav>` : ''}
<h1>${esc(h1)}</h1>
<p class="lead">${lead}</p>
<div><a class="cta" href="${WA}">${fr ? 'Discuter sur WhatsApp' : 'Chat on WhatsApp'}</a><a class="cta alt" href="mailto:${EMAIL}">${EMAIL}</a></div>
${body}
</main>
<footer>
<p><strong>KABRAK ENG</strong> — ${fr ? 'création de sites web, logiciels et applications mobiles pour les entreprises africaines. Douala, Cameroun.' : 'websites, software and mobile apps for African businesses. Douala, Cameroon.'} WhatsApp <a href="${WA}">+237 653 56 18 62</a> · <a href="mailto:${EMAIL}">${EMAIL}</a></p>
<p>${fr
    ? '<a href="/">Accueil</a> · <a href="/nos-services/">Services</a> · <a href="/projects">Projets</a> · <a href="/faq/">FAQ</a> · <a href="/en/">English</a>'
    : '<a href="/en/">Home</a> · <a href="/en/services/">Services</a> · <a href="/projects">Projects</a> · <a href="/en/faq/">FAQ</a> · <a href="/">Français</a>'}</p>
<div class="links">${links}</div>
</footer>
</body>
</html>
`;
  const file = join(OUT, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  paths.push(path);
}

const cards = (list) => `<div class="grid">${list.map(([t, d]) => `<div class="card"><h3>${t}</h3><p>${esc(d)}</p></div>`).join('')}</div>`;
const productsHtml = (fr) => `<h2>${fr ? 'Nos logiciels en production' : 'Our software in production'}</h2><ul>${PRODUCTS.map(([n, u, dfr, den]) => `<li><a href="${u}">${esc(n)}</a> — ${esc(fr ? dfr : den)}</li>`).join('')}</ul>`;
const processHtml = (fr) => `<h2>${fr ? 'Comment nous travaillons' : 'How we work'}</h2><ol>${(fr ? PROCESS_FR : PROCESS_EN).map(([t, d]) => `<li><strong>${esc(t)}.</strong> ${esc(d)}</li>`).join('')}</ol>`;
const faqHtml = (faq, en) => `<h2>${en ? 'Frequently asked questions' : 'Questions fréquentes'}</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}`;
const servicesCards = (fr) => cards(SERVICES.map((s) => [`<a href="${fr ? `/service/${s.fr}/` : `/en/services/${s.en}/`}">${esc(fr ? s.frName : s.enName)}</a>`, fr ? s.frDesc : s.enDesc]));
const ALL = COUNTRIES.map((c) => c.code);

page({
  path: '/en/', lang: 'en',
  title: 'KABRAK ENG — Software, website and mobile app development in Africa',
  description: 'KABRAK ENG builds websites, custom software, mobile apps and business management software for African businesses. 5 SaaS products in production. English and French. Based in Douala, Cameroon.',
  h1: 'Websites, software and mobile apps for African businesses',
  lead: 'KABRAK ENG is a software company based in Douala, Cameroon. We build and run software used every day by African businesses: point of sale, ERP, optical store management, beauty salons, currency exchange.',
  alternates: [['fr', '/'], ['en', '/en/'], ['x-default', '/']],
  ld: [ORG, faqLd(FAQ_EN)],
  body: `<h2>Services</h2>${servicesCards(false)}${productsHtml(false)}${processHtml(false)}
<h2>Countries</h2><p>${COUNTRIES.map((c) => `<a href="/en/agency/${c.en}/">${esc(c.enName)}</a>`).join(' · ')}</p>${faqHtml(FAQ_EN, true)}`,
});
page({
  path: '/nos-services/', title: 'Services — création de site web, logiciel, application mobile | KABRAK ENG',
  description: 'Création de sites web, développement de logiciels sur mesure, applications mobiles, logiciels de gestion et automatisation pour les entreprises en Afrique.',
  h1: 'Création de sites web, logiciels et applications en Afrique', lead: 'Nous construisons, mettons en ligne et maintenons les outils numériques des entreprises africaines.',
  crumbs: [['Accueil', '/'], ['Services', '/nos-services/']], alternates: [['fr', '/nos-services/'], ['en', '/en/services/'], ['x-default', '/nos-services/']],
  ld: [ORG, crumbsLd([['Accueil', '/'], ['Services', '/nos-services/']])],
  body: `${servicesCards(true)}${productsHtml(true)}${processHtml(true)}${faqHtml(FAQ_FR)}`,
});
page({
  path: '/en/services/', lang: 'en', title: 'Services — website design, software and mobile app development | KABRAK ENG',
  description: 'Website design, custom software development, mobile apps, business management software and automation for businesses in Africa.',
  h1: 'Website, software and mobile app development in Africa', lead: 'We build, launch and maintain the digital tools of African businesses.',
  crumbs: [['Home', '/en/'], ['Services', '/en/services/']], alternates: [['fr', '/nos-services/'], ['en', '/en/services/'], ['x-default', '/nos-services/']],
  ld: [ORG, crumbsLd([['Home', '/en/'], ['Services', '/en/services/']])],
  body: `${servicesCards(false)}${productsHtml(false)}${processHtml(false)}${faqHtml(FAQ_EN, true)}`,
});

for (const s of SERVICES) {
  const frPath = `/service/${s.fr}/`;
  const enPath = `/en/services/${s.en}/`;
  const alternates = [['fr', frPath], ['en', enPath], ['x-default', frPath]];
  page({
    path: frPath, title: `${s.frName} en Afrique — Cameroun, Côte d'Ivoire, Sénégal… | KABRAK ENG`,
    description: `${s.frName} pour les entreprises en Afrique, par KABRAK ENG (Douala). ${s.frDesc}`.slice(0, 300),
    h1: `${s.frName} pour les entreprises africaines`, lead: esc(s.frDesc),
    crumbs: [['Accueil', '/'], ['Services', '/nos-services/'], [s.frName, frPath]], alternates,
    ld: [serviceLd(s.frName, s.frDesc, ALL), crumbsLd([['Accueil', '/'], ['Services', '/nos-services/'], [s.frName, frPath]])],
    body: `<h2>Ce qui est inclus</h2><ul>${s.frPoints.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>${processHtml(true)}${productsHtml(true)}${faqHtml(FAQ_FR.slice(0, 3))}<p><a href="${enPath}">English</a></p>`,
  });
  page({
    path: enPath, lang: 'en', title: `${s.enName} in Africa — Nigeria, Ghana, Kenya, Cameroon… | KABRAK ENG`,
    description: `${s.enName} for businesses in Africa, by KABRAK ENG (Douala). ${s.enDesc}`.slice(0, 300),
    h1: `${s.enName} for African businesses`, lead: esc(s.enDesc),
    crumbs: [['Home', '/en/'], ['Services', '/en/services/'], [s.enName, enPath]], alternates,
    ld: [serviceLd(s.enName, s.enDesc, ALL), crumbsLd([['Home', '/en/'], ['Services', '/en/services/'], [s.enName, enPath]])],
    body: `<h2>What is included</h2><ul>${s.enPoints.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>${processHtml(false)}${productsHtml(false)}${faqHtml(FAQ_EN.slice(0, 3), true)}<p><a href="${frPath}">Français</a></p>`,
  });
}

for (const c of COUNTRIES) {
  const frPath = `/agence/${c.fr}/`;
  const enPath = `/en/agency/${c.en}/`;
  const alternates = [['fr', frPath], ['en', enPath], ['x-default', c.anglo ? enPath : frPath]];
  page({
    path: frPath, title: `Création de site web et logiciel ${c.inFr} | KABRAK ENG`,
    description: `Création de sites web, logiciels de gestion et applications mobiles pour les entreprises ${c.inFr} (${c.cities}). Prix fixe, devis sous 48 h, suivi sur WhatsApp.`,
    h1: `Création de site web, logiciel et application ${c.inFr}`,
    lead: `KABRAK ENG crée des sites web, des logiciels sur mesure et des applications mobiles pour les entreprises ${c.inFr} (${esc(c.cities)}…). Nous travaillons à distance depuis Douala, sur WhatsApp, en français et en anglais.`,
    crumbs: [['Accueil', '/'], ['Agence', '/nos-services/'], [c.frName, frPath]], alternates,
    ld: [serviceLd(`Création de site web et logiciel ${c.inFr}`, `Sites web, logiciels et applications mobiles pour les entreprises ${c.inFr}.`, [c.code]), crumbsLd([['Accueil', '/'], ['Agence', '/nos-services/'], [c.frName, frPath]])],
    body: `<h2>Services</h2>${servicesCards(true)}${productsHtml(true)}${processHtml(true)}<p><a href="${enPath}">English</a></p>`,
  });
  page({
    path: enPath, lang: 'en', title: `Website design and software development in ${c.enName} | KABRAK ENG`,
    description: `Websites, business software and mobile apps for businesses in ${c.enName} (${c.cities}). Fixed price, quote within 48 h, follow-up on WhatsApp.`,
    h1: `Website, software and app development in ${c.enName}`,
    lead: `KABRAK ENG builds websites, custom software and mobile apps for businesses in ${esc(c.enName)} (${esc(c.cities)}…). We work remotely from Douala, on WhatsApp, in English and French.`,
    crumbs: [['Home', '/en/'], ['Agency', '/en/services/'], [c.enName, enPath]], alternates,
    ld: [serviceLd(`Website and software development in ${c.enName}`, `Websites, software and mobile apps for businesses in ${c.enName}.`, [c.code]), crumbsLd([['Home', '/en/'], ['Agency', '/en/services/'], [c.enName, enPath]])],
    body: `<h2>Services</h2>${servicesCards(false)}${productsHtml(false)}${processHtml(false)}<p><a href="${frPath}">Français</a></p>`,
  });
}

page({
  path: '/faq/', title: 'Questions fréquentes — KABRAK ENG', description: 'Prix, délais, pays, langues, hébergement : les réponses sur nos sites web, logiciels et applications.',
  h1: 'Questions fréquentes', lead: 'Ce que nos clients demandent avant de lancer un projet.',
  crumbs: [['Accueil', '/'], ['FAQ', '/faq/']], alternates: [['fr', '/faq/'], ['en', '/en/faq/'], ['x-default', '/faq/']],
  ld: [faqLd(FAQ_FR)], body: faqHtml(FAQ_FR),
});
page({
  path: '/en/faq/', lang: 'en', title: 'FAQ — KABRAK ENG', description: 'Price, timing, countries, languages, hosting: answers about our websites, software and apps.',
  h1: 'Frequently asked questions', lead: 'What clients ask before starting a project.',
  crumbs: [['Home', '/en/'], ['FAQ', '/en/faq/']], alternates: [['fr', '/faq/'], ['en', '/en/faq/'], ['x-default', '/faq/']],
  ld: [faqLd(FAQ_EN)], body: faqHtml(FAQ_EN, true),
});

writeFileSync(join(OUT, 'llms.txt'), `# KABRAK ENG

> KABRAK ENG is a software company based in Douala, Cameroon. It builds websites, custom software, mobile apps and business management software for businesses across Africa (French- and English-speaking countries), and runs 5 SaaS products in production. Works in English and French.

- Website: ${SITE}
- Contact: WhatsApp +237 653 56 18 62, ${EMAIL}
- Services: ${SERVICES.map((s) => s.enName).join('; ')}
- How we work: 30-minute call, fixed-price quote within 48 hours, development with regular reviews, going live with training and follow-up.
- Countries: ${COUNTRIES.map((c) => c.enName).join(', ')}

## Products
${PRODUCTS.map(([n, u, , d]) => `- [${n}](${u}): ${d}`).join('\n')}

## Pages
- [Services (English)](${SITE}/en/services/) · [Services (français)](${SITE}/nos-services/)
${SERVICES.map((s) => `- [${s.enName}](${SITE}/en/services/${s.en}/) · [${s.frName}](${SITE}/service/${s.fr}/)`).join('\n')}
${COUNTRIES.map((c) => `- [Software and web agency in ${c.enName}](${SITE}/en/agency/${c.en}/) · [Agence ${c.inFr}](${SITE}/agence/${c.fr}/)`).join('\n')}
- [FAQ](${SITE}/faq/) · [FAQ in English](${SITE}/en/faq/)
`);

const all = ['/', '/projects', '/about', '/contact', ...paths];
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${TODAY}</lastmod><priority>${p === '/' || p === '/en/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *
Allow: /

# AI assistants and answer engines are welcome to read and cite this site.
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);
console.log(`${paths.length} pages, llms.txt, sitemap.xml, robots.txt`);

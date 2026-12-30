/* Doxologie · app web interactive (reprise de l'app iPhone, novembre 2026) */
(function () {
'use strict';
const D = window.DX, V = window.VIDEOS, F = window.FOND;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), defile = $('#defile'), haut = $('#haut'), onglets = $('#onglets');
const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- état (gardé sur l'appareil) ---------- */
const lire = (k, d) => { try { const v = localStorage.getItem('dx2-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const ecrire = (k, v) => { try { localStorage.setItem('dx2-' + k, JSON.stringify(v)); } catch (e) {} };
/* début du jour (Réglages) : à minuit, ou la veille au soir comme dans l'Église, où le jour commence aux vêpres (18 h ici).
   veilleSoir vaut 1 quand, le soir, on est déjà au lendemain ; AUJ est le jour de démonstration du 26 novembre, ou le 27 dans ce cas */
const HEURE_VEPRES = 18;
let debutJour = lire('debutJour', 'minuit');
const veilleSoir = () => debutJour === 'vepres' && new Date().getHours() >= HEURE_VEPRES ? 1 : 0;
const maintenantEglise = () => { const d = new Date(); d.setDate(d.getDate() + veilleSoir()); return d; };
const aujDe = () => veilleSoir() ? '2026-11-27' : '2026-11-26';
let AUJ = aujDe();
const etat = {
  compte: window.INTENTIONS && window.INTENTIONS.actif && !window.INTENTIONS.connecte() ? null : lire('compte', null), /* avec le serveur, pas de compte sans vraie connexion */
  fondCarte: lire('fondCarte', 'plan'),
  jour: AUJ, menu: false, pile: [],
  theme: lire('theme', 'auto'), calendrier: lire('calendrier', 'revise'), bibAff: lire('bibAff', 'versets'), titresTrad: lire('titresTrad', true), semaine: lire('semaine', 'lundi'), usage: lire('usage', 'slave'),
  police: lire('police', 18), bilingue: lire('bilingue', false), latinSeul: lire('latinSeul', false), langue2: lire('langue2', 'grc'), langue1: lire('langue1', 'fr'), fondBible: lire('fondBible', 'auto'), continue: lire('continue', false),
  nfVidees: lire('nfVidees', false), nfLues: lire('nfLues', []), badges: lire('badgesRel', {}), badgesPhoto: lire('badgesPhoto', {}), favs: lire('favs', {}), journal: lire('journal', {}), pels: lire('pels', null), ctrlPlie: true,
  surl: lire('surl', {}), notes: lire('notes', {}), favoris: lire('favoris', []), favRadio: lire('favRadio', []), signets: lire('signets', []),
  notifs: Object.assign({ matin: true, verset: true, lectures: true, soir: true, jeunes: true, fetes: true, patron: true, annonces: true }, lire('notifs', {})),
  /* heures des notifications, au choix ; celles du matin et du soir règlent aussi la carte « À cette heure » (prière du matin / du soir) */
  heures: Object.assign({ matin: '06:00', verset: '07:00', soir: '18:00', fetes: '08:00' }, lire('heures', {})),
  ongletSaints: 'synaxaire', verset: null, filtreVideos: 'Toutes', mois: [2026, 10], jourChoisi: null, filtreJur: null,
  carte: null, filtreSauv: 'toutes', paroisse: lire('paroisse', null)
};

/* ---------- icônes ---------- */
const sv = (d, w = 22, extra = '') => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
/* Bible, verset choisi : une seule série d'icônes (même hauteur, même trait, mêmes arrondis) */
const IS = (() => {
  const s = d => sv(d, 24).replace('stroke-width="1.8"', 'stroke-width="1.7"');
  const sig = 'M8.6 3.75h6.8A2.35 2.35 0 0 1 17.75 6.1v13.2a.95.95 0 0 1-1.52.76L12 16.9l-4.23 3.16a.95.95 0 0 1-1.52-.76V6.100A2.35 2.35 0 0 1 8.600 3.750z';
  const cra = 'M18.350 4.350a1.900 1.900 0 0 1 2.700 2.700l-8.150 8.150-3.500.8.8-3.500z';
  const feu = 'M12.500 4.750H7A2.750 2.750 0 0 0 4.250 7.500v10A2.750 2.750 0 0 0 7 20.250h10a2.750 2.750 0 0 0 2.750-2.750V12';
  return {
    signet: s(`<path d="${sig}"/>`), signetPlein: s(`<path d="${sig}" fill="currentColor"/>`),
    note: s(`<path d="${feu}"/><path d="${cra}"/>`), notePlein: s(`<path d="${feu}"/><path d="${cra}" fill="currentColor"/>`),
    copier: s('<rect x="8.750" y="8.750" width="11.500" height="11.500" rx="2.750"/><path d="M15.250 8.750V6.500a2.750 2.750 0 0 0-2.750-2.750h-6A2.750 2.750 0 0 0 3.750 6.500v6a2.750 2.750 0 0 0 2.750 2.750h2.250"/>'),
    partage: s('<path d="M12 14.500V3.750M8.250 7.250L12 3.500l3.750 3.750"/><path d="M8 10.750H7a2.250 2.250 0 0 0-2.250 2.250v5A2.250 2.250 0 0 0 7 20.250h10A2.250 2.250 0 0 0 19.250 18v-5A2.250 2.250 0 0 0 17 10.750h-1"/>'),
    coche: s('<path d="M5 12.750l4.500 4.500L19 7.500"/>')
  };
})();
const I = {
  loupe: sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 24),
  menu: sv('<path d="M4 7h16M4 12h16M4 17h16"/>', 24),
  croix: sv('<path d="M6 6l12 12M18 6L6 18"/>', 22),
  cloche: sv('<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 004 0"/>', 22),
  rouage: sv('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>', 22),
  gauche: sv('<path d="M15 5l-7 7 7 7"/>', 22), droite: sv('<path d="M9 5l7 7-7 7"/>', 20), bas: sv('<path d="M6 9l6 6 6-6"/>', 16),
  fleche: sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 20), flecheG: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>', 22),
  coeur: sv('<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>', 22),
  partage: sv('<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8.5 11H6.5a1.5 1.5 0 00-1.5 1.5v6.5A1.5 1.5 0 006.5 20.5h11a1.5 1.5 0 001.5-1.5v-6.5a1.5 1.5 0 00-1.5-1.5h-2"/>', 22),
  envoyer: sv('<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6"/>', 22),
  drapeau: sv('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', 18),
  signet: sv('<path d="M7 3.5h10v17l-5-3.6-5 3.6z"/>', 22), signetPlein: sv('<path d="M7 3.5h10v17l-5-3.6-5 3.6z" fill="currentColor"/>', 22), crayon: sv('<path d="M4 20l1-4 11-11 3 3-11 11z"/><path d="M14 6l3 3"/>', 22),
  copier: sv('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>', 22),
  note: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.2 10.6V7.4L13.6 3.8H6.1A1.6 1.6 0 004.5 5.4v13.2a1.6 1.6 0 001.6 1.6h6.6"/><path d="M13.6 3.8v3.6h3.6"/><path d="M7.6 8.4h3.4M7.6 11.6h6.4M7.6 14.8h5"/><path d="M19.6 12.6l1.3 1.3-6 6-2.3.6.6-2.3z"/><path d="M18.3 13.9l1.3 1.3"/></svg>',
  notePlein: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.1 3.2h7.2v3.1c0 .9.7 1.6 1.6 1.6h3v3.3l-5.8 5.8-.9 3.6H6.1a2.2 2.2 0 01-2.2-2.2V5.4c0-1.2 1-2.2 2.2-2.2z"/><path fill="currentColor" d="M14.6 3.4l3.1 3.1h-2.6a.5.5 0 01-.5-.5z"/><path stroke="var(--carte)" stroke-width="1.6" stroke-linecap="round" fill="none" d="M7.4 8.6h3.6M7.4 11.8h6.2M7.4 15h4.2"/><path fill="currentColor" d="M20 11.9l1.6 1.6c.3.3.3.8 0 1.1l-6.3 6.3-3.1.8.8-3.1 6.3-6.3c.2-.3.6-.3.7-.4z"/></svg>',
  bulle: sv('<path d="M4 12a8 8 0 1114.9 4L20 20l-4.2-1.1A8 8 0 014 12z"/>', 18),
  info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 18),
  langue: sv('<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 3-2 6-6 8"/><path d="M13 20l4-9 4 9M14.5 17h5"/>', 20),
  carteLivre: sv('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>', 22),
  liste: sv('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>', 24),
  position: `<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3L3 10.5l7.5 3 3 7.5z" fill="#1d6ff2"/></svg>`,
  calques: sv('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17.5l9 5 9-5" opacity=".0"/>', 24),
  mail: sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>', 20),
  tel: sv('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>', 20),
  nav: sv('<path d="M21 3L3 10.5l7.5 3 3 7.5z"/>', 20),
  globe: sv('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>', 22),
  soleil: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>', 20),
  lune: sv('<path d="M19.5 14.5A8 8 0 019.5 4.5a8 8 0 1010 10z"/>', 20),
  luneP: sv('<path d="M19.5 14.5A8 8 0 019.5 4.5a8 8 0 1010 10z" fill="currentColor"/>', 20),
  cal: sv('<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M8.5 3v4M15.5 3v4M4 10h16"/>', 20),
  yt: sv('<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M10.5 9.5l4 2.5-4 2.5z"/>', 22),
  insta: sv('<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>', 22),
  discord: `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 5.6A16 16 0 0015 4.4l-.5 1a15 15 0 00-5 0l-.5-1A16 16 0 005 5.6C2.5 9.4 1.8 13 2.1 16.6a16 16 0 004.9 2.5l1-1.6a10 10 0 01-1.6-.8l.4-.3a11.5 11.5 0 0010.4 0l.4.3-1.6.8 1 1.6a16 16 0 004.9-2.5c.4-4.2-.7-7.8-2.9-11zM8.8 14.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.4 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg>`,
  retourner: sv('<path d="M4 4v5h5"/><path d="M5.5 15a7 7 0 101.6-8.1L4 9"/>', 18),
  lecture: sv('<path d="M8 5l11 7-11 7z" fill="currentColor"/>', 20),
  egliseMini: `<g fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M-5 6V-1h10v7M-7 6h14M0-9v5M-1.8-7.2h3.6"/><path d="M0-4c-2.4 1.5-3.4 2.6-3.4 3.8h6.8C3.4-1.4 2.4-2.5 0-4z"/><path d="M-1.4 6V3.4a1.4 1.4 0 012.8 0V6"/></g>`
};
const ICONES_MENU = { aujourdhui: 'accueil', carte: 'carte', bible: 'bible', calendrier: 'calendrier', prieres: 'prieres' };
/* menu du bas : icônes d'origine (pleines pour l'onglet actif, en contour sinon), sans doré — à garder tel quel */
const icoMenu = (id, plein) => `v/icones/${ICONES_MENU[id]}${plein ? '' : '-contour'}.webp?18`; /* Bible : livre fermé, qui s'ouvre quand on y est */
const ONGLETS = [
  ['aujourdhui', 'Aujourd’hui', '<path class="rempli" d="M4 10.2 12 3.5l8 6.7V19a2 2 0 01-2 2H6a2 2 0 01-2-2z"/><path class="creux" d="M10 21v-4.4a2 2 0 014 0V21"/>'],
  ['carte', 'Explorer', '<path class="rempli" d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4" stroke="var(--fond)"/>'],
  ['bible', 'Bible', '<path class="rempli" d="M9.5 4h8.8A1.7 1.7 0 0120 5.7v12.6a1.7 1.7 0 01-1.7 1.7H9.5z"/><path class="rempli" d="M9.5 4 4.6 6.3a1.6 1.6 0 00-.9 1.4v12.1c0 .9.9 1.4 1.7 1L9.5 20z"/><path class="creux" d="M9.5 4.6v14.8"/><path class="creux" d="M14.8 7.6v6.2M12.6 9.9h4.4"/>'],
  ['calendrier', 'Calendrier', '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path class="rempli" d="M3.5 9.6V8a3 3 0 013-3h11a3 3 0 013 3v1.6z"/><path d="M8 3v3.6M16 3v3.6"/><g class="jours-pt"><circle cx="8" cy="13.2" r="1.05"/><circle cx="12" cy="13.2" r="1.05"/><circle cx="16" cy="13.2" r="1.05"/><circle cx="8" cy="17" r="1.05"/><circle cx="12" cy="17" r="1.05"/></g>'],
  ['prieres', 'Prières', '<circle class="rempli" cx="12" cy="4" r="1.6"/><circle class="rempli" cx="16.6" cy="5.6" r="1.6"/><circle class="rempli" cx="18.6" cy="10" r="1.6"/><circle class="rempli" cx="16.8" cy="14.4" r="1.6"/><circle class="rempli" cx="7.4" cy="5.6" r="1.6"/><circle class="rempli" cx="5.4" cy="10" r="1.6"/><circle class="rempli" cx="7.2" cy="14.4" r="1.6"/><path d="M12 16v6M10 19h4"/>']
];

/* ---------- outils ---------- */
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const JSEM = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const dateDe = (iso) => { const [a, m, j] = iso.split('-').map(Number); return new Date(a, m - 1, j); };
const isoDe = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dateLongue = (iso) => { const d = dateDe(iso); return JSEM[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()]; };
const dateCourte = (iso) => { const d = dateDe(iso); return d.getDate() + ' ' + MOIS[d.getMonth()]; };
const jourDonnees = () => D.JOURS[etat.jour] || D.JOURS[AUJ];
/* prière du soir à partir de l'heure choisie pour la notification du soir, jusqu'à l'heure choisie pour celle du matin */
const enMinutes = t => { const [h, m] = String(t).split(':').map(Number); return (h || 0) * 60 + (m || 0); };
const soir = () => { const d = new Date(), n = d.getHours() * 60 + d.getMinutes(), m = enMinutes(etat.heures.matin), s = enMinutes(etat.heures.soir);
  return m < s ? (n >= s || n < m) : (n >= s && n < m); };
/* Bible : avec une langue liturgique affichée sous chaque verset, l'affichage « En continu » n'est pas possible */
const paraBloque = () => etat.bilingue && !etat.latinSeul;
const calLib = () => etat.calendrier === 'julien' ? 'Calendrier julien' : 'Calendrier révisé';
/* orne = vrai : lettrine ornée (feuillage doré) pour toutes les lettres ; vies des saints */
const lettrine = (l, orne) => (orne && /^[A-Z]$/.test(l)) || ['C', 'I', 'N'].includes(l) ? `<img class="lettrine orne" src="v/lettrine-orne-${l}.webp" alt="${l}">` : ['N', 'C', 'T', 'L', 'J'].includes(l) ? `<img class="lettrine" src="v/lettrine-${l}.svg" alt="${l}">` : `<span class="lettrine-txt">${l}</span>`;
const SILHOUETTE = '<svg viewBox="0 0 64 80" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="32" cy="30" r="13" fill="currentColor"/><path d="M8 80c0-15 10.7-25 24-25s24 10 24 25z" fill="currentColor"/></svg>';
const medaillon = (s) => s && s.medaillon ? `<span class="medaillon"><img src="${s.medaillon}" alt=""></span>` : `<span class="medaillon inconnu">${SILHOUETTE}</span>`;

/* ---------- bulle ---------- */
let bulleT;
function dire(msg) {
  const b = $('#bulle'); b.textContent = msg; b.classList.add('vue');
  clearTimeout(bulleT); bulleT = setTimeout(() => b.classList.remove('vue'), 2000);
}
window.dxDire = dire;

/* ---------- langue : anglais (Réglages → Langue). Le français reste la langue des données ; l'anglais se pose par-dessus :
   anglais.js (interface) traduit chaque texte affiché ; en/*.js (vies, prières, introductions…) est posé sur les données au démarrage (EN.poser) ;
   la Bible anglaise a ses propres fichiers (bible/en/). Un texte sans traduction reste en français. Changer de langue recharge la page. ---------- */
etat.langue = lire('langue', 'fr');
const JAMAIS_TRADUIT = '.dp-txt,.dp-qui,.pt-vue,[data-tel-quel],script,style,textarea,[contenteditable]'; /* écrit par les personnes */
const CONTENU = '.prl-t,.be-nt,.be-inter,.pa-texte,.vi-texte,.lc-texte,.versets,.bib-texte,.pr-texte,.hymne .lecture,.lire-verset .it,.cit-ton blockquote,.bib-cite,.bib-sauv blockquote'; /* textes suivis : seulement les traductions exactes, jamais les règles */
const traduireTexte = (s, exact) => window.EN && EN.dire ? EN.dire(s, exact) : null;
const anglais = () => etat.langue === 'en';
const enLangue = s => anglais() && s ? traduireTexte(String(s)) ?? s : s; /* pour les textes composés hors de la page (images, partage, recherche) */
const cite = t => { if (!anglais()) return `« ${t} »`; const n = (String(t).match(/“/g) || []).length > (String(t).match(/”/g) || []).length; return `“${String(t).replace(/“/g, '‘').replace(/”/g, '’')}${n ? '’' : ''}”`; }; /* citation, avec les guillemets de la langue */
const ecrit = B => anglais() && B.en ? B.en : B.fr; /* versets d'un chapitre, dans la langue de l'app */
function traduireNoeud(n) {
  if (!anglais()) return;
  if (n.nodeType === 3) {
    const p = n.parentElement; if (!p || p.closest(JAMAIS_TRADUIT)) return;
    const v = traduireTexte(n.nodeValue, !!p.closest(CONTENU) && !p.closest('button')); if (v != null && v !== n.nodeValue) n.nodeValue = v; return;
  }
  if (n.nodeType !== 1 || n.closest(JAMAIS_TRADUIT)) return;
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); let t; const liste = [];
  while ((t = w.nextNode())) liste.push(t);
  liste.forEach(traduireNoeud);
  [n, ...n.querySelectorAll('[aria-label],[placeholder],[title],[alt]')].forEach(e => ['aria-label', 'placeholder', 'title', 'alt'].forEach(a => {
    const v = e.getAttribute && e.getAttribute(a); if (!v) return; const r = traduireTexte(v); if (r != null && r !== v) e.setAttribute(a, r);
  }));
}
new MutationObserver(ms => { if (!anglais()) return; for (const m of ms) {
  if (m.type === 'characterData') traduireNoeud(m.target); else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName), r = v && traduireTexte(v); if (r != null && r !== v) m.target.setAttribute(m.attributeName, r); } else m.addedNodes.forEach(traduireNoeud);
} }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'placeholder', 'title', 'alt'] });
function appliquerLangue() { document.documentElement.lang = anglais() ? 'en' : 'fr'; if (anglais()) traduireNoeud(document.body); }

/* ---------- thème ---------- */
const media = matchMedia('(prefers-color-scheme: dark)');
function appliquerTheme() {
  let t = etat.theme === 'auto' ? (media.matches ? 'profond' : 'clair') : etat.theme; /* sombre par défaut : le noir */
  /* dans la Bible, le fond de lecture choisi passe avant le thème de l'app */
  const fb = route && route.nom === 'bible' ? etat.fondBible : 'auto';
  if (fb === 'blanc' || fb === 'creme') t = 'clair'; else if (fb === 'sombre') t = 'sombre'; else if (fb === 'noir') t = 'profond';
  if (fb === 'creme') document.documentElement.dataset.creme = ''; else delete document.documentElement.dataset.creme;
  /* « profond » : le mode sombre, en noir pur (mêmes règles, couleurs plus profondes) */
  document.documentElement.dataset.dx = t === 'profond' ? 'sombre' : t;
  if (t === 'profond') document.documentElement.dataset.profond = ''; else delete document.documentElement.dataset.profond;
  const m = $('meta[name=theme-color]'); if (m) m.content = t === 'profond' ? '#000000' : t === 'sombre' ? '#141414' : fb === 'creme' ? '#f6efdf' : '#ffffff';
  if (window.dxThemeChange) window.dxThemeChange(etat.theme);
}
media.addEventListener('change', () => etat.theme === 'auto' && appliquerTheme());
window.dxTheme = (t) => { etat.theme = t; ecrire('theme', t); appliquerTheme(); if (/^(parametres|profil)$/.test(route.nom)) rendre(); };

/* ---------- routes ---------- */
let route = { nom: 'aujourdhui', p: null };
function lireHash() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'aujourdhui';
  const i = h.indexOf('-');
  const nom = i < 0 ? h : h.slice(0, i), p = i < 0 ? null : h.slice(i + 1);
  return PAGES[nom] ? { nom, p } : { nom: 'aujourdhui', p: null };
}
function aller(cible) {
 
  if ('#' + cible === location.hash) { defile.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  etat.avance = true; location.hash = cible;
}
window.dxAller = aller;
/* mémoire des onglets : chaque page visitée est un « nœud » (adresse, défilement, ce qui était ouvert dessus, page d'où l'on venait).
   En touchant un autre onglet du bas, on y retrouve la dernière page ouverte, au même endroit ; retoucher l'onglet déjà actif
   ramène à sa première page. La flèche retour suit le chemin de l'onglet, pas l'ordre des onglets touchés. */
etat.noeuds = []; etat.memOnglets = {}; etat.revient = null; etat.parOnglet = false;
/* onglet d'une page : celui d'où on l'a ouverte (la vie d'un saint ouverte depuis la carte reste dans « Explorer »), sauf la première page d'un onglet */
const ongletIci = () => (etat.noeuds[etat.n] || {}).onglet || PAGES[route.nom].onglet;
function allerOnglet(id) {
  if (ongletIci() === id) return aller(id);
  let m = etat.memOnglets[id]; if (m && '#' + m.hash === location.hash) m = null; /* même page ouverte dans deux onglets : première page */
  const cible = m ? m.hash : id;
  etat.parOnglet = id; etat.revient = m || null; location.hash = cible;
}
function retour() {
  const p = (etat.noeuds[etat.n] || {}).parent;
  if (p && etat.noeuds[etat.n - 1] !== p && '#' + p.hash !== location.hash) { etat.remplace = true; etat.revient = p; return location.replace('#' + p.hash); }
  if (p && etat.n > 0) return history.back();
  /* page d'avant inconnue : la première page de l'onglet (« Priez les uns pour les autres » → « Prières »), jamais un autre onglet */
  const o = PAGES[route.nom].onglet; etat.remplace = true; location.replace('#' + (route.nom === 'eglise' ? 'carte-paroisses' : o && o !== route.nom ? o : 'aujourdhui'));
}
/* l'adresse de la page d'avant est gardée dans l'historique du navigateur (« p ») : l'iPhone recharge souvent l'app restée en arrière-plan,
   et la flèche retour ne savait plus d'où l'on venait */
const noeudGarde = s => ({ parent: s && s.p ? { hash: s.p } : null, onglet: s && s.o });
/* chaque page visitée a un numéro (gardé dans l'historique du navigateur) : le bouton retour, le geste de l'iPhone et le bouton
   du navigateur se comportent pareil. En quittant une page, on garde ce qui était ouvert dessus (recherche, fenêtre, fiche de la
   carte, texte d'un champ de recherche) pour le retrouver tel quel en revenant. */
etat.n = (history.state && history.state.n) || 0;
function garderVue() {
  const f = etat.feuilleAv, vue = {};
  if (f && Date.now() - f.t < 1200) vue.feuille = f;
  if (route.nom === 'carte' && LM.fiche && $('#fiche-epingle .ep-fiche:not(.sort)')) vue.fiche = LM.fiche;
  const ch = $$('input[id]', defile).filter(i => /search|text/.test(i.type) && i.value).map(i => [i.id, i.value]); if (ch.length) vue.champs = ch;
  etat.feuilleAv = null; return vue;
}
/* avant le défilement : les champs ; après : la fiche de la carte et la fenêtre */
function rendreChamps(vue) { (vue.champs || []).forEach(([id, v]) => { const i = document.getElementById(id); if (i) { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); } }); }
function rendreVue(vue) {
  if (vue.fiche && $('#fiche-epingle')) { action(vue.fiche); const c = $('#fiche-epingle .ep-fiche'); if (c) c.classList.add('revenue'); }
  if (vue.feuille) { const { v, f, y } = vue.feuille; [v, f].forEach(x => x.classList.remove('sort')); v.id = 'fv'; f.id = 'fe'; v.classList.add('revenue'); f.classList.add('revenue'); app.append(v, f); f.scrollTop = y; }
}
window.addEventListener('click', e => { /* une fenêtre ouverte au moment du clic : on la retient, au cas où le clic mène à une autre page */
  const f = $('#fe'), v = $('#fv'); etat.feuilleAv = f && v && f.contains(e.target) && e.target.closest('[data-go],[data-act]') ? { v, f, y: f.scrollTop, t: Date.now() } : null;
}, true);
/* ouverture « façon iOS » : on retient le bloc touché (carte, saint, vidéo…) pour faire sortir la nouvelle page de celui-ci */
window.addEventListener('click', e => { /* sur window : passe avant les autres gestionnaires (prières, calendrier…) */
  let b = e.target.closest('[data-go], [data-act]'); if (b && b.classList.contains('fc-g')) b = $('.fc-i', b.parentNode); /* fiche de la carte : la page s'ouvre depuis l'image */
  if (!b || !defile.contains(b) || b.closest('.feuille') || b.matches('.lien-souligne, .puce, .seg *, .pt')) return;
  if (b.matches('.heros2 .cta-vie')) { etat.herosVie = { id: b.dataset.go.slice(6), t: Date.now() }; etat.zoom = null; return; } /* l'icône du héros devient celle de la page */
  if (b.matches('.st-saint')) { etat.zoom = { r: $('.st-rond', b).getBoundingClientRect(), t: Date.now(), rayon: 42 }; return; }
  const r = b.getBoundingClientRect(); if (r.width < 80 || r.height < 50) return;
  etat.zoom = { r, t: Date.now(), rayon: parseFloat(getComputedStyle(b).borderTopLeftRadius) || 18 };
}, true);
/* position de défilement de chaque page : au retour, on revient là où on était */
const positions = {};
defile.addEventListener('scroll', () => { if (!etat.restaure) positions[location.hash || '#aujourdhui'] = defile.scrollTop; flouFond(); }, { passive: true });
/* fond immobile : plus on descend sous le calendrier, plus il est flou (fondu entre l'image nette et sa copie floutée) */
function flouFond() {
  {
    const fp = document.getElementById('fond-page'); if (!fp) return;
    const net = fp.querySelector('[data-fond]'), flou = fp.querySelector('.fond-flou'); if (!net || !flou) return;
    /* plus de flou progressif : le fond garde le léger flou de l'arrivée sur la page, sans changer en faisant défiler */
    flou.style.setProperty('--flou', 0); net.style.setProperty('--net', 1); fp.style.opacity = ''; return;
    const t = Math.max(0, Math.min(1, (defile.scrollTop - 140) / 320)), e = t * t * (3 - 2 * t);
    flou.style.setProperty('--flou', e);
    net.style.setProperty('--net', 1 - e * .6);
    /* plus bas encore, l'image s'assombrit sans disparaître : elle reste visible, assez sombre (jamais un fond uni noir) */
    const fin = Math.max(600, Math.min(900, defile.scrollHeight - defile.clientHeight - 20)), u = Math.max(0, Math.min(1, (defile.scrollTop - 380) / (fin - 380))), eu = u * u * (3 - 2 * u);
    fp.style.opacity = (1 - eu * .2).toFixed(3);
  }
}
addEventListener('hashchange', () => {
  const s = history.state, P0 = PAGES[route.nom], quitte = etat.noeuds[etat.n] || {};
  /* la page quittée : on note où l'on en était (route : encore l'ancienne page ici) */
  Object.assign(quitte, { hash: route.nom + (route.p == null ? '' : '-' + route.p), y: defile.scrollTop, suite: etat.suite || 0, vue: garderVue() });
  etat.noeuds[etat.n] = quitte; const og0 = quitte.onglet || P0 && P0.onglet; if (og0) etat.memOnglets[og0] = quitte;
  let ici = etat.revient; const parOnglet = etat.parOnglet;
  if (s && s.n != null) { etat.n = s.n; ici = etat.noeuds[s.n] = etat.noeuds[s.n] || noeudGarde(s); etat.avance = false; } /* page déjà visitée : retour (ou suivant) */
  else {
    if (!etat.remplace) etat.n++;
    etat.avance = !etat.remplace && !ici;
    etat.noeuds.length = etat.n; etat.noeuds[etat.n] = ici || { parent: etat.remplace || parOnglet ? null : quitte };
  }
  const neuve = !(s && s.n != null), remplace = etat.remplace; etat.remplace = false; etat.revient = null;
  route = lireHash();
  { const N = etat.noeuds[etat.n], o = PAGES[route.nom].onglet;
    if (!N.onglet) N.onglet = parOnglet || (o === route.nom || remplace ? o : og0 || o);
    if (neuve) history.replaceState({ n: etat.n, p: N.parent ? N.parent.hash : null, o: N.onglet }, ''); }
  etat.verset = null; etat.suite = ici && ici.suite || 0;
  if (ici && ici.y != null) positions[location.hash || '#aujourdhui'] = ici.y;
  etat.vue = ici && ici.vue || null; rendre(true); etat.vue = null; etat.parOnglet = false;
});
etat.noeuds[etat.n] = noeudGarde(history.state); history.replaceState({ ...history.state, n: etat.n }, '');

/* ---------- barre du haut ---------- */
/* photo du compte (icône du saint patron), sinon l'initiale, sinon une silhouette */
function photoProfil() {
  const c = etat.compte, im = c && c.patron && imageSaint(c.patron);
  if (im) return `<span class="ib-av"><img src="${im}" alt=""></span>`;
  if (c && c.prenom) return `<span class="ib-av ib-av-l">${esc(c.prenom[0].toUpperCase())}</span>`;
  return `<span class="ib-av ib-av-vide"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="8.6" r="3.9" fill="currentColor"/><path d="M4.6 19.4c.9-3.6 3.9-6 7.4-6s6.5 2.4 7.4 6c.15.6-.3 1.1-.9 1.1H5.5c-.6 0-1.05-.5-.9-1.1z" fill="currentColor"/></svg></span>`;
}
/* Bible : la barre « Jean 1 » est placée sous le logo (17 points sous son milieu), mesurée sur l'écran */
function calerBarreBible() {
  const lg = $('#haut .logo'); if (!lg || route.nom !== 'bible' || document.documentElement.classList.contains('haut-cache')) return;
  const k = app.getBoundingClientRect().width / app.offsetWidth || 1, r = lg.getBoundingClientRect();
  const y = (r.top + r.height / 2 - defile.getBoundingClientRect().top) / k - (parseFloat(getComputedStyle(defile).paddingTop) || 0);
  if (y > 20 && y < 200) document.documentElement.style.setProperty('--bib-haut', Math.round(y + 17) + 'px');
}
/* (mesure abandonnée : la position suit la zone de l'heure en CSS) */
function barreHaut(cfg) {
  const logo = `<button class="logo" data-go="aujourdhui" aria-label="Doxologie, accueil"><img src="v/logo-couleur.svg" alt=""><span>Doxologie</span></button>`;
  document.documentElement.dataset.route = route.nom;
  /* pas de bouton de recherche : sur l'accueil, on tire la page vers le bas pour l'ouvrir */
  let g = cfg.sansLogo ? '<span aria-hidden="true"></span>' : logo, d = '';
  if (cfg.haut === 'retour') g = `<button class="ib verre retour" ${cfg.retourVers ? `data-go="${cfg.retourVers}"` : 'data-act="retour"'} aria-label="Retour">${I.gauche}</button>`;
  /* photo : un seul toucher ouvre « Mon profil », sur toutes les pages */
  const photo = `<button class="ib ib-profil" data-go="profil" aria-label="Mon profil">${photoProfil()}</button>`;
  if (cfg.haut === 'fermer') d = photo + `<button class="ib verre fermer-haut" data-act="retour" aria-label="Fermer">${I.croix}</button>`;
  else if (cfg.haut === 'profil') { g = `<button class="ib verre retour" data-act="retour" aria-label="Retour">${I.gauche}</button>`; d = `<button class="ib verre" data-act="notifs" aria-label="Notifications">${I.cloche}</button>`; }
  else d = photo;
  haut.className = 'haut' + (cfg.image ? ' sur-image' : '');
  /* barre inchangée : on ne la redessine pas (sinon les icônes rejouent leur apparition, effet de flash) */
  /* page « Les livres » : seconde barre de recherche, entre les deux boutons du haut ; elle descend quand on remonte la page (livresDefilement) */
  const ch = cfg.rechercheHaut ? `<label class="lv-flot">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 17)}<input id="lv-q2" type="search" placeholder="Chercher un livre" aria-label="Chercher un livre" autocomplete="off" tabindex="-1"></label>` : '';
  const html = g + ch + `<div class="icones">${d}</div>`; if (haut._html !== html) { haut.innerHTML = html; haut._html = html; }
}
function majVoile() { const hx = document.querySelector('.heros2') || document.querySelector('.li-hero'); const lh = document.querySelector('.li-hero'); if (lh) { const p = Math.min(1, defile.scrollTop / 240); lh.parentElement.style.setProperty('--p', p.toFixed(3)); } /* accueil : le dégradé du haut reste tant que l'image du saint passe sous la barre */
  haut.classList.toggle('voile', defile.scrollTop > (hx ? hx.offsetHeight - (hx.classList.contains('li-hero') ? 110 : 150) : 30)); haut.style.setProperty('--voile-haut', Math.min(1, defile.scrollTop / 90).toFixed(3)); const h = $('#enhaut'); if (h) h.hidden = defile.scrollTop < 900; }
defile.addEventListener('scroll', majVoile, { passive: true });
let bibY = 0;
defile.addEventListener('scroll', () => {
  const y = defile.scrollTop, d = y - bibY, racine = document.documentElement;
  racine.classList.toggle('en-bas', y + defile.clientHeight > defile.scrollHeight - 80);
  const bible = !!defile.querySelector('.bib-barre:not(.fixe)');
  if (!bible || y < 90 || racine.classList.contains('bib-cherche-on')) racine.classList.remove('bib-cache');
  else if (d > 6) racine.classList.add('bib-cache');
  else if (d < -6) racine.classList.remove('bib-cache');
  /* toutes les pages : en descendant, le logo, le nom et les boutons du haut s'effacent ; ils reviennent dès qu'on remonte */
  if (bible || y < seuilHaut() || PAGES[route.nom]?.plein) racine.classList.remove('haut-cache');
  else if (d > 6) racine.classList.add('haut-cache');
  else if (d < -6) racine.classList.remove('haut-cache');
  if (Math.abs(d) > 6 || y < 90) bibY = y;
}, { passive: true });
/* Héros de l'accueil : même animation au défilement que sur le site (l'image descend plus lentement et se rapproche,
   le titre, la date puis le texte montent et s'effacent par étages, les petits traits disparaissent en premier) */
let herosRaf = 0;
function herosDefilement() {
  herosRaf = 0;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const y = defile.scrollTop, H = defile.clientHeight;
  /* image de fond des autres pages (vie d'un saint, lectures, hymnographie…) : même mouvement que sur le site */
  const fond = document.querySelector('.heros > img, .heros-hymno > img');
  if (fond) { const m = Math.min(1, Math.max(0, y / H)); fond.style.transform = `translate3d(0, ${22 * m}%, 0) scale(${1 + .14 * m})`; }
  const h = defile.querySelector('.heros2'); if (!h) return; /* seulement la page affichée, pas celle dessinée dessous pendant un retour au doigt */
  const t = (a, b) => Math.min(1, Math.max(0, (y - a * H) / ((b - a) * H)));
  const im = h.querySelector('.heros2-imgs'), m = t(0, 1);
  /* flou progressif de l'icône : il monte dès qu'on descend et disparaît quand on remonte (par quarts de pixel, pour rester fluide) ;
     l'image s'agrandit en même temps, pour que ses bords flous restent hors de l'écran */
  /* le flou part tout doucement et devient total quand « Bonsoir… » arrive au quart haut de l'écran ;
     le texte et les petits traits s'effacent en même temps, sans à-coup, et ont disparu un peu avant (ils ne passent jamais sous le logo) */
  const fl = t(0, .45) ** 1.5, ft = (k => k * k * (3 - 2 * k))(t(0, .34));
  if (im) { const f = Math.round(fl * 72) / 4; im.style.transform = `translate3d(0, ${22 * m}%, 0) scale(${1 + .14 * m + fl * .16})`; im.style.filter = f ? `blur(${f}px)` : ''; }
  /* mode clair : voile blanc du bas de l'image, plus fort à mesure qu'on descend (« Bonjour… » ne se superpose plus à l'image) */
  h.style.setProperty('--blanchir', t(0, .5).toFixed(3));
  /* le texte reste posé sur l'image (il glisse à la même vitesse qu'elle) et s'efface avant d'en atteindre le haut */
  /* tout le bloc de texte (titre, résumé, « Lire la vie », date) s'efface d'un seul tenant : l'apparition d'un nouveau saint ne peut plus le faire revenir */
  const tx = h.querySelector('.heros2-texte'); if (tx) { tx.style.translate = `0 ${Math.round(y * .153)}px`; tx.style.opacity = (1 - ft).toFixed(3); tx.style.pointerEvents = ft > .8 ? 'none' : ''; }
  const pts = h.querySelector('.heros2-points'); if (pts) { const k = ft; pts.style.opacity = 1 - k; pts.style.transform = `translateY(${12 * k}px)`; }
}
defile.addEventListener('scroll', () => { if (!herosRaf) herosRaf = requestAnimationFrame(herosDefilement); }, { passive: true });

/* page « Les livres » : même mouvement que le héros de l'accueil. L'image descend plus lentement et se rapproche ; le titre, puis « Reprendre la lecture »,
   glissent et s'effacent l'un après l'autre. La recherche du haut n'apparaît que si celle de la page est sortie de l'écran (elle s'efface avec les boutons en descendant). */
let livresRaf = 0;
function livresDefilement() {
  livresRaf = 0;
  const h = route.nom === 'livres' && $('#defile .lv-heros'); if (!h) return;
  const y = Math.max(0, defile.scrollTop), H = h.offsetHeight;
  const q = $('#defile .lv-cherche'), f = $('#haut .lv-flot');
  if (f && q) { const i = $('input', f), vu = document.activeElement === i || q.getBoundingClientRect().bottom < f.getBoundingClientRect().bottom;
    if (vu && !f.classList.contains('vu')) i.value = $('input', q).value;
    f.classList.toggle('vu', vu); i.tabIndex = vu ? 0 : -1; }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || y > H + 60) return;
  const t = (a, b) => Math.min(1, Math.max(0, (y / H - a) / (b - a)));
  const im = $('.ch-fond', h), m = t(0, 1); im.style.transform = `translate3d(0, ${14 * m}%, 0) scale(${1 + .14 * m})`;
  const k = t(.04, .36), c = t(.24, .66);
  $$('.lv-eb, .h1', h).forEach(e => { e.style.opacity = (1 - k).toFixed(3); e.style.transform = `translate3d(0, ${(y * .2).toFixed(1)}px, 0)`; });
  const b = $('.lv-rep', h); b.style.opacity = (1 - c).toFixed(3); b.style.transform = `translate3d(0, ${(y * .2).toFixed(1)}px, 0) scale(${1 - .05 * c})`; b.style.pointerEvents = c > .7 ? 'none' : '';
}
defile.addEventListener('scroll', () => { if (!livresRaf) livresRaf = requestAnimationFrame(livresDefilement); }, { passive: true });

/* La lentille de verre du menu, calculée point par point (WebGL) comme le « liquid glass » d'iOS 26 : le bord de la bulle dévie ce qu'il montre
   (icônes étirées et retournées), chaque couleur un peu différemment (arc-en-ciel), et la barre s'y voit en coupe. Le CSS ne sait pas le faire sur iPhone.
   Une image des icônes pleines et des noms (peindre) sert de décor à la lentille. Sans WebGL, dessiner() renvoie faux : la bulle en CSS prend le relais. */
const VERRE_OG = `precision highp float;
uniform vec2 taille,C,S,B;uniform float M,g,z,px,sombre;uniform vec3 I,F;uniform sampler2D T;
float pilule(vec2 p,vec2 c,vec2 s){vec2 q=p-c;q.x-=clamp(q.x,-(s.x-s.y),s.x-s.y);return length(q)-s.y;}
void main(){
  vec2 p=vec2(gl_FragCoord.x,taille.y-gl_FragCoord.y)/px-M,q=p-C;q.x-=clamp(q.x,-(S.x-S.y),S.x-S.y);
  float len=length(q),d=len-S.y,prof=-d;vec2 n=q/max(len,.001);
  float cote=n.x*n.x,bord=S.y*mix(.3,.42,cote),k=clamp(1.-prof/bord,0.,1.),f=1.-sqrt(max(0.,1.-k*k));
  vec3 enc=vec3(0.),ext=vec3(0.),tot=vec3(0.);
  for(int i=0;i<13;i++){
    float t=float(i)/12.;vec3 w=max(vec3(0.),1.-abs(vec3(.14,.5,.86)-t)*2.7);
    vec2 u=C+(p-n*f*g*S.y*mix(.2,1.,cote)*mix(.46,.9,t)-C)/z,v=p-n*f*g*S.y*mix(-.03,.1,t);
    float c=texture2D(T,(u+M)/(B+2.*M)).a,e=pilule(v,B*.5,B*.5+4.);
    enc+=w*max(c,mix(.3,.55,sombre)*g*(1.-smoothstep(.3,1.3,abs(e+.4))));ext+=w*smoothstep(-.6,.6,e);tot+=w;
  }
  enc/=tot;ext/=tot;
  vec4 o=mix(mix(vec4(0.,0.,0.,.085),vec4(1.,1.,1.,1.)*.2,g),mix(vec4(.15),vec4(.07),g),sombre);
  float x=ext.g*g*mix(.05,.62,sombre);o=o*(1.-x)+vec4(0.,0.,0.,x);
  float omb=(1.-smoothstep(0.,7.,prof))*g*mix(.06,.34,sombre);o=o*(1.-omb)+vec4(0.,0.,0.,omb);
  float a=max(enc.r,max(enc.g,enc.b));o=o*(1.-a)+vec4(I*enc+F*(a-enc),a);
  float l=abs(dot(n,normalize(vec2(-.45,-.9)))),fil=(1.-smoothstep(.5,1.7,prof))*mix(.28,.95,l*l)*mix(.5,.85,g);
  o=o*(1.-fil)+vec4(fil);
  float m=clamp(.5-d*px,0.,1.),h=mix(.2,.34,sombre)*g*exp(-max(d,0.)/7.);
  gl_FragColor=o*m+vec4(0.,0.,0.,h)*(1.-m);
}`;
function lentilleVerre(cv, loupe) {
  const M = 22, img = {}; let gl = null, U = null, cle = '', W = 0, H = 0, px = 1, encre = [1, 1, 1];
  function preparer() {
    gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false }); if (!gl) return;
    const P = gl.createProgram(), bout = (t, c) => { const o = gl.createShader(t); gl.shaderSource(o, c); gl.compileShader(o); gl.attachShader(P, o); };
    bout(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'); bout(gl.FRAGMENT_SHADER, VERRE_OG); gl.linkProgram(P);
    if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { gl = null; return; }
    gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    U = {}; ['taille', 'C', 'S', 'B', 'M', 'g', 'z', 'px', 'sombre', 'I', 'F', 'T'].forEach(k => U[k] = gl.getUniformLocation(P, k)); cle = '';
  }
  ONGLETS.forEach(([id]) => { const i = img[id] = new Image(); i.onload = () => { cle = ''; }; i.src = icoMenu(id, true); });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; }); cv.addEventListener('webglcontextrestored', preparer);
  preparer();
  /* décor : icônes pleines et noms, exactement là où le navigateur les place dans la barre */
  function peindre(w, h) {
    const it = [...loupe.children]; if (it.length !== ONGLETS.length || !ONGLETS.every(([id]) => img[id].complete && img[id].naturalWidth)) return false;
    const st = getComputedStyle(it[0].lastElementChild), n = [w, h, st.color, st.font, it.map(x => x.textContent).join()].join('|'); if (n === cle) return true;
    cle = n; W = w; H = h; px = Math.min(3, devicePixelRatio || 1); cv.width = Math.round((W + 2 * M) * px); cv.height = Math.round((H + 2 * M) * px); cv.style.width = W + 2 * M + 'px'; cv.style.height = H + 2 * M + 'px';
    encre = (st.color.match(/[\d.]+/g) || [255, 255, 255]).slice(0, 3).map(v => v / 255);
    const t = document.createElement('canvas'), c = t.getContext('2d'); t.width = cv.width; t.height = cv.height; c.scale(px, px); c.translate(M, M);
    c.font = `${st.fontStyle} ${st.fontWeight} ${st.fontSize} ${st.fontFamily}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; if ('letterSpacing' in c) c.letterSpacing = st.letterSpacing === 'normal' ? '0px' : st.letterSpacing;
    it.forEach((x, i) => { const [ic, lb] = x.children, m = c.measureText(lb.textContent), A = m.fontBoundingBoxAscent || 11, D = m.fontBoundingBoxDescent || 3;
      c.drawImage(img[ONGLETS[i][0]], ic.offsetLeft, ic.offsetTop, ic.offsetWidth, ic.offsetHeight);
      c.fillText(lb.textContent, lb.offsetLeft + lb.offsetWidth / 2, lb.offsetTop + (lb.offsetHeight + A - D) / 2); });
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, t); gl.viewport(0, 0, cv.width, cv.height);
    return true;
  }
  return { dessiner(x, l, h, g, z, w, haut) {
    if (!gl || gl.isContextLost() || !peindre(w, haut)) return false;
    const nuit = encre[0] > .5, f = nuit ? .13 : .97;
    gl.uniform2f(U.taille, cv.width, cv.height); gl.uniform2f(U.C, x, haut / 2); gl.uniform2f(U.S, l / 2, h / 2); gl.uniform2f(U.B, w, haut);
    gl.uniform1f(U.M, M); gl.uniform1f(U.g, Math.min(1, Math.max(0, g))); gl.uniform1f(U.z, z); gl.uniform1f(U.px, px); gl.uniform1f(U.sombre, nuit ? 1 : 0);
    gl.uniform3f(U.I, ...encre); gl.uniform3f(U.F, f, f, f); gl.uniform1i(U.T, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
  } };
}
/* Barre d'onglets en verre, avec sa bulle (façon iOS 26). Trois couches : les icônes au contour (.og-base, trouées sous la bulle),
   la bulle (.og-bulle) qui montre les mêmes icônes pleines et grossies comme sous une loupe, puis les vrais boutons, transparents, par-dessus.
   Dès que la bulle se soulève, la vraie lentille (.og-verre, voir lentilleVerre) prend sa place ; au repos, la capsule en CSS suffit.
   Sans WebGL, le bord de la bulle (.og-bord) montre une troisième copie, resserrée : les onglets voisins s'y courbent, comme à travers une vraie goutte de verre.
   La bulle glisse avec un ressort vers l'onglet choisi, gonfle, s'étire en route et tremble un peu à l'arrivée ; on peut aussi la faire glisser
   avec le doigt. Pendant ce temps la barre gonfle à peine et une lueur (.og-lueur) suit la bulle. */
const NOMS_ONGLETS = { aujourdhui: 'Accueil', carte: 'Explorer', bible: 'Bible', calendrier: 'Calendrier', prieres: 'Prières' };
const bulleOg = (() => {
  onglets.innerHTML = '<div class="og-base" aria-hidden="true"></div><div class="og-bulle" aria-hidden="true"><div class="og-coeur"><div class="og-loupe"></div></div><div class="og-bord"><div class="og-loupe"></div></div></div><div class="og-boutons"></div><div class="og-lueur" aria-hidden="true"></div><canvas class="og-verre" aria-hidden="true"></canvas>';
  const [base, bulle, boutons, lueur, toile] = onglets.children, [loupe, bord] = bulle.querySelectorAll('.og-loupe'), calme = matchMedia('(prefers-reduced-motion: reduce)');
  const verre = lentilleVerre(toile, loupe), N = ONGLETS.length, borne = (v, a, b) => Math.min(b, Math.max(a, v));
  let W = 0, H = 0, x = null, v = 0, g = 0, vg = 0, e = 0, ve = 0, but = 0, actif = 0, appui = false, glisse = false, x0 = 0, y0 = 0, raf = 0, avant = 0, attente = 0, bloque = 0, k0 = 0, rebond = false;
  const centre = k => (k + .5) * W / N;
  const mesurer = () => { W = base.offsetWidth; H = base.offsetHeight; return W > 0; };
  function poser() {
    const z = 1 + .12 * g, zb = 1 - .1 * g; /* grossissement au centre, resserrement au bord ; e : étirement dans le sens de la course */
    const l = W / N * (1.1 + .26 * g + e), h = H * (1.03 + .27 * g - .3 * e), mg = l / 2 - 1.5 - 7 * g, xv = borne(x, mg, W - mg), a = xv - l / 2, /* aux bouts, la bulle ne sort presque pas de la barre */ b = (H - h) / 2, r = h / 2;
    bulle.style.width = l + 'px'; bulle.style.height = h + 'px'; bulle.style.transform = `translate3d(${a}px,${b}px,0)`; bulle.style.setProperty('--g', borne(g, 0, 1).toFixed(3));
    [[loupe, z], [bord, zb]].forEach(([c, k]) => { c.style.width = W + 'px'; c.style.height = H + 'px'; c.style.transform = `translate3d(${l / 2 - xv * k}px,${h / 2 - H / 2 * k}px,0) scale(${k})`; });
    const vu = g > .004 && verre.dessiner(xv, l, h, g, z, W, H) ? borne(g / .16, 0, 1) : 0; toile.style.opacity = vu; bulle.style.opacity = 1 - vu;
    lueur.style.transform = `translate3d(${xv}px,0,0)`; lueur.style.opacity = borne(g, 0, 1).toFixed(3); onglets.style.scale = (1 + .016 * g).toFixed(4);
    const trou = `path(evenodd,"M-40 -40H${W + 40}V${H + 40}H-40ZM${a + r} ${b}H${a + l - r}A${r} ${r} 0 0 1 ${a + l - r} ${b + h}H${a + r}A${r} ${r} 0 0 1 ${a + r} ${b}Z")`;
    base.style.webkitClipPath = trou; base.style.clipPath = trou;
  }
  function pas(t) {
    raf = 0; let d = Math.min(.05, (t - avant) / 1000 || .016); avant = t;
    const kx = glisse ? 900 : 260, cx = glisse ? 52 : rebond ? 11 : 25, cg = rebond ? 12 : 22; /* suit le doigt de près ; sinon ressort avec un léger rebond, plus marqué quand on vient de la lâcher (rebond) */
    for (; d > 0; d -= .004) { const q = Math.min(d, .004);
      const gb = appui || Math.abs(but - x) > W / N * .3 ? 1 : 0;
      v += ((but - x) * kx - v * cx) * q; x += v * q;
      vg += ((gb - g) * 300 - vg * cg) * q; g += vg * q;
      ve += ((Math.min(.34, Math.abs(v) / 3000) - e) * 420 - ve * 15) * q; e = borne(e + ve * q, -.12, .4); } /* matière souple : elle tremble un peu en s'arrêtant */
    const fini = !appui && Math.abs(but - x) < .2 && Math.abs(v) < 4 && Math.abs(g) < .004 && Math.abs(vg) < .05 && Math.abs(e) < .003 && Math.abs(ve) < .04;
    if (fini) { x = but; v = g = vg = e = ve = 0; rebond = false; } poser(); if (!fini) lancer();
  }
  const lancer = () => { if (!raf) raf = requestAnimationFrame(pas); };
  function vers(k, saute) {
    if (!W && !mesurer()) return; but = centre(k);
    if (x == null || saute || calme.matches || document.hidden) { cancelAnimationFrame(raf); raf = 0; x = but; v = g = vg = e = ve = 0; return poser(); }
    if (!raf) avant = performance.now(); lancer();
  }
  const sousDoigt = e => { const r = base.getBoundingClientRect(); return (e.clientX - r.left) * W / r.width; };
  const ongletA = px => borne(Math.floor(px / W * N), 0, N - 1);
  onglets.addEventListener('pointerdown', e => { if (e.button || calme.matches || !mesurer()) return; clearTimeout(attente); bloque = 0; appui = true; glisse = false; x0 = e.clientX; y0 = e.clientY; rebond = false; vers(k0 = ongletA(sousDoigt(e))); });
  addEventListener('pointermove', e => { if (!appui) return; if (!glisse && Math.abs(e.clientX - x0) < 8) return; glisse = true; but = borne(sousDoigt(e), centre(0), centre(N - 1)); lancer(); }, { passive: true });
  /* la page change dès que le doigt se lève : l'iPhone n'envoie pas toujours de clic (appui long, doigt qui bouge un peu), et la bulle revenait alors seule à l'onglet d'avant */
  const relacher = annule => e => { if (!appui) return; const g0 = glisse, court = g0 && Math.hypot(e.clientX - x0, e.clientY - y0) < 24, k = court ? k0 : ongletA(but); appui = glisse = false; rebond = g0 && !annule; /* le doigt a à peine bougé : c'est un toucher */
    if (annule || (!g0 && Math.abs(e.clientY - y0) > 40)) return vers(actif);
    vers(k); attente = setTimeout(() => vers(actif), 600); /* la page n'a pas changé : la bulle revient */
    bloque = performance.now() + 2500; if (!g0 || court || k !== actif) allerOnglet(ONGLETS[k][0]); };
  addEventListener('pointerup', relacher(false)); addEventListener('pointercancel', relacher(true));
  addEventListener('click', e => { if (e.detail && performance.now() < bloque && onglets.contains(e.target)) { bloque = 0; e.stopPropagation(); e.preventDefault(); } }, true); /* déjà fait au lever du doigt : pas de second toucher, même si l'iPhone envoie le clic après avoir dessiné la page */
  new ResizeObserver(() => { if (mesurer() && !appui) vers(actif, true); }).observe(base);
  return { base, loupe, bord, boutons, choisir(k) { clearTimeout(attente); actif = Math.max(0, k); if (!appui) vers(actif); } };
})();
function barreOnglets(actif) {
  const rang = plein => ONGLETS.map(([id]) => `<span class="og-i"><span class="ico" style="--ico:url(${icoMenu(id, plein)})"></span><span class="lib">${NOMS_ONGLETS[id]}</span></span>`).join('');
  bulleOg.base.innerHTML = rang(false); bulleOg.loupe.innerHTML = bulleOg.bord.innerHTML = rang(true);
  bulleOg.boutons.innerHTML = ONGLETS.map(([id, lib]) => `<button data-go="${id}" aria-label="${lib}" title="${lib}"${id === actif ? ' aria-current="page"' : ''}></button>`).join('');
  bulleOg.choisir(ONGLETS.findIndex(o => o[0] === actif));
}

/* ---------- pages ---------- */
const PAGES = {};

/* Aujourd'hui : héros plein écran, un saint du jour par page (on glisse de l'un à l'autre) */
/* nom court pour les cartes « Fêtés ce jour » : « Saint » (ou « Sainte ») + le ou les prénoms seulement */
const TITRES_NOM = new Set('premier première évêque archevêque métropolite higoumène higoumène disciple disciples martyr martyrs moine moines moniale moniales confesseur confesseurs grand-martyr grande-martyre mégalomartyr hiéromartyr hiéromartyrs hiérarque apôtre apôtres prophète juste justes vénérable vénérables père pères mère prince princesse roi reine ermite stylite fondateur fondatrice patriarche pape diacre prêtre vierge vierges thaumaturge beaucoup autres autre compagnons compagnes leurs ses les nouveau nouveaux nouvelle saint sainte saints saintes bienheureux bienheureuse égale égal'.split(' '));
function nomCourt(nom) {
  const fem = /^(Sainte|Saintes|Bienheureuse)\b/.test(nom);
  let reste = nom.replace(/^(Vénérable Père|Vénérable Mère|Saints?|Saintes?|Bienheureux|Bienheureuse|Hiéromartyr)\s+/, '');
  const morceaux = reste.split(/\s*,\s*|\s+et\s+/);
  const prenoms = [];
  const titre = w => TITRES_NOM.has(w.toLowerCase()) || /^[a-zà-ÿ]/.test(w);
  morceaux.forEach(m => {
    let mots = m.trim().split(/\s+/).filter(Boolean);
    while (mots.length && /^(un|une|l’|le|la|Saint|Sainte)$/i.test(mots[0])) mots.shift();
    if (mots[0] && /^autre$/i.test(mots[0])) mots.shift();
    if (!prenoms.length) while (mots.length && titre(mots[0])) mots.shift();   // titres en tête : « Martyrs Moines et Confesseurs… »
    if (!mots.length || titre(mots[0])) return;                                // « Premier Évêque… », « Beaucoup d’autres »
    prenoms.push(mots[0]);
  });
  if (!prenoms.length) return nom;
  const liste = prenoms.length === 2 ? prenoms.join(' et ') : prenoms.join(', ');
  return `${fem ? 'Sainte' : 'Saint'} ${liste}`;
}
function titreCarte(nom) {
  nom = enLangue(nom); const m = nom.match(/^(Our Venerable Father|Venerable Father|Holy Great Martyr|Vénérable Père|Saint et Grand-Martyr|Saint Hiéromartyr|Hiéromartyr|Bienheureux|Bienheureuse|Sainte|Saint)\s+(.+)$/);
  return m ? `<span class="pre">${esc(m[1])}</span><span class="n">${esc(m[2])}</span>` : `<span class="n">${esc(nom)}</span>`;
}
/* nom de la paroisse sans « Cathédrale », « Église »… : « Cathédrale de la Sainte-Trinité » → « Sainte-Trinité » */
const nomParoisse = n => { const c = String(n).replace(/^(Cathédrale|Église|Eglise|Paroisse|Chapelle|Communauté)\s+((orthodoxe|russe|grecque|roumaine|serbe|géorgienne|bulgare)\s+)*(de la |de l’|de l'|du |des |de )?/i, '').trim(); return c ? c[0].toUpperCase() + c.slice(1) : n; };
/* jour de fête de l'utilisateur : celle de son saint patron */
const FETES_PATRONS = { 'Séraphim de Sarov': '2 janvier', 'Nicolas de Myre': '6 décembre', 'Marie': '15 août', 'Jean le Théologien': '26 septembre', 'Irénée de Lyon': '23 août', 'Catherine': '25 novembre', 'Anne': '25 juillet', 'Pierre': '29 juin', 'Paul': '29 juin', 'Hélène': '21 mai', 'Nectaire d’Égine': '9 novembre', 'Sophie': '17 septembre', 'Jean de Changhaï': '2 juillet', 'Xénia de Pétersbourg': '24 janvier', 'Germain d’Auxerre': '31 juillet', 'Paisios l’Athonite': '12 juillet', 'Basile le Grand': '1er janvier', 'Jean Chrysostome': '13 novembre', 'Cyrille d’Alexandrie': '18 janvier', 'Augustin d’Hippone': '15 juin' };
const MOIS_ABR = { 'janv.': 'janvier', 'févr.': 'février', 'oct.': 'octobre', 'nov.': 'novembre', 'déc.': 'décembre', 'sept.': 'septembre', 'juil.': 'juillet', 'avr.': 'avril' };
function feteUtilisateur() {
  const p = (etat.compte && etat.compte.patron) || lire('patron', ''); if (!p) return null;
  const sansSaint = n => nomCourt(n).replace(/^(Saint|Sainte|Ste?)\s+/, '');
  const sansTitre = n => n.replace(/^(Vénérable Père|Vénérable Mère|Saint|Sainte)\s+/, ''); /* nom complet, ex. « Séraphim de Sarov » */
  const id = Object.keys(D.SAINTS).find(k => sansSaint(D.SAINTS[k].nom) === p) || Object.keys(D.SAINTS).find(k => sansTitre(D.SAINTS[k].nom) === p || sansTitre(D.SAINTS[k].nomHeros || '') === p);
  const g = D.SAINTS_GAULOIS.find(s => s.nom.replace(/^(Saint|Sainte)\s+/, '').replace(/ de (Paris|Reims)$/, '') === p);
  let f = (id && D.SAINTS[id].fete) || (g && g.fete) || FETES_PATRONS[p] || '';
  f = f.replace(/\b(janv\.|févr\.|avr\.|juil\.|sept\.|oct\.|nov\.|déc\.)/, m => MOIS_ABR[m]);
  return { patron: p, fete: f, id };
}
/* le jour affiché est-il celui de la fête du saint patron ? (« ?fete » dans l'adresse : toujours oui, pour essayer) */
const MOIS_FETE = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
function estMaFete(jour) {
  const f = feteUtilisateur();
  if (/[?&]fete\b/.test(location.search)) return f || { patron: 'Séraphim de Sarov', fete: '2 janvier', id: 'seraphim' };
  if (!f || !f.fete) return null;
  const m = f.fete.match(/(\d{1,2})(?:er)?\s+([a-zéû]+)/i); if (!m) return null;
  const d = dateDe(jour);
  return d.getDate() === +m[1] && d.getMonth() === MOIS_FETE.indexOf(m[2].toLowerCase()) ? f : null;
}
/* animation de la fête : quelques éclats d'or montent doucement autour du salut, une seule fois par jour */
function animerFete() {
  const f = estMaFete(etat.jour), z = $('.accueil-jour'); if (!f || !z) return;
  const cle = 'feteVue', vu = lire(cle, '');
  if (vu === etat.jour + '|' + f.patron && !/[?&]fete\b/.test(location.search)) { z.classList.add('fete-posee'); return; }
  let essais = 0;
  const att = setInterval(() => { /* on attend la fin du logo de lancement et de l'accueil « Bienvenue » */
    const l = document.getElementById('lancement');
    if (++essais > 480 || route.nom !== 'aujourdhui') return clearInterval(att); /* au plus 2 minutes (le temps de lire les nouveautés) */
    if ((l && !l.classList.contains('part')) || $('#onb') || $('#fe')) return;
    clearInterval(att);
    const zz = $('.accueil-jour'); if (!zz || route.nom !== 'aujourdhui') return;
    ecrire(cle, etat.jour + '|' + f.patron);
    zz.classList.add('fete-anim', 'fete-posee');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const salut = $('.salut', zz), r = salut.getBoundingClientRect(), rz = zz.getBoundingClientRect();
    const couche = document.createElement('div'); couche.className = 'fete-eclats'; couche.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 14; i++) {
      const e = document.createElement('i'), t = i / 13;
      e.style.left = (r.left - rz.left + 6 + t * Math.min(r.width + 30, rz.width - 30) + (Math.random() * 16 - 8)) + 'px';
      e.style.top = (r.top - rz.top + r.height * (.35 + Math.random() * .5)) + 'px';
      e.style.setProperty('--d', (Math.random() * 1.1 + i * .05).toFixed(2) + 's');
      e.style.setProperty('--h', -(26 + Math.random() * 34).toFixed(0) + 'px');
      e.style.setProperty('--x', (Math.random() * 14 - 7).toFixed(0) + 'px');
      e.style.setProperty('--t', (Math.random() * .5 + .55).toFixed(2));
      if (i % 3 === 0) e.className = 'etoile';
      couche.appendChild(e);
    }
    zz.appendChild(couche);
    confettisFete();
    setTimeout(() => { couche.remove(); zz.classList.remove('fete-anim'); }, 4200);
  }, 250);
}
/* confettis de toutes les couleurs lancés depuis les bords gauche et droit de l'écran, qui retombent en tournoyant */
function confettisFete() {
  const W = app.clientWidth, H = app.clientHeight, c = document.createElement('div');
  c.className = 'fete-confettis'; c.setAttribute('aria-hidden', 'true'); app.appendChild(c);
  const N = 26, G = 500;
  const COUL = ['#e84a4a', '#f59e2e', '#f7d038', '#4cc26b', '#2fb4d8', '#3d6fe0', '#9b5de5', '#f15bb5', '#ffffff']; /* par côté ; pesanteur en px/s² */
  for (let cote = 0; cote < 2; cote++) for (let i = 0; i < N; i++) {
    const e = document.createElement('i'), forme = i % 4;
    e.className = forme === 0 ? 'rond' : forme === 1 ? 'ruban' : '';
    e.style.background = COUL[(i + cote * 4) % COUL.length];
    const x0 = cote ? W + 6 : -6, y0 = H * (.52 + Math.random() * .12);
    const ang = (52 + Math.random() * 26) * Math.PI / 180, v = 700 + Math.random() * 450;
    const vx = (cote ? -1 : 1) * Math.cos(ang) * v, vy = -Math.sin(ang) * v;
    const dur = 2.4 + Math.random() * 1.2, rot = (Math.random() * 2 - 1) * 900, flip = 360 * (2 + Math.random() * 3), frein = 1.8;
    const im = [];
    for (let k = 0; k <= 16; k++) {
      const t = k / 16 * dur, a = 1 - Math.exp(-frein * t); /* l'air freine l'élan, puis le confetti flotte en retombant */
      const x = x0 + vx / frein * a + Math.sin(t * 5 + i) * 10 * t, y = y0 + (vy - G / frein) / frein * a + G / frein * t;
      im.push({ transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(rot * t / dur).toFixed(0)}deg) rotateY(${(flip * t / dur).toFixed(0)}deg)`, opacity: k < 12 ? 1 : 1 - (k - 12) / 4 });
    }
    e.animate(im, { duration: dur * 1000, delay: cote * 120 + Math.random() * 180, easing: 'linear', fill: 'both' });
    c.appendChild(e);
  }
  setTimeout(() => c.remove(), 4200);
}
const puceFete = () => { const f = feteUtilisateur(), ic = sv('<path d="M12 3.2l2.5 5.4 5.8.6-4.3 4 1.2 5.8L12 16.1 6.8 19l1.2-5.8-4.3-4 5.8-.6z"/>', 13);
  if (!f) return `<button class="puce puce-fete" data-act="fete">${ic}<span class="puce-txt">Votre fête</span></button>`;
  if (estMaFete(etat.jour)) return `<button class="puce puce-fete puce-fete-jour" data-act="fete" aria-label="C’est aujourd’hui votre fête, saint ${esc(f.patron)}">${ic}<span class="puce-txt">Votre fête</span></button>`;
  return `<button class="puce puce-fete" data-act="fete" aria-label="Votre fête : ${esc(f.fete || 'à préciser')}, saint ${esc(f.patron)}">${ic}<span class="puce-txt">${f.fete ? 'Fête · ' + esc(f.fete) : 'Votre fête'}</span></button>`; };
function titreSaint(nom) {
  nom = enLangue(nom); const m = nom.match(/^(Our Venerable Father|Venerable Father|Holy Great Martyr|Vénérable Père|Saint et Grand-Martyr|Sainte|Saint)\s+(.+)$/);
  const lg = t => t.length > 20 ? ' class="nom-tres-long"' : t.length > 15 ? ' class="nom-long"' : ''; /* noms complets (ville, titre) : un peu plus petits s'ils sont longs */
  return m ? `<span class="h-saint">${esc(m[1])}</span><em${lg(m[2])}>${esc(m[2])}</em>` : `<em${lg(nom)}>${esc(nom)}</em>`;
}
/* Saints du héros : quatre par jour, d'autres le lendemain (« Fêtés ce jour », plus bas, montre tous les saints du jour).
   Le jour compté est le vrai jour du téléphone, comme pour le verset (dateVerset) : il change donc à minuit.
   Un saint fêté ce jour-là passe en premier ; il est laissé de côté la veille et le lendemain, pour ne pas revenir deux jours de suite. */
const HEROS_NB = 4;
function idsHeros(iso = etat.jour) {
  const d = dateVerset(iso), jourNo = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const L = Object.keys(D.SAINTS).filter(id => D.SAINTS[id].vie && D.SAINTS[id].image), n = L.length;
  const fetes = k => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + k), f = `${x.getDate()} ${MOIS_FETE[x.getMonth()]}`; return L.filter(id => D.SAINTS[id].fete === f); };
  const duJour = fetes(0), voisins = [...fetes(-1), ...fetes(1)], pas = n % 7 ? 7 : n % 5 ? 5 : 1; /* le pas mélange les époques, sans jamais sauter un saint */
  const suite = Array.from({ length: HEROS_NB + 1 }, (_, i) => L[(jourNo * (HEROS_NB + 1) + i) * pas % n]);
  return [...duJour, ...suite.filter(id => !voisins.includes(id))].filter((id, i, t) => t.indexOf(id) === i).slice(0, HEROS_NB);
}
function herosAccueil(j) {
  /* jour de la fête du saint patron : il passe en premier dans le héros, avec la mention « Votre fête » */
  const mf = estMaFete(etat.jour), pid = mf && mf.id && D.SAINTS[mf.id] && D.SAINTS[mf.id].image ? mf.id : null;
  const ids = pid ? [pid, ...idsHeros().filter(x => x !== pid)] : idsHeros();
  const date = dateLongue(etat.jour); const dateC = date[0].toUpperCase() + date.slice(1);
  const livre = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.2 3.5h11.3c.6 0 1 .4 1 1v15H7.3a2.3 2.3 0 0 1-2.3-2.3V4.7c0-.7.5-1.2 1.2-1.2z"/><path d="M5 17.2c0-1.2 1-2.2 2.3-2.2h11.2"/><path d="M11.8 6.6v6M9.4 8.7h4.8"/></svg>';
  const v = lire('lecture', 0);
  /* une diapo par saint, puis « Reprendre la lecture » ; on passe de l'une à l'autre en fondu */
  const diapos = [...ids.map(id => { const s = D.SAINTS[id]; return {
    avant: id === pid ? `<span class="h-votre-fete">${sv('<path d="M12 3.2l2.5 5.4 5.8.6-4.3 4 1.2 5.8L12 16.1 6.8 19l1.2-5.8-4.3-4 5.8-.6z"/>', 12)}Votre fête</span>` : '',
    img: s.image, titre: titreSaint(s.nomHeros || nomCourt(s.nom)),
    corps: `<p class="resume">${esc(s.extrait || `${s.type} · fêté le ${s.fete}`)}</p><button class="cta cta-vie" data-go="saint-${id}"><span>Lire la vie</span>${sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 18)}</button><p class="lus">${sv('<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', 14)}${nbLecteurs(id).toLocaleString('fr-FR')} personnes ont lu sa vie</p>` }; })
];
  const on = i => i ? '' : ' on';
  return `<div class="heros2" data-saints="${ids.length}"><div class="heros2-diapo">
    <div class="heros2-imgs">${diapos.map((d, i) => `<img class="fondu${on(i)}${i === ids.length ? ' flou' : ''}" src="${d.img}" alt="">`).join('')}</div>
    <div class="heros2-texte">
      <div class="pile pile-blocs">${diapos.map((d, i) => `<div class="bloc fondu${on(i)}${i === ids.length ? ' bloc-bible' : ''}">${d.avant || ""}<h1>${d.titre}</h1>${i < ids.length ? '<span class="date place" aria-hidden="true"></span>' : `<span class="date">Jean 1, verset ${v + 1}</span>`}<div class="corps">${d.corps}</div></div>`).join('')}</div>
      <span class="date date-fixe"><button class="date-fl" data-act="jour-1" aria-label="Jour précédent">${I.gauche}</button><span class="date-txt">${dateC}</span><button class="date-fl" data-act="jour+1" aria-label="Jour suivant">${I.droite}</button></span>
    </div></div>
    <div class="heros2-points">${diapos.map((_, i) => `<button class="pt" aria-label="Diapo ${i + 1}"><i${on(i) ? ' class="on"' : ''}></i></button>`).join('')}</div></div>`;
}
/* Changement de jour dans le héros : l'ancienne image s'efface en douceur pendant que le nouveau saint glisse depuis le côté choisi */
/* nombre de lecteurs d'une vie (démo : chiffre fixe calculé à partir du nom ; dans la vraie app, compté par le serveur) */
function nbLecteurs(id) { let h = 7; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) % 100003; return 380 + h % 4200; }
function changerJourHeros(sens) {
  const avant = $('.heros2 .heros2-imgs img.on');
  const src = avant && avant.getAttribute('src'), flou = avant && avant.classList.contains('flou');
  const plAvant = $('.heros2 .pile-blocs .bloc.on .place'), topAvant = plAvant ? plAvant.offsetTop + 'px' : ''; /* la date garde sa place pendant le glissement */
  rendre();
  const h = $('.heros2'); if (!h || !src) return;
  const o = document.createElement('img'); o.className = 'heros2-ancien' + (flou ? ' flou' : ''); o.src = src; o.alt = '';
  h.querySelector('.heros2-imgs').append(o);
  h.classList.remove('jour-suiv', 'jour-prec'); void h.offsetWidth;
  h.classList.add(sens > 0 ? 'jour-suiv' : 'jour-prec');
  /* replace la date sur l'emplacement du saint une fois la mise en page faite */
  const caler = () => { const df = h.querySelector('.date-fixe'), pl = h.querySelector('.pile-blocs .bloc.on .place'); if (df && pl) df.style.top = pl.offsetTop + 'px'; }; /* position dans la mise en page (sans les transformations de l'animation), comme pour le changement de diapo */
  const dfn = h.querySelector('.date-fixe'); if (dfn && topAvant) dfn.style.top = topAvant; else caler();
  setTimeout(() => { o.remove(); h.classList.remove('jour-suiv', 'jour-prec'); caler(); }, 1000);
}
/* Héros : une diapo toutes les 10 s, en fondu ; glisser du doigt pour changer ; le petit trait actif se remplit */
const HEROS_MS = 10000;
let herosEl = null, herosEtape = 0, herosDebut = 0, herosGarde = null;
/* teinte du héros : la couleur d'ensemble du bas de l'image, qui se fond ensuite dans le fond de page */
const TEINTES = {};
function teinteImage(img) {
  const src = img.getAttribute('src');
  if (TEINTES[src]) return Promise.resolve(TEINTES[src]);
  return (img.complete && img.naturalWidth ? Promise.resolve() : new Promise(r => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); })).then(() => {
    try {
      const c = document.createElement('canvas'); c.width = 24; c.height = 24; const x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(img, 0, img.naturalHeight * .45, img.naturalWidth, img.naturalHeight * .4, 0, 0, 24, 24);
      const d = x.getImageData(0, 0, 24, 24).data; let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
      r /= n; g /= n; b /= n;
      /* un peu plus vive et plus claire, pour une transition douce vers le blanc */
      const m = (r + g + b) / 3, sat = 1.25, cl = .18;
      const f = v => Math.round(Math.min(255, (m + (v - m) * sat) * (1 - cl) + 255 * cl));
      return (TEINTES[src] = `rgb(${f(r)}, ${f(g)}, ${f(b)})`);
    } catch (e) { return null; }
  });
}
function teinteHeros(h, k) {
  const img = h.querySelectorAll('.heros2-imgs img')[k]; if (!img) return;
  teinteImage(img).then(t => { if (t && herosEtape === k) h.style.setProperty('--teinte', t); });
}
function herosMontrer(h, k) {
  const ns = +h.dataset.saints, pts = h.querySelectorAll('.heros2-points i');
  herosEtape = k; herosDebut = Date.now(); h.classList.remove('heros-retour');
  const choisir = (sel, idx) => { const c = h.querySelector(sel); [...c.children].filter(x => !x.classList.contains('dx-charge') && !x.classList.contains('heros2-ancien')).forEach((x, i) => x.classList.toggle('on', i === idx)); }; /* seulement les vraies diapos (pas le logo de chargement) */
  choisir('.heros2-imgs', k); choisir('.pile-blocs', k); teinteHeros(h, k);
  /* la date reste fixe : posée sur l'emplacement réservé du saint affiché (même hauteur pour tous) */
  const df = h.querySelector('.date-fixe'), pl = h.querySelectorAll('.pile-blocs .bloc')[k].querySelector('.place');
  df.classList.toggle('cache', !pl); if (pl && !h.classList.contains('jour-suiv') && !h.classList.contains('jour-prec')) df.style.top = pl.offsetTop + 'px'; /* pendant le changement de jour, la mise en page bouge : on ne la mesure pas */
  pts.forEach((x, i) => { x.classList.remove('on', 'fait'); if (i < k) x.classList.add('fait'); });
  void pts[k].offsetWidth; pts[k].classList.add('on');
}
/* changement à la main (trait ou doigt) : même cadence qu'en automatique, pas plus d'un saint toutes les 1,7 s (le temps du fondu) */
let herosMain = 0; const herosLibre = () => { if (Date.now() - herosMain < 1700) return false; herosMain = Date.now(); return true; };
document.addEventListener('click', e => { const b = e.target.closest('.heros2-points .pt'); if (!b) return; const h = b.closest('.heros2'); if (!herosLibre()) return; herosMontrer(h, [...h.querySelectorAll('.heros2-points .pt')].indexOf(b)); }, true);
let herosX = null;
document.addEventListener('pointerdown', e => { herosX = e.target.closest('.heros2') ? e.clientX : null; }, true);
document.addEventListener('pointerup', e => {
  const h = e.target.closest('.heros2'); if (herosX == null || !h) return;
  const dx = e.clientX - herosX, n = h.querySelectorAll('.heros2-points i').length; herosX = null;
  if (Math.abs(dx) > 40 && herosLibre()) herosMontrer(h, (herosEtape + (dx < 0 ? 1 : n - 1)) % n);
}, true);
function herosTic() {
  const h = defile.querySelector('.heros2'); /* pas celui de la page quittée, encore visible pendant l'animation */
  if (!h) { if (herosEl) herosGarde = { k: herosEtape, ecoule: Date.now() - herosDebut }; herosEl = null; return; }
  if (h !== herosEl) { herosEl = h;
    /* retour sur l'accueil : on reprend le même saint, au même point, sans rejouer les apparitions */
    if (etat.herosRetour && herosGarde) { etat.herosRetour = false; const g = herosGarde; herosGarde = null;
      herosMontrer(h, Math.min(g.k, h.querySelectorAll('.heros2-points i').length - 1)); h.classList.add('heros-retour'); /* retiré au prochain saint */
      herosDebut = Date.now() - g.ecoule; const pt = h.querySelector('.heros2-points i.on'); if (pt) pt.style.animationDelay = `-${g.ecoule}ms`;
      return; }
    herosMontrer(h, 0); return; }
  if (document.hidden || document.querySelector('#lancement:not(.part)')) { herosDebut = Date.now(); return; } /* pendant l'écran de lancement, le premier saint attend */
  if (Date.now() - herosDebut >= HEROS_MS) herosMontrer(h, (herosEtape + 1) % h.querySelectorAll('.heros2-points i').length);
}
setInterval(herosTic, 200);
/* nouveau jour, à minuit ou aux vêpres selon le réglage : la date, les saints du héros et le verset changent sans rouvrir l'app (aussi en y revenant le lendemain) */
let jourVu = maintenantEglise().toDateString();
function veilleMinuit() {
  const k = maintenantEglise().toDateString(); if (k === jourVu) return; jourVu = k;
  const avant = AUJ; AUJ = aujDe(); if (etat.jour === avant) etat.jour = AUJ;
  if (route.nom === 'aujourdhui') changerJourHeros(1); else if (route.nom === 'calendrier') rendre();
}
setInterval(veilleMinuit, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) veilleMinuit(); });

/* Radio Doxologie : flux continu du site (Icecast), titre lu sur la page d'état toutes les 20 s */
const RADIO = { flux: 'https://direct.doxologie.fr/radio', etat: 'https://direct.doxologie.fr/status-json.xsl', audio: null, titre: 'Chants liturgiques, en continu', joue: false, charge: false };
/* secours : si le flux est bloqué (ex. dans l'artefact claude.ai), on joue des chants de la radio fournis avec l'app */
RADIO.chants = [{"src": "v/radio/byzantins-002.mp3", "titre": "Tropaires après le ps. 50 (en temps ordinaire) · Stoudion"}, {"src": "v/radio/byzantins-003.mp3", "titre": "Prokimenon (dimanche matin) - Mode 2"}, {"src": "v/radio/byzantins-004.mp3", "titre": "Le Seigneur est Dieu, Apolytikion, Théotokion et Cathismes - Mode 2 · Stoudion"}, {"src": "v/radio/polyphoniques-001.mp3", "titre": "Херувимская песнь (А) · М. Анцев"}, {"src": "v/radio/polyphoniques-002.mp3", "titre": "Единородный Сыне · М. Анцев"}, {"src": "v/radio/polyphoniques-003.mp3", "titre": "Приидите, поклонимся · М. Анцев"}]; RADIO.local = false; RADIO.k = 0;
/* à la demande : les listes du site (data/radio.json) ; « l » = copie jointe à l'app, lisible même si le site est bloqué */
RADIO.listes = [{"id": "byzantins", "titre": "Grec", "chants": [{"t": "Των Χριστουγέννων (2025). 35. Χερουβικόν Παπανικολάου. Ἦχος α΄", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/001.mp3"}, {"t": "Tropaires après le ps. 50 (en temps ordinaire)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/002.mp3", "a": "Stoudion", "l": "v/radio/byzantins-002.mp3"}, {"t": "Prokimenon (dimanche matin) - Mode 2", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/003.mp3", "l": "v/radio/byzantins-003.mp3"}, {"t": "Le Seigneur est Dieu, Apolytikion, Théotokion et Cathismes - Mode 2", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/004.mp3", "a": "Stoudion", "l": "v/radio/byzantins-004.mp3"}, {"t": "Laudes (Mode 2) , Éothinon 11, Doxologies (Mode 2)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/005.mp3", "a": "Stoudion"}, {"t": "Catavasie de la Croix et plus vénérable que les Chérubins - Mode 8", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/006.mp3", "a": "Stoudion"}, {"t": "Exapostilaire fixe des dimanches et Exapostilaire 11", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/007.mp3", "a": "Stoudion"}, {"t": "Antiennes des Anavathmi - Mode 2", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/008.mp3", "a": "Stoudion/Hamatoura"}, {"t": "Apolytikion et Théotokion - Mode 2", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/009.mp3"}, {"t": "Théotokion dogmatique Mode 2, lumière joyeuse, prokimenon du samedi soir", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/010.mp3"}, {"t": "Stichères du lucernaire du samedi soir - Mode 2 - deuxième partie", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/011.mp3"}, {"t": "Δόξα του Οσίου Δανιήλ του Κατουνακιώτου. Ψάλλουν οι Δανιηλαίοι (Slava Sfântului Daniil Katunakiotul)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/012.mp3"}, {"t": "Δοξολογία ήχος πλ α' πεντάφωνος - Γεώργιου Βιολάκη. Ψαλλει ο Γέρων Δαμασκηνός και o π. Χερουβείμ.", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/013.mp3"}, {"t": "Seigneur je crie vers Toi, Stichologie, Stichères - Mode 2 - première partie", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/014.mp3"}, {"t": "Vous tous qui avez été baptisés en christ", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/015.mp3", "a": "Stoudion"}, {"t": "Le Christ est ressuscité", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/016.mp3", "a": "Stoudion"}, {"t": "Seigneur je crie vers toi - Mode 1", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/017.mp3", "a": "Stoudion"}, {"t": "ΘΕΟΤΟΚΕ ΠΑΡΘΕΝΕ ΜΠΕΡΕΚΕΤΟΥ ΔΑΝΙΗΛΑΙΟΙ", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/018.mp3"}, {"t": "Πολυέλαιοι. Ψάλλει ο γέρων Εφραίμ Ξηροποταμινός ( † 5/12/1984 )", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/019.mp3"}, {"t": "Δοξαστικό Εσπερινού Αγ Γεωργίου, πλ. Β, Ιακ. Πρωτοψ. και Θεοτόκε Παρθένε. Ψάλλει ο Γέρων Δαμασκηνός.", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/020.mp3"}, {"t": "Χερουβικό, ήχος γ΄", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/021.mp3"}, {"t": "π. Ιωάννης Χαματουρίτης - Γεύσασθε και ίδετε", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/022.mp3"}, {"t": "اليوم الذي لا يدنى منه. باللحن الثامن آداء الراهب يوحنا الحمطوري!", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/023.mp3"}, {"t": "Βατοπαιδινοί - Πάντα εν σοφία", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/024.mp3"}, {"t": "π Ακάκιος Δανιηλίδης - ''Άξιον εστίν'', ανωνύμου, Ήχος πλ β'", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/025.mp3"}, {"t": "\"ΚΡΑΤΗΜΑ-ΤΕΡΙΡΕΜ\" ΠΛ.Α' ΧΡΥΣΑΦΟΥ ΑΠΟ ΑΝΑΣΤΑΣΕΩΣ ΗΜΕΡΑ.ΝΙΚΟΥ ΔΗΜΗΤΡΙΟΣ", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/026.mp3"}, {"t": "Α΄Ωδή κανόνων Χριστουγέννων, ήχος α΄ - Γέρων Δανιήλ - μον. Στέφανος Δανιηλίδης", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/027.mp3"}, {"t": "AΞΙΟΝ ΕΣΤΙΝ بواجب الاستئهال للمرتل ثيوفان .آداء الراهب سيرافيم الحمطوري باللحن الثامن", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/028.mp3"}, {"t": "L’ange criait à la pleine de grâce", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/029.mp3", "a": "Stoudion"}, {"t": "Jour de la Résurrection", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/030.mp3", "a": "Stoudion"}, {"t": "En toi se réjouit pleine de grâce", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/031.mp3", "a": "Fedon Nicolaou"}, {"t": "Άξιον εστίν Νεκταρίου Βλάχου, Ήχος Α΄ - Βασίλειος Πρασσάς", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/032.mp3"}, {"t": "Δοξολογία ηχ. πλ. Δ’ - Ιωάννης Χασανίδης, μέλος Ι. Χασανίδη", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/033.mp3"}]}, {"id": "polyphoniques", "titre": "Slavon", "chants": [{"t": "Херувимская песнь (А)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/001.mp3", "a": "M. Antsev", "l": "v/radio/polyphoniques-001.mp3"}, {"t": "Единородный Сыне", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/002.mp3", "a": "M. Antsev", "l": "v/radio/polyphoniques-002.mp3"}, {"t": "Приидите, поклонимся", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/003.mp3", "a": "M. Antsev", "l": "v/radio/polyphoniques-003.mp3"}, {"t": "Трисвятое", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/004.mp3", "a": "M. Antsev"}, {"t": "Аллилуйя, Слава Тебе Боже", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/005.mp3", "a": "M. Antsev"}, {"t": "Херувимская песнь (вариант Б)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/006.mp3", "a": "M. Antsev"}, {"t": "Просительная ектения, Отца и Сына", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/007.mp3", "a": "M. Antsev"}, {"t": "Символ веры", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/008.mp3", "a": "M. Antsev"}, {"t": "Милость мира", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/009.mp3", "a": "M. Antsev"}, {"t": "Тебе поем (Вариант А)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/010.mp3", "a": "M. Antsev"}, {"t": "Тебе поем (Вариант Б)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/011.mp3", "a": "M. Antsev"}, {"t": "Достойно есть (вариант А)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/012.mp3", "a": "M. Antsev"}, {"t": "Достойно есть (вариант Б)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/013.mp3", "a": "M. Antsev"}, {"t": "Отче наш, Един свят", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/014.mp3", "a": "M. Antsev"}, {"t": "Хвалите Господа с небес (воскресный причастен)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/015.mp3", "a": "M. Antsev"}, {"t": "Окончание Литургии", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/016.mp3", "a": "M. Antsev"}, {"t": "Конец Литургии, Многолетие", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/017.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "По Отче наш", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/018.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Просительная ектения", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/019.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Достойно есть", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/020.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Милость мира", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/021.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Просительная ектения, Отца и Сына", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/022.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Херувимская песнь", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/023.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Сугубая, Заупокойная, Малые ектении", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/024.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Аллилуия", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/025.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Святый Боже", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/026.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Приидите, поклонимся (гарм. греч. расп.)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/027.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Блаженны", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/028.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Единородный сыне (7-й глас, гарм.сокр. киев. расп.), малая ектения.", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/029.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "1-й и 2-й Антифоны (излож.обих.расп.), малая ектения", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/030.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Великая ектения", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/031.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Херувимская песнь", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/032.mp3", "a": "Chœur du monastère de la Rencontre (Sretensky)"}, {"t": "Величит душа моя Господа", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/033.mp3", "a": "Chœur du monastère de la Rencontre (Sretensky)"}, {"t": "С нами Бог, разумейте, языцы, и покаряйтеся", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/034.mp3", "a": "Chœur des frères du monastère de Valaam"}]}, {"id": "latins", "titre": "Latin", "chants": [{"t": "Congaudeant catholici", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/001.mp3", "a": "Codex Calixtinus", "l": "v/radio/latins-001.mp3"}, {"t": "Circumdederunt me", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/002.mp3", "a": "Chant grégorien", "l": "v/radio/latins-002.mp3"}, {"t": "Deus misertus Hominis", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/003.mp3", "a": "Chant gothique"}, {"t": "Benedicamus Domino", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/005.mp3", "a": "Chant aquitain"}, {"t": "Laudamus te Christe", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/008.mp3", "a": "Chant bénéventain"}, {"t": "Tecum principium in die virtutis tue", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/009.mp3", "a": "Chant ambrosien"}, {"t": "Domine audivi auditum tuum", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/010.mp3", "a": "Chant vieux-romain"}, {"t": "Kyrie", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/012.mp3", "a": "Codex Calixtinus"}, {"t": "Dominus dixit ad me", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/013.mp3", "a": "Chant vieux-romain"}, {"t": "Tecum Principium", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/015.mp3", "a": "Chant vieux-romain"}, {"t": "Statuit ei Dominus", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/016.mp3", "a": "Chant vieux-romain"}, {"t": "Terra Tremuit", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/017.mp3", "a": "Chant vieux-romain"}, {"t": "In splendoribus sanctorum", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/018.mp3", "a": "Chant vieux-romain"}, {"t": "Ecce quam bonum et jocundum", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/020.mp3", "a": "Chant ambrosien"}, {"t": "Graduale", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/021.mp3", "a": "Codex Calixtinus"}, {"t": "Benedicamus Domino", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/022.mp3", "a": "Chant gothique"}, {"t": "Beatus vir", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/023.mp3", "a": "Chant mozarabe"}, {"t": "Deus, Deus meus", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/025.mp3", "a": "Chant grégorien"}, {"t": "Pascha Nostrum", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/026.mp3", "a": "Chant bénéventain"}, {"t": "Dedit Dominus Confessionem Sancto Suo", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/027.mp3", "a": "Chant cistercien"}, {"t": "Dum esset Salvator in monte", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/029.mp3", "a": "Codex Calixtinus"}, {"t": "Ecce apertum est Templum tabernaculi", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/030.mp3", "a": "Chant ambrosien"}, {"t": "Inveni David servum meum", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/031.mp3", "a": "Chant vieux-romain"}, {"t": "Kyrie", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/032.mp3", "a": "Chant gothique"}, {"t": "Tibi Laus", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/033.mp3", "a": "Chant grégorien"}, {"t": "Ego Sum Alpha et Omega", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/034.mp3", "a": "Les Pèlerins d’Emmaüs"}, {"t": "Benedicamus Domino, Deo gracias", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/035.mp3", "a": "Codex Calixtinus"}, {"t": "Qui habitat in adiutorio altissimi (Part I)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/036.mp3", "a": "Chant vieux-romain"}, {"t": "Qui habitat in adiutorio altissimi (Part II)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/037.mp3", "a": "Chant vieux-romain"}, {"t": "Dum Pater Familias", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/038.mp3", "a": "Codex Calixtinus"}, {"t": "Deum verum", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/039.mp3", "a": "Chant grégorien"}, {"t": "Domine quinque talenta tradidisti michi", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/040.mp3", "a": "Chant vieux-romain"}, {"t": "Sanctorum Exultatio", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/042.mp3", "a": "Chant gothique"}, {"t": "Letentur celi et exultet terra", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/043.mp3", "a": "Chant vieux-romain"}, {"t": "Gratias Dei Patris", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/044.mp3", "a": "Chant mozarabe"}, {"t": "Surrexit Dominus", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/045.mp3", "a": "Les Pèlerins d’Emmaüs"}, {"t": "Alleluia. Hodie in Bethlehem puer natus est", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/046.mp3", "a": "Chant ambrosien"}, {"t": "Αινείτε τον Κύριον", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/047.mp3", "a": "Chant ambrosien"}, {"t": "Itaque Convenit", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/048.mp3", "a": "Chant grégorien"}, {"t": "Crucem Tuam", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/049.mp3", "a": "Chant bénéventain"}, {"t": "Kyrie eleison", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/050.mp3", "a": "Chant vieux-romain"}, {"t": "Puer natus est nobis", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/051.mp3", "a": "Chant vieux-romain"}, {"t": "Congaudeant Catholici", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/052.mp3", "a": "Codex Calixtinus"}, {"t": "Hec Dies, quam fecit Dominus", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/054.mp3", "a": "Chant vieux-romain"}, {"t": "Sanctus", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/055.mp3", "a": "Chant mozarabe"}, {"t": "O Quando in Cruce", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/056.mp3", "a": "Chant bénéventain"}, {"t": "Congratulamini mihi omnes qui diligitis Dominum", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/057.mp3", "a": "Chant ambrosien"}, {"t": "Dominus regnavit", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/058.mp3", "a": "Chant vieux-romain"}, {"t": "Lamentatio Sanctae Matris Ecclesiae Constantinopolitanae", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/059.mp3"}, {"t": "Summe Trinitati", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/060.mp3", "a": "Chant grégorien"}, {"t": "Exultantes collaudemus", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/061.mp3", "a": "Chant grégorien"}, {"t": "Veritas mea; Posui adiutorium; Misericordia mea", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/062.mp3", "a": "Chant vieux-romain"}, {"t": "Propter Nimiam Caritatem", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/063.mp3", "a": "Chant cistercien"}, {"t": "In Exitu Israël", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/064.mp3", "a": "Les Pèlerins d’Emmaüs"}, {"t": "Felix per Omnes dei Plebs", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/066.mp3", "a": "Codex Calixtinus"}, {"t": "Venite exultemus", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/067.mp3", "a": "Chant vieux-romain"}, {"t": "Salve Regina (ton simple)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/068.mp3", "a": "Chant grégorien"}, {"t": "Gloria, laus et honor", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/069.mp3", "a": "Chant grégorien"}, {"t": "Ave Maria (premier mode)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/latins/070.mp3", "a": "Chant grégorien"}]}];
RADIO.dem = null; RADIO.bloque = false;
/* la clé des paroles est le numéro du fichier audio (il manque des numéros chez les latins), pas la place dans la liste */
RADIO.listes.forEach(x => x.chants.forEach(c => { c.k = x.id + '/' + c.u.match(/(\d+)\.mp3$/)[1]; }));
/* titres français des chants en grec, slavon, latin (data/radio-titres-fr.json du site) */
RADIO.titresFr = {"Των Χριστουγέννων (2025). 35. Χερουβικόν Παπανικολάου. Ἦχος α΄": "Hymne chérubique de Papanikolaou, ton 1", "Δόξα του Οσίου Δανιήλ του Κατουνακιώτου. Ψάλλουν οι Δανιηλαίοι (Slava Sfântului Daniil Katunakiotul)": "Doxastikon de saint Daniel de Katounakia, par la confrérie des Danielaioi", "Δοξολογία ήχος πλ α' πεντάφωνος - Γεώργιου Βιολάκη. Ψαλλει ο Γέρων Δαμασκηνός και o π. Χερουβείμ.": "Grande doxologie, ton 5, de Georges Violakis, par l'ancien Damascène et le père Chérubin", "ΘΕΟΤΟΚΕ ΠΑΡΘΕΝΕ ΜΠΕΡΕΚΕΤΟΥ ΔΑΝΙΗΛΑΙΟΙ": "Réjouis-toi, Mère de Dieu et Vierge, de Pierre Bérékétis, par les Danielaioi", "Πολυέλαιοι. Ψάλλει ο γέρων Εφραίμ Ξηροποταμινός ( † 5/12/1984 )": "Polyéléos, par l'ancien Éphrem de Xiropotamou", "Δοξαστικό Εσπερινού Αγ Γεωργίου, πλ. Β, Ιακ. Πρωτοψ. και Θεοτόκε Παρθένε. Ψάλλει ο Γέρων Δαμασκηνός.": "Doxastikon des vêpres de saint Georges, ton 6, de Jacques le Protopsalte, et « Réjouis-toi, Mère de Dieu », par l'ancien Damascène", "Χερουβικό, ήχος γ΄": "Hymne chérubique, ton 3", "π. Ιωάννης Χαματουρίτης - Γεύσασθε και ίδετε": "Goûtez et voyez combien le Seigneur est bon, par le père Jean de Hamatoura", "اليوم الذي لا يدنى منه. باللحن الثامن آداء الراهب يوحنا الحمطوري!": "Aujourd'hui, l'Inaccessible, ton 8, par le moine Jean de Hamatoura", "Βατοπαιδινοί - Πάντα εν σοφία": "Tu as tout fait avec sagesse, par les moines de Vatopédi", "π Ακάκιος Δανιηλίδης - ''Άξιον εστίν'', ανωνύμου, Ήχος πλ β'": "Il est digne en vérité, mélodie anonyme, ton 6, par le père Akakios Danielidis", "\"ΚΡΑΤΗΜΑ-ΤΕΡΙΡΕΜ\" ΠΛ.Α' ΧΡΥΣΑΦΟΥ ΑΠΟ ΑΝΑΣΤΑΣΕΩΣ ΗΜΕΡΑ.ΝΙΚΟΥ ΔΗΜΗΤΡΙΟΣ": "Kratima « Terirem », ton 5, de Chrysaphès, sur « Jour de la Résurrection », par Dimitrios Nikou", "Α΄Ωδή κανόνων Χριστουγέννων, ήχος α΄ - Γέρων Δανιήλ - μον. Στέφανος Δανιηλίδης": "Première ode des canons de la Nativité, ton 1, de l'ancien Daniel, par le moine Étienne Danielidis", "AΞΙΟΝ ΕΣΤΙΝ بواجب الاستئهال للمرتل ثيوفان .آداء الراهب سيرافيم الحمطوري باللحن الثامن": "Il est digne en vérité, du chantre Théophane, ton 8, par le moine Séraphim de Hamatoura", "Άξιον εστίν Νεκταρίου Βλάχου, Ήχος Α΄ - Βασίλειος Πρασσάς": "Il est digne en vérité, de Nectaire Vlachos, ton 1, par Basile Prassas", "Δοξολογία ηχ. πλ. Δ’ - Ιωάννης Χασανίδης, μέλος Ι. Χασανίδη": "Grande doxologie, ton 8, de et par Jean Chassanidis", "Херувимская песнь (А)": "Hymne chérubique (A)", "Единородный Сыне": "Fils unique et Verbe de Dieu", "Приидите, поклонимся": "Venez, adorons", "Трисвятое": "Hymne trois fois sainte", "Аллилуйя, Слава Тебе Боже": "Alléluia, gloire à toi, ô Dieu", "Херувимская песнь (вариант Б)": "Hymne chérubique (B)", "Просительная ектения, Отца и Сына": "Litanie des demandes et « Le Père, le Fils et le Saint-Esprit »", "Символ веры": "Symbole de la foi", "Милость мира": "Miséricorde de paix", "Тебе поем (Вариант А)": "Nous te chantons (A)", "Тебе поем (Вариант Б)": "Nous te chantons (B)", "Достойно есть (вариант А)": "Il est digne en vérité (A)", "Достойно есть (вариант Б)": "Il est digne en vérité (B)", "Отче наш, Един свят": "Notre Père et « Un seul est saint »", "Хвалите Господа с небес (воскресный причастен)": "Louez le Seigneur du haut des cieux (chant de communion du dimanche)", "Окончание Литургии": "Fin de la Divine Liturgie", "Конец Литургии, Многолетие": "Fin de la Divine Liturgie et « Longues années »", "По Отче наш": "Après le Notre Père", "Просительная ектения": "Litanie des demandes", "Достойно есть": "Il est digne en vérité", "Херувимская песнь": "Hymne chérubique", "Сугубая, Заупокойная, Малые ектении": "Litanie instante, litanie des défunts et petites litanies", "Аллилуия": "Alléluia", "Святый Боже": "Dieu saint", "Приидите, поклонимся (гарм. греч. расп.)": "Venez, adorons (mélodie grecque harmonisée)", "Блаженны": "Les Béatitudes", "Единородный сыне (7-й глас, гарм.сокр. киев. расп.), малая ектения.": "Fils unique (ton 7, chant de Kiev abrégé), petite litanie", "1-й и 2-й Антифоны (излож.обих.расп.), малая ектения": "Première et deuxième antiennes (chant usuel), petite litanie", "Великая ектения": "Grande litanie", "Величит душа моя Господа": "Mon âme magnifie le Seigneur", "С нами Бог, разумейте, языцы, и покаряйтеся": "Dieu est avec nous, sachez-le, nations, et soumettez-vous", "Congaudeant catholici": "Que les catholiques se réjouissent ensemble", "Congaudeant Catholici": "Que les catholiques se réjouissent ensemble", "Circumdederunt me": "Ils m'ont environné", "École de Notre-Dame: Deus misertus Hominis": "Dieu, ayant eu pitié de l'homme", "Benedicamus Domino": "Bénissons le Seigneur", "Laudamus te Christe": "Nous te louons, ô Christ", "Tecum principium in die virtutis tue": "À toi la souveraineté au jour de ta puissance", "Domine audivi auditum tuum": "Seigneur, j'ai entendu ta parole", "Kyrie": "Seigneur, aie pitié", "Dominus dixit ad me": "Le Seigneur m'a dit", "Tecum Principium": "À toi la souveraineté", "Statuit ei Dominus": "Le Seigneur a conclu avec lui une alliance de paix", "Terra Tremuit": "La terre a tremblé", "In splendoribus sanctorum": "Dans les splendeurs des saints", "Ecce quam bonum et jocundum": "Voici qu'il est bon et doux", "Graduale": "Graduel", "École de Notre-Dame: Benedicamus Domino": "Bénissons le Seigneur", "Beatus vir": "Bienheureux l'homme", "Deus, Deus meus": "Ô Dieu, mon Dieu", "Pascha Nostrum": "Le Christ, notre Pâque", "Dedit Dominus Confessionem Sancto Suo": "Le Seigneur a donné à son saint de le louer", "Dum esset Salvator in monte": "Tandis que le Sauveur était sur la montagne", "Ecce apertum est Templum tabernaculi": "Voici que s'est ouvert le temple du tabernacle", "Inveni David servum meum": "J'ai trouvé David, mon serviteur", "Tibi Laus": "À toi la louange", "Ego Sum Alpha et Omega": "Je suis l'Alpha et l'Oméga", "Benedicamus Domino, Deo gracias": "Bénissons le Seigneur, rendons grâce à Dieu", "Qui habitat in adiutorio altissimi (Part I)": "Celui qui demeure sous la protection du Très-Haut (I)", "Qui habitat in adiutorio altissimi (Part II)": "Celui qui demeure sous la protection du Très-Haut (II)", "Dum Pater Familias": "Quand le Père de famille, Roi de l'univers", "Deum verum": "Le vrai Dieu", "Domine quinque talenta tradidisti michi": "Seigneur, tu m'as confié cinq talents", "Sanctorum Exultatio": "L'allégresse des saints", "Letentur celi et exultet terra": "Que les cieux se réjouissent et que la terre exulte", "Gratias Dei Patris": "Grâces à Dieu le Père", "Surrexit Dominus": "Le Seigneur est ressuscité", "Alleluia. Hodie in Bethlehem puer natus est": "Alléluia. Aujourd'hui, à Bethléem, un enfant nous est né", "Αινείτε τον Κύριον": "Louez le Seigneur", "Itaque Convenit": "Il convient donc", "Crucem Tuam": "Ta Croix, nous l'adorons", "Kyrie eleison": "Seigneur, aie pitié", "Puer natus est nobis": "Un enfant nous est né", "Hec Dies, quam fecit Dominus": "Voici le jour que le Seigneur a fait", "Sanctus": "Saint, saint, saint", "O Quando in Cruce": "Ô, quand sur la Croix", "Congratulamini mihi omnes qui diligitis Dominum": "Réjouissez-vous avec moi, vous tous qui aimez le Seigneur", "Dominus regnavit": "Le Seigneur règne", "Lamentatio Sanctae Matris Ecclesiae Constantinopolitanae": "Lamentation de la sainte Mère Église de Constantinople", "Summe Trinitati": "À la Trinité souveraine", "Exultantes collaudemus": "Dans l'allégresse, louons ensemble", "Veritas mea; Posui adiutorium; Misericordia mea": "Ma vérité ; J'ai placé mon secours ; Ma miséricorde", "Propter Nimiam Caritatem": "À cause du grand amour dont il nous a aimés", "In Exitu Israël": "Quand Israël sortit d'Égypte", "Felix per Omnes dei Plebs": "Heureux en tout lieu le peuple de Dieu", "Venite exultemus": "Venez, exultons", "Salve Regina (ton simple)": "Salut, ô Reine (ton simple)", "Gloria, laus et honor": "Gloire, louange et honneur", "Ave Maria (premier mode)": "Je vous salue, Marie (premier mode)"};
/* paroles : data/radio-textes.json du site (original, traduction, source, contexte), chargées à la première demande */
RADIO.textes = null;
const radioTextes = () => RADIO.textes ? Promise.resolve(RADIO.textes) : fetch('v/radio-textes.json').then(r => r.json()).then(t => (RADIO.textes = t)).catch(() => ({}));
/* chant en cours : à la demande on connaît sa place ; en direct, on le retrouve par son titre */
/* titre affiché : les chants russes (slavon) en français */
function radioTitreFr() {
  const c = /[\u0400-\u04FF]/.test(RADIO.titre) && radioChantCourant(), fr = c && RADIO.titresFr[c.t];
  return fr ? fr + (c.a ? ' · ' + c.a : '') : RADIO.titre;
}
function radioChantCourant() {
  if (RADIO.dem) return RADIO.listes[RADIO.dem.l].chants[RADIO.dem.i];
  const t = RADIO.titre.split(' · ')[0].trim();
  for (const x of RADIO.listes) for (const c of x.chants) if (c.t === t || c.t.startsWith(t)) return c;
  if (RADIO.local) { const s = RADIO.chants[RADIO.k % RADIO.chants.length].src; for (const x of RADIO.listes) for (const c of x.chants) if (c.l === s) return c; }
  return null;
}
function radioLocal() {
  RADIO.local = true; RADIO.k = Math.floor(Math.random() * RADIO.chants.length);
  radioPiste();
}
function radioPiste() {
  const c = RADIO.chants[RADIO.k % RADIO.chants.length];
  RADIO.titre = c.titre; RADIO.audio.src = c.src; RADIO.audio.play().catch(() => {}); radioMaj();
}
const egaliseur = '<span class="eg" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
/* bloc radio de l'accueil (27 décembre 2026) : une seule ligne, dans le même style que la barre de la Bible audio (noir charbon).
   Toucher l'image ou le titre ouvre la liste des chants */
const RC_NOTE = '<path d="M4 6h9M4 10h9M4 14h6M17 4.5v11M17 4.5l3.5-1M17 15.5a2.5 2.5 0 1 1-2.5-2.5 2.5 2.5 0 0 1 2.5 2.5"/>';
/* vignette de la radio : l'ange (l'essai avec le logo et les ondes n'a pas été gardé) ; de petites barres s'animent dessus pendant l'écoute */
const vignetteRadio = `<span class="rv"><img src="v/radio-ange.webp" alt="">${egaliseur}</span>`;
function carteRadio(pop) {
  return `<div class="rc"><button class="rc-l" data-act="radio-demande" aria-label="Choisir un chant">${vignetteRadio}<span class="rc-tx"><small></small><b></b></span></button>${pop ? '' : `<button class="rc-p" data-act="paroles" aria-label="Paroles du chant">${sv(RC_NOTE, 17)}</button>`}<button class="rc-b" data-act="radio"></button>${pop ? `<button class="rc-p rc-x" data-act="radio-pop-fermer" aria-label="Fermer">${sv('<path d="M7 7l10 10M17 7L7 17"/>', 16)}</button>` : ''}</div>`;
}
function majCarteRadio(r) {
  r.classList.toggle('joue', RADIO.joue && !RADIO.charge); r.classList.toggle('charge', RADIO.charge); r.classList.toggle('dem', !!RADIO.dem);
  const poser = (e, x) => { if (e.dataset.x !== x) { e.dataset.x = x; e.textContent = x; } }; /* seulement si le texte change (sinon la traduction clignoterait) */
  poser($('small', r), RADIO.dem ? 'À la demande' : 'Radio en direct'); poser($('b', r), radioTitreFr());
  const b = $('.rc-b', r); b.setAttribute('aria-label', RADIO.joue ? 'Mettre en pause' : 'Écouter le direct'); b.innerHTML = sv(RADIO.joue ? EC_ICO.joue : EC_ICO.pause, 23);
}
function radioPop() {
  if ($('#radio-pop')) return fermerRadioPop();
  const p = document.createElement('div'); p.id = 'radio-pop'; p.className = 'rm-pop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Radio Doxologie');
  /* même bloc que sur l'accueil, avec une croix */
  p.innerHTML = carteRadio(true); majCarteRadio($('.rc', p));
  app.appendChild(p); $('.rm-carre')?.setAttribute('aria-expanded', 'true');
}
function fermerRadioPop() {
  const p = $('#radio-pop'); $('.rm-carre')?.setAttribute('aria-expanded', 'false'); if (!p || p.classList.contains('sort')) return;
  p.classList.add('sort'); setTimeout(() => p.remove(), 220);
}
document.addEventListener('pointerdown', e => { if ($('#radio-pop') && !e.target.closest('#radio-pop, .radio-mini, .feuille, .feuille-voile')) fermerRadioPop(); }, true);
function radioMaj() {
  /* mise à jour sur place, sans recréer les blocs */
  $$('.rc').forEach(majCarteRadio);
  let m = $('#radio-mini');
  if (RADIO.joue && !$('#defile .rc')) {   /* (la page qui s'efface ne compte pas) */
    if (!m) { m = document.createElement('div'); m.id = 'radio-mini'; app.appendChild(m); }
    m.className = 'radio-mini rm-' + lire('radioCoin', 'bg'); m.innerHTML = `<button class="rm-carre" data-act="radio-pop" aria-label="Radio Doxologie" aria-expanded="${!!$('#radio-pop')}">${vignetteRadio}</button>`;
  } else if (m) m.remove();
}
/* Petit bloc radio rangé en bas : quand un panneau s'ouvre en bas (sélection d'un verset dans la Bible, fiche de la carte),
   il remonte au-dessus de ce panneau au lieu de le cacher, puis redescend quand le panneau se ferme */
(() => {
  let raf = 0;
  const recaler = () => { raf = 0;
    const m = $('#radio-mini'); if (!m) return;
    if (!/rm-b[gd]/.test(m.className) || m.classList.contains('rm-tient')) { m.style.bottom = ''; return; }
    const ra = app.getBoundingClientRect(), k = ra.height / app.offsetHeight || 1;
    let haut = Infinity;
    $$('.bib-sel, #fiche-epingle > *').forEach(p => { if (p.classList.contains('sort')) return; const r = p.getBoundingClientRect(); if (r.height > 0) haut = Math.min(haut, r.top); });
    m.style.bottom = haut === Infinity ? '' : Math.round((ra.bottom - haut) / k + 12) + 'px';
  };
  const plus = () => { if (!raf) raf = requestAnimationFrame(recaler); };
  new MutationObserver(plus).observe(app, { childList: true, subtree: true });
  addEventListener('resize', plus);
})();
/* Petit bloc radio : on le fait glisser avec le doigt, il se range dans le coin le plus proche (haut / bas, gauche / droite) et y reste */
(() => {
  let m = null, x0 = 0, y0 = 0, bx = 0, by = 0, bouge = false, empeche = false;
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest('#radio-mini'); if (!el) return;
    m = el; x0 = e.clientX; y0 = e.clientY; bouge = false;
    const r = el.getBoundingClientRect(), a = app.getBoundingClientRect(); bx = r.left - a.left; by = r.top - a.top;
  });
  document.addEventListener('pointermove', e => {
    if (!m) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (!bouge) { if (Math.hypot(dx, dy) < 7) return; bouge = true; fermerRadioPop();
      m.style.transition = 'none'; m.style.animation = 'none'; m.style.left = bx + 'px'; m.style.top = by + 'px'; m.style.right = 'auto'; m.style.bottom = 'auto'; m.classList.add('rm-tient'); }
    m.style.transform = `translate(${dx}px, ${dy}px) scale(1.06)`;
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  const fin = e => {
    if (!m) return; const el = m; m = null; if (!bouge) return;
    empeche = true; setTimeout(() => { empeche = false; }, 350);
    const a = app.getBoundingClientRect(), r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2 - a.left, cy = r.top + r.height / 2 - a.top;
    const coin = (cy < a.height / 2 ? 'h' : 'b') + (cx < a.width / 2 ? 'g' : 'd');
    ecrire('radioCoin', coin);
    /* on mesure la place d'arrivée, puis on y glisse en douceur depuis l'endroit où le doigt l'a lâché */
    el.classList.remove('rm-bg', 'rm-bd', 'rm-hg', 'rm-hd', 'rm-tient'); el.classList.add('rm-' + coin);
    el.style.cssText = 'animation:none'; const r2 = el.getBoundingClientRect();
    el.animate([{ transform: `translate(${r.left - r2.left}px, ${r.top - r2.top}px) scale(1.06)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,1.2,.4,1)' });
  };
  document.addEventListener('pointerup', fin); document.addEventListener('pointercancel', fin);
  /* après un glissement, le doigt levé ne doit pas ouvrir la radio */
  document.addEventListener('click', e => { if (empeche && e.target.closest('#radio-mini')) { e.stopPropagation(); e.preventDefault(); } }, true);
})();
async function radioTitre() {
  if (RADIO.local || RADIO.dem) return;
  try { const r = await (await fetch(RADIO.etat, { cache: 'no-store' })).json(); const s = [].concat(r.icestats.source)[0];
    if (s && s.title) { const d = document.createElement('textarea'); d.innerHTML = s.title; RADIO.titre = d.value.replace(' — ', ' · '); radioMaj(); } } catch (e) { RADIO.bloque = true; }
}
function radioBasculer() {
  radioAudio(); if (!RADIO.joue && EC.joue) EC.audio.pause();
  if (RADIO.joue) { RADIO.audio.pause(); RADIO.audio.src = ''; RADIO.joue = RADIO.charge = false; }
  else if (RADIO.dem) return radioDemande(RADIO.dem.l, RADIO.dem.i);
  else radioDirect(true);
  radioMaj();
}
/* écouter un chant choisi ; à la fin, le suivant de la même liste */
function radioDemande(l, i) {
  if (EC.joue) EC.audio.pause();
  radioAudio();
  const ch = RADIO.listes[l].chants; i = ((i % ch.length) + ch.length) % ch.length;
  /* site bloqué : on saute au prochain chant joint à l'app */
  if (RADIO.bloque && !ch[i].l) { const k = ch.findIndex((c, n) => n > i && c.l); i = k >= 0 ? k : ch.findIndex(c => c.l); }
  const c = ch[i]; RADIO.dem = { l, i }; RADIO.local = false;
  RADIO.titre = c.t + (c.a ? ' · ' + c.a : '');
  RADIO.audio.src = RADIO.bloque && c.l ? c.l : c.u; RADIO.audio.play().catch(() => {});
  RADIO.joue = RADIO.charge = true; radioMaj(); majListeRadio();
}
/* revenir au direct */
function radioDirect(deja) {
  radioAudio(); RADIO.dem = null;
  if (!deja) { RADIO.titre = 'Chants liturgiques, en continu'; RADIO.local = false; }
  if (RADIO.local) { RADIO.joue = RADIO.charge = true; radioPiste(); }
  else { RADIO.audio.src = RADIO.flux + '?t=' + Date.now(); RADIO.audio.play().catch(() => {}); RADIO.joue = RADIO.charge = true; radioTitre();
    /* flux muet après 7 s : on passe aux chants fournis */
    setTimeout(() => { if (RADIO.joue && RADIO.charge && !RADIO.local && !RADIO.dem) radioLocal(); }, 7000); }
  radioMaj(); majListeRadio();
}
function radioAudio() {
  if (!RADIO.audio) { RADIO.audio = new Audio(); RADIO.audio.preload = 'none';
    RADIO.audio.addEventListener('playing', () => { RADIO.charge = false; radioMaj(); });
    RADIO.audio.addEventListener('ended', () => { if (!RADIO.joue) return; if (RADIO.dem) return radioDemande(RADIO.dem.l, RADIO.dem.i + 1); if (RADIO.local) { RADIO.k++; radioPiste(); } });
    RADIO.audio.addEventListener('error', () => { if (!RADIO.joue) return;
      if (RADIO.dem) { const c = RADIO.listes[RADIO.dem.l].chants[RADIO.dem.i];
        if (c.l && !RADIO.audio.src.endsWith(c.l)) { RADIO.audio.src = c.l; RADIO.audio.play().catch(() => {}); return; }
        RADIO.joue = RADIO.charge = false; radioMaj(); return dire('Ce chant ne peut pas être lu ici'); }
      if (!RADIO.local) return radioLocal();
      RADIO.joue = RADIO.charge = false; radioMaj(); dire('La radio ne répond pas pour le moment'); }); }
}
/* feuille « À la demande » : trois listes, un chant se lance d'un toucher */
let ongletRadio = 0;
/* choix du chapitre (Évangile selon saint Jean : 21 chapitres ; le prototype contient le chapitre 1) */
function feuilleChapitres() {
  feuille(teteFeuille('Évangile selon saint Jean', 'Les', 'chapitres') + `
    <div class="chap-grille">${Array.from({ length: 21 }, (_, i) => `<button data-chap="${i + 1}" class="${i ? '' : 'on'}">${i + 1}</button>`).join('')}</div>
    <p class="chap-note">Dans ce prototype, seul le chapitre 1 est disponible.</p>`, f => {
    f.addEventListener('click', e => { const b = e.target.closest('[data-chap]'); if (!b) return;
      if (b.dataset.chap === '1') { fermerFeuille(); location.hash = '#bible'; } else dire('Chapitre ' + b.dataset.chap + ' : disponible dans l’app iPhone'); });
  });
}
/* feuille des paroles : titre (et sa traduction), puis le texte en traduction, en original ou les deux */
let vueParoles = 'duo';
async function feuilleParoles() {
  const c = radioChantCourant();
  const T = await radioTextes(), x = c && T[c.k];
  if (!x) return dire('Paroles pas encore disponibles pour ce chant');
  const fr = RADIO.titresFr[c.t];
  const bloc = s => s.split(/\n\s*\n/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const corps = () => vueParoles === 'fr' ? `<div class="pa-texte">${bloc(x.fr)}</div>`
    : vueParoles === 'or' ? `<div class="pa-texte or">${bloc(x.original)}</div>`
    /* interlinéaire : chaque vers dans sa langue, et sa traduction juste dessous */
    : `<div class="pa-duo">${x.original.split(/\n\s*\n/).map((p, i) => { const o = p.split('\n'), t = (x.fr.split(/\n\s*\n/)[i] || '').split('\n');
        return `<div class="pa-strophe">${Array.from({ length: Math.max(o.length, t.length) }, (_, n) => `<p class="pa-o">${esc(o[n] || '')}</p>${t[n] ? `<p class="pa-f">${esc(t[n])}</p>` : ''}`).join('')}</div>`; }).join('')}</div>`;
  feuille(teteFeuille('Paroles · ' + esc(x.langue), esc(fr || c.t).replace(/^(\S+)/, '$1'), '') + `
    ${(() => { /* seulement la date du chant (siècle ou année), tirée de « auteur et date » */
      const d = (x.auteurDate || '').match(/(?:avant le |vers |début |fin |milieu du )?(?:[IVX]+e(?:\s*[-–]\s*[IVX]+e)?\s*s\.?|\b\d{3,4}(?:\s*[-–]\s*\d{3,4})?\b)/);
      const l = [fr ? esc(c.t) : '', d ? `<span class="pa-date">${esc(d[0])}</span>` : ''].filter(Boolean);
      return l.length ? `<p class="pa-orig">${l.join(' · ')}</p>` : ''; })()}
    <div class="pa-zone">${corps()}</div>`, f => {
    f.classList.add('feuille-paroles');
    f.addEventListener('click', e => { const b = e.target.closest('[data-pa]'); if (!b) return; vueParoles = b.dataset.pa;
      $$('[data-pa]', f).forEach(y => y.setAttribute('aria-pressed', y === b)); $('.pa-zone', f).innerHTML = corps(); });
  });
}
function feuilleRadio() {
  if (RADIO.dem) ongletRadio = RADIO.dem.l;
  feuille(teteFeuille('Radio Doxologie', 'À la', 'demande').replace('<div class="tete">', '<div class="tete">' + vignetteRadio) + `
    <button class="rd-direct" data-rd-direct><span class="radio-direct"><span class="point"></span>Direct</span><span>Revenir au direct</span>${sv('<path d="M9 5l7 7-7 7"/>', 14)}</button>
    <div class="seg2 rd-onglets">${RADIO.listes.map((x, k) => `<button data-rd-onglet="${k}" aria-pressed="${k === ongletRadio}">${x.titre}</button>`).join('')}<button data-rd-onglet="fav" aria-pressed="${ongletRadio === 'fav'}">Favoris</button></div>
    ${RADIO.bloque ? '<p class="rd-note">Ici, seuls les chants marqués d’une note se lisent ; tous seront disponibles dans l’app.</p>' : ''}
    <details class="rd-latin" hidden><summary>Pourquoi le latin ?${sv('<path d="M6 9l6 6 6-6"/>', 14)}</summary><p>Issu de l’époque où l’Occident priait en latin en pleine communion avec l’Église orthodoxe, ce répertoire rassemble des textes datés des premiers siècles et souvent tirés des psaumes avec des mélodies surtout du haut Moyen Âge dédiés au Christ, à la Mère de Dieu, aux saints. S’y ajoutent quelques prières plus tardives, comme l’Ave Maria, retenues pour leur proximité avec la tradition occidentale et leur compatibilité avec l’orthodoxie.</p></details>
    <ol class="rd-liste"></ol>`, f => {
    f.classList.add('feuille-radio');
    f.addEventListener('click', e => {
      const o = e.target.closest('[data-rd-onglet]'); if (o) { ongletRadio = o.dataset.rdOnglet === 'fav' ? 'fav' : +o.dataset.rdOnglet; $$('[data-rd-onglet]', f).forEach(b => b.setAttribute('aria-pressed', b === o)); return majListeRadio(); }
      const fv = e.target.closest('[data-rd-fav]'); if (fv) { basculerFavRadio(fv.dataset.rdFav); dire(etat.favRadio.includes(fv.dataset.rdFav) ? 'Ajouté à vos favoris' : 'Retiré de vos favoris'); return majListeRadio(); }
      const c = e.target.closest('[data-rd-chant]'); if (c) return radioDemande(+c.dataset.rdL, +c.dataset.rdChant);
      if (e.target.closest('[data-rd-direct]')) { radioDirect(); fermerFeuille(); }
    });
    majListeRadio();
  });
}
function majListeRadio() {
  const ol = $('#fe .rd-liste'); if (!ol) return;
  $('#fe [data-rd-direct]').hidden = RADIO.joue && !RADIO.dem; /* déjà en direct : inutile de le proposer */
  $('#fe .rv').classList.toggle('va', RADIO.joue);
  const fav = ongletRadio === 'fav';
  $('#fe .rd-latin').hidden = fav || RADIO.listes[ongletRadio].id !== 'latins';
  /* « Favoris » : les chants marqués de toutes les listes, avec leur place dans la liste d'origine (l, i) */
  const items = fav ? RADIO.listes.flatMap((x, l) => x.chants.map((c, i) => ({ c, l, i }))).filter(o => etat.favRadio.includes(o.c.k))
    : RADIO.listes[ongletRadio].chants.map((c, i) => ({ c, l: ongletRadio, i }));
  ol.innerHTML = items.length ? items.map(({ c, l, i }) => { const ici = RADIO.dem && RADIO.dem.l === l && RADIO.dem.i === i, ok = !RADIO.bloque || c.l, on = etat.favRadio.includes(c.k);
    return `<li><button data-rd-chant="${i}" data-rd-l="${l}" class="${ici ? 'on' : ''}${ok ? '' : ' off'}"${ok ? '' : ' disabled'}><span class="n">${ici && RADIO.joue ? egaliseur : String(i + 1).padStart(2, '0')}</span><span class="tx">${(() => { const fr = /[\u0400-\u04FF]/.test(c.t) && RADIO.titresFr[c.t]; return fr ? `<span class="t">${esc(fr)}</span><span class="a o">${esc(c.t)}</span>` : `<span class="t">${esc(c.t)}</span>`; })()}${c.a ? `<span class="a">${esc(c.a)}</span>` : ''}</span>${RADIO.bloque && c.l ? sv('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>', 15) : ''}</button>` +
      `<button class="rd-fav" data-rd-fav="${esc(c.k)}" aria-pressed="${on}" aria-label="${on ? 'Retirer des favoris' : 'Ajouter aux favoris'}">${sv(ICO_COEUR, 18)}</button></li>`; }).join('')
    : `<li class="rd-vide">Touchez le cœur d’un chant pour le retrouver ici.</li>`;
}
/* chants de la radio en favoris (gardés sur le téléphone, par identifiant du chant) */
function basculerFavRadio(k) { const i = etat.favRadio.indexOf(k); if (i < 0) etat.favRadio.push(k); else etat.favRadio.splice(i, 1); ecrire('favRadio', etat.favRadio); }
radioTitre(); setInterval(() => { if (RADIO.joue || $('.rc')) radioTitre(); }, 20000);

/* Bible : bibliothèque des livres et chapitres (maquettes « Lire » et « Chapitres » du canevas) */
const LIVRES = [{"t":"Livres mosaïques","m":"Pentateuque · 5 livres","l":[["Genèse",50,"genese"],["Exode",40,"exode"],["Lévitique",27,"levitique"],["Nombres",36,"nombres"],["Deutéronome",34,"deuteronome"]],"nt":false},{"t":"Livres historiques","m":"De Josué aux Maccabées · 19 livres","l":[["Josué",24,"josue"],["Juges",21,"juges"],["Ruth",4,"ruth"],["1 Rois",31,"1regnes"],["2 Rois",24,"2regnes"],["3 Rois",22,"3regnes"],["4 Rois",25,"4regnes"],["1 Paralipomènes",29,"1paralipomenes"],["2 Paralipomènes",36,"2paralipomenes"],["1 Esdras",9,"1esdras"],["Esdras",10,"esdras"],["Néhémie",13,"nehemie"],["Esther",10,"esther"],["Judith",16,"judith"],["Tobie",14,"tobie"],["1 Maccabées",16,"1maccabees"],["2 Maccabées",15,"2maccabees"],["3 Maccabées",7,"3maccabees"],["4 Maccabées",18,"4maccabees"]],"nt":false},{"t":"Livres poétiques et sapientiaux","m":"Psautier et Sagesse · 9 livres","l":[["Psautier",151,"psautier"],["Proverbes",31,"proverbes"],["Ecclésiaste",12,"ecclesiaste"],["Cantique des cantiques",8,"cantiquedescantiques"],["Job",42,"job"],["Sagesse de Salomon",19,"sagessedesalomon"],["Sagesse de Sirac",51,"sagessedesirac"],["Psaumes de Salomon",18,"psaumesdesalomon"],["Prière de Manassé",1,"prieredemanasse"]],"nt":false},{"t":"Livres prophétiques","m":"Petits et grands prophètes · 21 livres","l":[["Osée",14,"osee"],["Amos",9,"amos"],["Michée",7,"michee"],["Joël",3,"joel"],["Abdias",1,"abdias"],["Jonas",4,"jonas"],["Nahum",3,"nahum"],["Habacuc",3,"habacuc"],["Sophonie",3,"sophonie"],["Aggée",2,"aggee"],["Zacharie",14,"zacharie"],["Malachie",4,"malachie"],["Isaïe",66,"isaie"],["Jérémie",52,"jeremie"],["Baruch",5,"baruch"],["Lamentations",5,"lamentations"],["Lettre de Jérémie",1,"lettredejeremie"],["Ézéchiel",48,"ezechiel"],["Suzanne",1,"suzanne"],["Daniel",12,"daniel"],["Bel et le dragon",1,"bel"]],"nt":false},{"t":"Évangiles et Actes","m":"Nouveau Testament · 5 livres","l":[["Matthieu",28,"matthieu"],["Marc",16,"marc"],["Luc",24,"luc"],["Jean",21,"jean"],["Actes des Apôtres",28,"actesdesapotres"]],"nt":true},{"t":"Épîtres et Apocalypse","m":"Saint Paul, épîtres catholiques, Apocalypse · 22 livres","l":[["Romains",16,"romains"],["1 Corinthiens",16,"1corinthiens"],["2 Corinthiens",13,"2corinthiens"],["Galates",6,"galates"],["Éphésiens",6,"ephesiens"],["Philippiens",4,"philippiens"],["Colossiens",4,"colossiens"],["1 Thessaloniciens",5,"1thessaloniciens"],["2 Thessaloniciens",3,"2thessaloniciens"],["1 Timothée",6,"1timothee"],["2 Timothée",4,"2timothee"],["Tite",3,"tite"],["Philémon",1,"philemon"],["Hébreux",13,"hebreux"],["Jacques",5,"jacques"],["1 Pierre",5,"1pierre"],["2 Pierre",3,"2pierre"],["1 Jean",5,"1jean"],["2 Jean",1,"2jean"],["3 Jean",1,"3jean"],["Jude",1,"jude"],["Apocalypse",22,"apocalypse"]],"nt":true}];
const COUV = { genese: 'v/livres/genese.webp', psautier: 'v/livres/psautier.webp', matthieu: 'v/bible/matthieu-hilandar.webp', marc: 'v/bible/marc-tzanes.webp', luc: 'v/bible/luc-hilandar.webp', jean: 'v/bible/jean-silence.webp' };
/* Ancien Testament dans la Segond 1910, au choix à côté de la Septante : chaque livre y a son propre identifiant (« ls_genese »), car les chapitres et les
   versets n'ont pas toujours les mêmes numéros (Psaumes, Jérémie…). Notes, surlignages et progression restent donc attachés à la traduction lue. */
function baseDe(id) { return String(id).startsWith('ls_') ? id.slice(3) : id; }
const livreDe = id => { const b = baseDe(id), S = b !== id && BI.segondAT.livres[b]; for (const g of LIVRES) for (const l of g.l) if (l[2] === b) return { nom: S ? l[0] + ' (Segond)' : l[0], n: S ? S.n : l[1], id, groupe: g }; return null; };
/* couverture : image si on l'a, sinon couverture typographique (couleur selon le groupe) */
const couverture = (l, k) => COUV[l[2]] ? `<span class="couv"><img src="${COUV[l[2]]}" alt=""></span>`
  : `<span class="couv couv-t couv-${k % 6}"><span>${esc(l[0])}</span></span>`;
let filtreLivres = 'tout';
PAGES.livres = { onglet: 'bible', haut: 'retour', image: true, rechercheHaut: true, rendre() {
  /* Tous les livres : même style que la fenêtre « Les livres » (cartes blanches, listes, pas de doré) ; un livre ouvre ses chapitres */
  const R = reprise(), couv = COUV[baseDe(R.l)] || COUV.jean, lu = baseDe(R.l); if (!R.texte) chargerTexte(R.l);
  const abrev = n => { const m = n.match(/^(\d)\s+(.*)$/), b = (m ? m[2] : n).normalize('NFD').replace(/[̀-ͯ]/g, ''); return (m ? m[1] : '') + b[0].toUpperCase() + b[1]; };
  const simple = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const fl = sv('<path d="M9 6l6 6-6 6"/>', 16);
  const groupes = LIVRES.filter(g => filtreLivres === 'tout' || (filtreLivres === 'nt') === g.nt);
  const nb = groupes.reduce((n, g) => n + g.l.length, 0);
  return `<div class="rg lv">
    <div class="lv-heros"><img class="ch-fond" src="${couv}" alt="">
    <p class="lv-eb pad">La Bible · ${nb} livres</p>
    <h1 class="h1 pad mc-h1" style="font-size:34px;font-weight:600">Les livres</h1>
    <div class="pad">
      <div class="lv-rep lv-rep-h">
        <span class="lv-rep-couv"><img src="${couv}" alt=""></span>
        <div class="lv-rep-t"><small>Reprendre la lecture</small><b>${esc(nomLivre(R.l))} ${R.c}, ${R.v + 1}</b><span class="lv-barre"><i style="width:${Math.max(3, R.pct)}%"></i></span><em>${R.c} chapitre${R.c > 1 ? 's' : ''} sur ${R.n}</em></div>
        <button class="lv-rep-go" data-go="bible" aria-label="Continuer la lecture">${sv('<path d="M7 4.8v14.4a.9.9 0 001.4.8l11.3-7.2a.9.9 0 000-1.6L8.4 4a.9.9 0 00-1.4.8z" fill="currentColor" stroke="none"/>', 16)}</button>
      </div>
    </div></div>
    <div class="pad">
      <label class="fl-cherche lv-cherche">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 17)}<input id="lv-q" type="search" placeholder="Chercher un livre" aria-label="Chercher un livre" autocomplete="off"></label>
      <div class="seg fl-seg lv-seg">${[['tout', 'Toute la Bible'], ['at', 'Ancien'], ['nt', 'Nouveau']].map(([k, t]) => `<button data-act="filtre-livres" data-f="${k}" aria-pressed="${k === filtreLivres}">${t}</button>`).join('')}</div>
      <div class="lv-grille lv-intro"><button class="fl-nom lv-l" data-go="introduction-ecritures"><i class="lv-livre" aria-hidden="true"></i><span class="fl-n">Introduction aux Écritures<small>Avant de lire</small></span></button></div>
      ${filtreLivres === 'at' ? '' : `<section class="lv-ev"><h2>Les Évangiles</h2><div class="lv-ev-p" data-glisse>${['matthieu', 'marc', 'luc', 'jean'].map(l => `<button data-ton="${tonDe(l)}" data-go="evangile-${l}"><img src="${COUV[l]}" alt=""><span><small>saint</small>${nomLivre(l)}</span></button>`).join('')}</div></section>`}
      <div class="lv-liste">${groupes.map(g => `<section class="lv-g"><div class="lv-gt"><span class="lv-figs">${[...new Set(g.l.map(l => ICONE_LIVRE[l[2]]).filter(Boolean))].slice(0, 3).map(f => `<img src="v/livres/${f}.webp" alt="" decoding="async">`).join('')}</span><h2>${esc(g.t)}</h2><small>${g.l.length} livre${g.l.length > 1 ? 's' : ''}</small></div>
        <div class="lv-grille">${g.l.map(l => `<button class="fl-nom lv-l${l[2] === lu ? ' actuel' : ''}" data-ton="${tonDe(l[2])}" data-go="${pageLivre(l[2])}" data-n="${esc(simple(l[0]))}"><span class="fl-n">${esc(l[0])}<small>${l[2] === lu ? 'En cours' : `${livreDe(prefTrad(l[2])).n} ${l[0] === 'Psautier' ? 'psaumes' : l[1] > 1 ? 'chapitres' : 'chapitre'}`}</small></span></button>`).join('')}</div></section>`).join('')}
        <p class="fl-aucun lv-aucun" hidden>Aucun livre ne correspond.</p></div>
    </div>
  </div>`;
} };
/* recherche dans « Tous les livres » : on masque les livres qui ne correspondent pas, sans redessiner la page */
document.addEventListener('input', e => {
  if (e.target.id !== 'lv-q' && e.target.id !== 'lv-q2') return;
  const duHaut = e.target.id === 'lv-q2'; if (duHaut) $('#lv-q').value = e.target.value;
  const q = e.target.value.trim().normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  let total = 0;
  $$('#defile .lv-g').forEach(g => { let n = 0; $$('.lv-l', g).forEach(b => { const ok = !q || b.dataset.n.includes(q); b.hidden = !ok; if (ok) n++; }); g.hidden = !n; total += n; });
  $$('#defile :is(.lv-ev, .lv-intro)').forEach(x => { x.hidden = !!q; });
  const a = $('#defile .lv-aucun'); if (a) a.hidden = total > 0;
  /* recherche du haut : les résultats commencent juste dessous, et la page garde assez de hauteur pour y rester */
  if (duHaut) { $('#defile .lv').classList.add('lv-haut'); defile.scrollTop += $('#defile .lv-seg').getBoundingClientRect().bottom - $('#haut .lv-flot').getBoundingClientRect().bottom + 4; }
});
document.addEventListener('focusout', e => { if (e.target.id === 'lv-q2') setTimeout(() => { $('#defile .lv')?.classList.remove('lv-haut'); livresDefilement(); }, 150); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && /^lv-q2?$/.test(e.target.id)) e.target.blur(); });
PAGES.chapitres = { onglet: 'bible', haut: 'retour', image: true, rendre(id) {
  const L = livreDe(prefTrad(id)) || livreDe('jean'), R = reprise(), jean = L.id === R.l, titres = !!(editionDe(L.id) || {}).parties, k = LIVRES.indexOf(L.groupe);
  const psaumes = baseDe(L.id) === 'psautier', unite = psaumes ? 'psaumes' : L.n > 1 ? 'chapitres' : 'chapitre';
  const v = R.v, lus = chapLus(L.id).length, pct = jean ? R.pct : 0;
  chargerTexte(L.id, jean && !R.texte ? () => { if (route.nom === 'chapitres') rendre(); } : null);
  /* image du livre : sa couverture si on l'a, sinon l'icône byzantine de son auteur (comme dans la liste des livres) */
  const IMG = COUV[baseDe(L.id)] || (ICONE_LIVRE[L.id] ? `v/livres/${ICONE_LIVRE[L.id]}.webp` : null);
  const fl = sv('<path d="M9 6l6 6-6 6"/>', 16);
  const jouer = sv('<path d="M7 4.8v14.4a.9.9 0 001.4.8l11.3-7.2a.9.9 0 000-1.6L8.4 4a.9.9 0 00-1.4.8z" fill="currentColor" stroke="none"/>', 15);
  /* anneau de progression : part du livre déjà lue */
  const r = 19, per = 2 * Math.PI * r;
  const anneau = `<svg class="ch-anneau" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="${r}"/><circle class="p" cx="23" cy="23" r="${r}" style="stroke-dasharray:${per.toFixed(1)};stroke-dashoffset:${(per * (1 - Math.max(pct, 3) / 100)).toFixed(1)}"/></svg>`;
  const go = (editionDe(L.id) || {}).icone, lire1 = lisible(L.id, 1);
  const grille = () => `<div class="ch-grille">${Array.from({ length: L.n }, (_, i) => { const cours = jean && i + 1 === R.c, lu = chapLus(L.id).includes(i + 1);
      return `<button data-act="ouvrir-chap" data-livre="${L.id}" data-chap="${i + 1}"${cours ? ' class="en-cours" aria-current="true"' : lu ? ' class="lu"' : ''} aria-label="${psaumes ? 'Psaume' : 'Chapitre'} ${i + 1}${cours ? ', en cours' : ''}">${i + 1}${cours ? `<i style="--p:${Math.round(100 * R.part)}%"></i>` : ''}</button>`; }).join('')}</div>
    <div class="ch-legende"><span><i class="cours"></i>En cours</span><span><i class="lu"></i>Lu</span><span><i class="alire"></i>À lire</span></div>`;
  if (go) return `<div class="heros vi-heros be-heros be-heros2"><img src="${go.src}" alt=""${go.cadre ? ` style="object-position:${go.cadre}"` : ''}></div>
  <div class="vi-tete pad be-nt"><p class="vi-honneur">${esc(editionDe(L.id).titre)}</p><h1 class="vi-nom">${esc(editionDe(L.id).nom)}</h1>
    <div class="vi-actions">${lire1 ? `<button class="vi-b be-lire" data-act="ouvrir-chap" data-livre="${L.id}" data-chap="${jean ? R.c : 1}">${jean ? `Reprendre au ${R.c}, ${v + 1}` : 'Commencer'}</button>` : ''}<button class="vi-b" data-go="evangile-${L.id}">${titres && !editionDe(L.id).apotre ? 'L’évangéliste' : 'Le livre'}</button></div></div>
  <div class="pad be-listech"><div class="ch-sec"><h2>${L.n} ${unite}</h2>${lus ? `<span>${lus} lu${lus > 1 ? 's' : ''}</span>` : ''}</div>${lus ? `<div class="be-av" role="img" aria-label="${lus} ${unite} lus sur ${L.n}"><i style="width:${100 * lus / L.n}%"></i></div>` : ''}${titres ? sommaire(L.id) + (editionDe(L.id).apotre ? '<p class="be-note">Titres traditionnels, répartis par Doxologie selon les chapitres actuels.</p>' : '') : grille()}<button class="be-src" data-act="sources-bible" data-livre="${L.id}">Sources et traductions</button></div>`;
  return `<section class="ch-tete">
    ${IMG ? `<img class="ch-fond" src="${IMG}" alt="">` : `<span class="ch-fond couv-${k % 6}"></span>`}
    <div class="ch-haut">
      ${IMG ? `<span class="ch-couv"><img src="${IMG}" alt=""></span>` : `<span class="ch-couv couv-t couv-${k % 6}"><span>${esc(L.nom)}</span></span>`}
      <div class="ch-info"><p class="ch-eb">${esc(L.groupe.t)}</p><h1>${esc(L.nom)}</h1>
        <p class="ch-meta"><span>${L.n} ${unite}</span>${jean ? `<span>·</span><span>${pct} % lu</span>` : ''}</p></div>
    </div>
  </section>
  <div class="ch-corps">
    ${titres ? `<button class="be-lien be-vers" data-go="evangile-${L.id}">L’évangéliste et son livre${FLECHE}</button>` : ancienDe(L.id).argument || ANC.synopses[L.id] ? `<button class="be-lien be-vers" data-go="ancien-${L.id}">${ANC.synopses[L.id] || ['actesdesapotres', 'apocalypse'].includes(L.id) ? 'Introduction au livre' : 'Introduction à l’épître'}${FLECHE}</button>` : ''}
    <button class="ch-reprendre" data-act="ouvrir-chap" data-livre="${L.id}" data-chap="${jean ? R.c : 1}">
      <span class="ch-r-ic">${jean ? anneau : ''}<b>${jean ? R.c : sv('<path d="M8 5.2v13.6a.9.9 0 001.4.75l10.2-6.8a.9.9 0 000-1.5L9.4 4.45A.9.9 0 008 5.2z" fill="currentColor" stroke="none"/>', 17)}</b></span>
      <span class="ch-r-tx"><small>${jean ? 'Reprendre' : 'Commencer'}</small><b>${psaumes ? 'Psaume' : 'Chapitre'} ${jean ? `${R.c}, verset ${v + 1}` : 1}</b><span>${jean ? esc(R.texte) : titres ? esc(editionDe(L.id, 1).t) : `Le début ${psaumes ? 'du Psautier' : 'du livre'}`}</span></span>
      <span class="ch-r-fl">${fl}</span>
    </button>
    <div class="ch-sec"><h2>${psaumes ? 'Psaumes' : 'Chapitres'}</h2><span>${lus} sur ${L.n} ${psaumes ? 'lus' : 'lus'}</span></div>
    ${titres ? `${sommaire(L.id)}<button class="be-src" data-act="sources-bible" data-livre="${L.id}">Sources et traductions</button>` : `${grille()}
    <button class="be-src" data-act="sources-bible" data-livre="${L.id}">Sources et traductions</button>`}
  </div>`;
} };

/* Pâques orthodoxe (comput julien, rendu en date civile : +13 jours entre 1900 et 2099) */
function paquesOrthodoxe(an) {
  const a = an % 4, b = an % 7, c = an % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
  const mois = Math.floor((d + e + 114) / 31), jour = (d + e + 114) % 31 + 1;
  return new Date(an, mois - 1, jour + 13);
}
/* Salutation des grandes fêtes : Noël (selon le calendrier choisi) et le temps pascal, de Pâques à la veille de l'Ascension */
function salutFete(t) {
  const j = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  const noel = etat.calendrier === 'julien' ? j.getMonth() === 0 && j.getDate() === 7 : j.getMonth() === 11 && j.getDate() === 25;
  if (noel) return `Joyeux Noël ${prenomCompte()},`;
  const p = paquesOrthodoxe(j.getFullYear()), ecart = Math.round((j - p) / 864e5);
  if (ecart >= 0 && ecart < 39) return 'Christ est ressuscité !';
  return null;
}
/* Aujourd'hui */
/* retour à l'accueil juste après la méditation : la coche se pose, avec une double vibration (une seule fois) */
function validerMeditation() {
  const b = $('.vj-fini'); if (!etat.medVient || !b) return; etat.medVient = false;
  b.classList.add('vj-vient'); setTimeout(() => { if (b.isConnected && etat.tic) { etat.tic(12); setTimeout(() => etat.tic(18), 110); } }, 420);
}
PAGES.aujourdhui = { onglet: 'aujourdhui', image: true, rendre() {
  const j = jourDonnees(), s = D.SAINTS[j.une];
  const heure = new Date().getHours(); /* bonjour 6 h-18 h, bonsoir le reste du temps (soir et nuit) */
  const maFete = estMaFete(etat.jour);
  const salut = salutFete(maintenantEglise()) || (maFete ? 'Bonne fête ' + prenomCompte() + ',' : (heure >= 6 && heure < 18 ? 'Bonjour' : 'Bonsoir') + ' ' + prenomCompte() + ',');
  const autre = etat.jour !== AUJ, pucesOuvertes = !!maFete || lire('pucesOuvertes', false); /* « Votre église » et « Votre fête » : repliées par défaut, toujours visibles le jour de sa fête */
  return `
  ${herosAccueil(j)}
  <div class="accueil-jour pad">
    <p class="it salut">${salut}</p>
    <p class="salut-date">${(d => d[0].toUpperCase() + d.slice(1))(dateLongue(etat.jour))}${veilleSoir() && etat.jour === AUJ ? '<span class="salut-vepres">depuis les vêpres</span>' : ''}</p>
    ${maFete ? `<p class="fete-voeu">${/^(Marie|Anne|Catherine|Hélène|Sophie|Xénia|Geneviève)/.test(maFete.patron) ? 'Sainte' : 'Saint'} ${esc(maFete.patron)}, priez Dieu pour nous.</p>` : ''}
    <div class="jour-infos"><button class="puce" data-act="ton">Ton ${j.ton}</button><button class="puce puce-jeune" data-act="jeune">${(() => { const c = caremeDu(etat.jour); return c ? `<span class="point point-careme"></span>${esc(c[0])}` : `<span class="point ${j.jeuneNiveau === 'strict' ? 'jeune-strict' : 'jeune-permis'}"></span>${j.jeune}`; })()}</button><button class="puce puce-plier" data-act="puces" aria-expanded="${pucesOuvertes}" aria-controls="jour-plus" aria-label="Votre église et votre fête">${sv('<path d="M6 9.5l6 6 6-6"/>', 16)}</button></div>
    <div class="jour-plus${pucesOuvertes ? ' ouvert' : ''}" id="jour-plus"${pucesOuvertes ? '' : ' inert'}><div><div class="jour-infos"><button class="puce" data-go="liste-paroisses"><span class="ico-paroisse" aria-hidden="true"></span><span class="puce-txt">${etat.paroisse ? esc(nomParoisse(etat.paroisse)) : 'Votre église'}</span></button>${puceFete()}</div></div></div>
    ${autre ? `<div class="jour-infos jour-retour"><button class="puce sombre" data-act="jour-auj">${I.retourner}Aujourd’hui</button></div>` : ''}
  </div>
  ${blocsAccueil({
    verset: () => `<section class="sec sec-verset">${blocVersetAccueil()}</section>`,
    cal: () => `
  ${(() => { /* petit bloc calendrier : la prochaine grande fête (une seule) */
    const f = Object.entries(FETES).filter(([k]) => k >= etat.jour).sort().slice(0, 1);
    if (!f.length) return '';
    const d = dateDe(f[0][0]), titreF = f[0][0] === etat.jour ? 'Fête du jour' : 'Prochaine fête';
    return `<section class="sec sec-cal"><div class="acc-cal-bloc"><button class="acc-cal" data-act="cal-fete-${f[0][0]}">
      ${f[0] && FETES_IMG[f[0][0]] ? `<span class="acc-cal-ico"><img src="${FETES_IMG[f[0][0]]}" alt=""></span>` : `<span class="acc-cal-date"><small>${d.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', '')}</small><b>${d.getDate()}</b><small>${MOIS_C[d.getMonth()]}</small></span>`}
      <span class="acc-cal-tx"><span class="acc-cal-h">${titreF}</span>${f.map(([k, n]) => `<span class="acc-cal-f"><b>${+k.slice(8)} ${MOIS[+k.slice(5, 7) - 1]}</b> ${esc(n)}</span>`).join('')}</span>
      <span class="gc-fl acc-cal-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button>${f[0] ? expFete(f[0][0], 'acc') : ''}</div></section>`; })()}`,
    fetes: () => { /* saints du jour en ronds, comme les repères de la carte : bord blanc, anneau rouge */
      const ids = [j.une, ...j.fetes].filter((id, i, t) => D.SAINTS[id] && t.indexOf(id) === i);
      const rond = id => { const x = D.SAINTS[id], im = x.medaillon || x.image, nom = nomCourt(x.nom), court = nom.replace(/^Sainte?\s+/, ''); return `<button class="st-saint" data-go="saint-${id}" aria-label="${esc(nom)}"><span class="st-rond">${im ? `<img src="${im}" alt="">` : `<b>${court[0]}</b>`}</span><span class="st-nom">${esc(court)}</span></button>`; };
      return ids.length ? `<section class="sec sec-ronds">
    <div class="sec-tete"><div><h2 class="h2">Fêtés ce jour</h2></div><button class="lien-souligne" data-go="saints"><span>Tous les saints</span>${I.fleche}</button></div>
    <div class="st-rang">${ids.map(rond).join('')}</div>
  </section>` : ''; },
    priere: () => `
  <section class="sec sec-priere">
    <div class="grandes-cartes">
      ${soir() ? `<button class="grande-carte gc-priere" data-go="priere-soir"><img src="v/prieres-soir.webp" alt=""><span class="gcp"><span class="eb">À cette heure</span><b>Prières du soir</b><i>Avant le repos</i><span class="gcp-b">Commencer ${I.fleche}</span></span></button>`
        : `<button class="grande-carte gc-priere gc-matin gc-ville" data-go="priere-matin"><img src="v/prieres-matin.webp" alt=""><span class="gcp"><span class="eb">À cette heure</span><b>Prières du matin</b><i>Au lever</i><span class="gcp-b">Commencer ${I.fleche}</span></span></button>`}
    </div>
  </section>`,
    radio: () => `
  <section class="sec sec-rc">${carteRadio()}</section>`,
    lectures: () => `
  <section class="sec">
    <div class="sec-tete"><div><h2 class="h2">Lectures du jour</h2></div></div>
    <div class="grandes-cartes gc-duo">
      <button class="grande-carte gc-ecr" data-go="lecture-apotre"><img src="v/ecritures-manuscrit.webp" alt=""><span class="in"><span class="t">Saintes Écritures<br>du jour</span><span class="st">L’Apôtre et l’Évangile</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button>
      <button class="grande-carte gc-hymno" data-go="hymnographie"><img src="v/hymno-bloc.webp" alt=""><span class="in"><span class="t">Hymnographie<br>du jour</span><span class="st">Tropaires et kondakia</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button>
    </div>
  </section>`,
    videos: () => `
  <section class="sec">
    <div class="sec-tete"><div><h2 class="h2">Nos vidéos</h2></div><button class="lien-souligne" data-go="videos"><span>Voir tout</span>${I.fleche}</button></div>
    <div class="carrousel videos-accueil">${V.hero.filter(v => v.id !== '3PUnryNS0HM').map(v => carteVideo(v, true)).join('')}</div>
  </section>`,
    carte: () => `
  <section class="sec">
    <div class="grandes-cartes"><button class="grande-carte gc-carte-acc" data-go="carte"><img src="v/gaules-carte.webp" alt=""><span class="in"><span class="sur">Près de vous</span><span class="t">Églises et reliques</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button></div>
  </section>`,
    gaules: () => `
  <section class="sec">
    <div class="sec-tete"><div><h2 class="h2">Découvrez nos saints</h2></div></div>
    <div class="grandes-cartes"><button class="grande-carte gc-gaules-acc" data-go="gaules"><img src="v/gaules-carte.webp" alt=""><span class="in"><span class="sur">Collection</span><span class="t">Vies des saints<br>des Gaules</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button></div>
  </section>`,
    saints: () => `
  <section class="sec">
    <div class="grandes-cartes"><button class="grande-carte gc-saints-acc" data-go="saints"><img src="v/georges-icone.webp" alt=""><span class="in"><span class="sur">Synaxaire</span><span class="t">Vies des saints</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button></div>
  </section>`,
  })}
  <div class="signaler acc-bas"><button data-act="perso-accueil">${sv('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>', 16)}Personnaliser l’accueil</button><button data-act="signaler">${I.drapeau}Signaler un bug ou une erreur</button></div>`;
}, apres() { animerFete(); validerMeditation(); } };
function carteVideo(v, montrerCat) {
  return `<a class="carte-video" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><span class="vign"><img src="v/thumbs/${v.id}.webp" alt="" loading="lazy">${v.d ? `<span class="duree">${esc(v.d)}</span>` : ''}</span><h4>${esc(v.t)}</h4><span class="meta">${montrerCat ? esc(v.who || v.a || '') : esc((v.a || v.who || '') + (v.v ? ' · ' + v.v : ''))}</span></a>`;
}

/* Vie d'un saint */
/* Page d'une église (depuis la carte ou la liste) : photo, juridiction, nom, ville, calendrier et langues, « Mon église »,
   quatre actions (itinéraire, appeler, écrire, site), adresse, clergé et coordonnées */
PAGES.eglise = { onglet: 'carte', haut: 'retour', sansLogo: true, image: true, rendre(i) {
  const p = D.PAROISSES[+i] || D.PAROISSES[0], n = D.PAROISSES.indexOf(p), moi = etat.paroisse === p.nom;
  const adr = p.adresse.split(' · ')[0], tel = p.tel || (p.clerge || []).find(c => c.tel)?.tel;
  const lienTel = t => 'tel:' + t.replace(/[^\d+]/g, ''), plan = 'https://maps.apple.com/?q=' + encodeURIComponent(adr);
  const offs = offsSemaine(p), adresse = adr.replace(/\s+(\d{5})\s+(.+)$/, (_, c, v) => `<br>${c} ${v[0] + v.slice(1).toLowerCase()}`);
  const cl = p.clerge || [], suivant = sv('<path d="M9 6l6 6-6 6"/>', 18);
  const langues = p.langues.replace('Francais', 'Français').toLowerCase().split(' / ').join(', ').replace(/, ([^,]+)$/, ' et $1');
  const tuile = (ic, lib, href, cl = '') => href ? `<a class="pgl-q${cl}" href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${ic}${lib}</a>` : ''; /* pas de bouton pour ce qu'on n'a pas */
  return `<div class="pgl">
    <div class="pgl-photo"><img class="pgl-flou" src="${p.image}" alt=""><img class="pgl-nette" src="${p.image}" alt="" onload="this.parentNode.classList.toggle('basse', this.naturalHeight < 500)"></div>
    <div class="pgl-c">
      <div class="pgl-sur"><h1>${esc(p.nom)}</h1><p>${esc(p.juridiction)}</p><p class="pgl-cl"><span>${sv('<rect x="4" y="5.5" width="16" height="15" rx="3"/><path d="M4 10.5h16M8.5 3v4M15.5 3v4"/>', 17)}${p.calendrier === 'Ancien' ? 'Ancien' : 'Nouveau'} calendrier</span><span>${I.langue}${esc(langues[0].toUpperCase() + langues.slice(1))}</span></p></div>
      <div class="pgl-qs">${tuile(I.nav, 'Y aller', plan, ' fort')}${tuile(I.tel, 'Appeler', tel && lienTel(tel))}${tuile(I.mail, 'Écrire', p.mail && 'mailto:' + p.mail)}${tuile(I.globe, 'Site', p.site && 'https://' + p.site)}</div>
      <button class="pgl-q pgl-mien${moi ? ' on' : ''}" data-act="choisir-paroisse" data-nom="${esc(p.nom)}" aria-pressed="${moi}">${sv(moi ? '<path d="M5 12.5l4.5 4.5L19 7.5"/>' : '<path d="M12 5v14M5 12h14"/>', 22)}Mon église</button>
      ${offs.length ? `<div class="pgl-b">${offs.map(g => `<p class="pgl-l"><span>${esc(g.nom)}<small>${g.jours}</small></span><b>${g.h}</b></p>`).join('')}</div><p class="pgl-ind">Horaires donnés à titre indicatif.</p>` : ''}
      <a class="pgl-b pgl-lieu" href="${plan}" target="_blank" rel="noopener">${miniPlan(p.pos, p.couleur)}<span class="pgl-l"><span>${adresse}</span><small>${fmtKm(km(MA_POS, p.pos))}</small></span></a>
      ${cl.length ? `<div class="pgl-b">${cl.slice(0, 3).map(ligneClerge).join('')}${cl.length > 3 ? `<button class="pgl-l" data-act="eglise-clerge-${n}"><span>Tout le clergé</span>${suivant}</button>` : ''}</div>` : ''}
      <p class="pgl-pied">${p.credit ? `Photo : ${esc(p.credit)}<br>` : ''}<button data-act="signaler">Signaler une erreur</button></p>
    </div>
  </div>`;
} };
/* clergé : la fonction en petit, le nom en gros, et de quoi le joindre */
const perso = c => { const m = c.nom.match(/^(Chantre - Protodiacre|Métropolite|Archiprêtre|Protodiacre|Prêtre|Diacre|Responsable laïc)\s+(.*)$/); return { nom: m ? m[2] : c.nom, role: m ? m[1].replace(' - Proto', ' et proto') : '' }; };
const ligneClerge = c => { const x = perso(c); return `<div class="pgl-p"><span><b>${esc(x.nom)}</b>${x.role ? `<small>${esc(x.role)}</small>` : ''}</span>${c.tel ? `<a href="tel:${c.tel.replace(/[^\d+]/g, '')}" aria-label="Appeler ${esc(x.nom)}">${I.tel}</a>` : ''}${c.mail ? `<a href="mailto:${c.mail}" aria-label="Écrire à ${esc(x.nom)}">${I.mail}</a>` : ''}</div>`; };
const feuilleClerge = p => feuille(teteFeuille(nomParoisse(p.nom), 'Clergé', '') + `<div class="pgl-clg pgl-tous">${p.clerge.map(ligneClerge).join('')}</div>`);
/* haut d'une église : la photo reste en place, la page glisse dessus ; elle s'éloigne et s'assombrit doucement, le nom s'efface */
defile.addEventListener('scroll', () => { const h = route.nom === 'eglise' && $('.pgl-photo'); if (h) h.style.setProperty('--s', Math.max(0, Math.min(1, defile.scrollTop / (h.offsetHeight - 90))).toFixed(3)); }, { passive: true });
/* offices : une seule heure chacun, à titre indicatif (celle du dimanche, sinon du samedi, sinon du premier jour trouvé) */
const OF_MONTRES = [/matines/i, /liturgie/i, /v[êe]pres/i, /vigiles/i];
function offsSemaine(p) {
  const O = p.offices || {}, G = [];
  [0, 6, 1, 2, 3, 4, 5].forEach(w => (O[w] || []).forEach(o => { const rang = OF_MONTRES.findIndex(r => r.test(o[1]));
    if (rang >= 0 && !G.some(g => g.rang === rang)) G.push({ nom: o[1], rang, brut: o[0], h: o[0].trim().replace(':', 'h').replace(/h00$/, 'h') }); }));
  /* tous les jours où cet office est célébré à cette heure-là : « Mercredi et vendredi » */
  G.forEach(g => { const l = [1, 2, 3, 4, 5, 6, 0].filter(w => (O[w] || []).some(o => OF_MONTRES[g.rang].test(o[1]) && o[0] === g.brut)).map(w => JSEM[w]), t = l.join(', ').replace(/, ([^,]+)$/, ' et $1'); g.jours = t[0].toUpperCase() + t.slice(1); });
  return G.sort((x, y) => x.rang - y.rang);
}
/* petit plan fixe autour d'un lieu, avec les mêmes images que la carte de l'app */
function miniPlan([la, lo], coul) {
  const z = 16, t = 200, n = 2 ** z, r = la * Math.PI / 180, x = (lo + 180) / 360 * n, y = (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n, X = Math.floor(x), Y = Math.floor(y);
  let h = ''; for (let i = -1; i <= 1; i++) for (let k = -1; k <= 1; k++) h += `<img src="https://tile.openstreetmap.org/${z}/${X + i}/${Y + k}.png" alt="" style="left:calc(50% + ${Math.round((X + i - x) * t)}px);top:calc(50% + ${Math.round((Y + k - y) * t)}px)">`;
  return `<span class="pgl-carte"><span>${h}</span><i class="lm-pt" style="--c:${coul}"></i><small>© OpenStreetMap</small></span>`;
}
const ofH = t => t.replace(':', ' h ').trim().replace(/ h$/, ' h');
/* Vie d'un saint (26 décembre 2026) : l'icône en grand se fond dans une nuit prise dans ses propres couleurs, le nom posé dessus ;
   puis une feuille claire (ou sombre) qui monte sur l'image et porte le texte.
   NUIT_SAINT : couleur de la nuit, et cadrage si besoin ; sans : gris nuit. flou : image trop petite ou sans visage, montrée seulement en fond flou ; bas : image en largeur, montrée moins haute */
const NUIT_SAINT = { alexisUgine: ['#1d2226'], seraphim: ['#1a1d10'], david: ['#1f1730'], pacome: ['#12183a', '50% 0'], alypios: ['#1d1012'], nicon: ['#1c1810', '50% 0'], georges: ['#27130b'], innocent: ['#1e0f0d', '62% 0'], stylianos: ['#0f1a26'], jacquesPersan: ['#14161d', '48% 0', 'bas'], vsevolod: ['#2a1c08', '', 'flou'], diodore: ['#2a1812', '', 'flou'],
  barbe: ['#2a1210', '50% 0'], sabbas: ['#17252b', '50% 0'], nicolas: ['#1c2416', '50% 0'], ambroise: ['#2a2010', '50% 0'], danielStylite: ['#2a1610', '50% 0'], spyridon: ['#132430', '50% 0'], lucie: ['#231d14', '50% 0'], danielProphete: ['#221a10', '50% 20%'], sebastien: ['#2a1c08', '50% 0'], ignace: ['#24140c', '50% 0'], naum: ['#1f1a0c', '50% 0'], etienne: ['#0f1f33', '50% 0'] };
/* Annoter la vie d'un saint : on touche une ou plusieurs phrases, puis une couleur ou « Note ». Gardé seulement sur ce téléphone.
   viesAnn : { saint : { 'fr:empreinte de la phrase' : { c : couleur, n : commentaire } } }. L'empreinte suit la phrase elle-même :
   si un autre passage de la vie est corrigé, l'annotation reste à sa place. Les annotations sont propres à la langue du texte. */
etat.viesAnn = lire('viesAnn', {}); etat.vieSel = [];
const phrasesDe = p => (String(p).match(/.+?(?:[.!?…]+(?:[\s\u00a0\u202f]?[»”’)])*(?=\s+[«“A-ZÀ-ÖØ-ÝŒ])|$)/g) || [String(p)]).map(x => x.trim()).filter(Boolean);
const cleVie = x => { let h = 7; for (const c of x) h = (h * 31 + c.charCodeAt(0)) >>> 0; return etat.langue + ':' + h.toString(36); };
const annVie = (id, k) => (etat.viesAnn[id] || {})[k] || {};
const noteVie = () => `<span class="v-note" role="img" aria-label="Votre note">${I.notePlein}</span>`;
const phraseVie = (id, x, i, j) => { const k = cleVie(x), a = annVie(id, k); return `<span class="phrase${a.c ? ' surl-' + a.c : ''}" data-act="vieph-${i}-${j}" data-k="${k}">${esc(x)}${a.n ? noteVie() : ''}</span>`; };
const vieSels = () => $$('#defile .vq-texte .phrase').filter(x => etat.vieSel.includes(x.dataset.act));
const texteVie = l => l.map(x => { const c = x.cloneNode(true); c.querySelector('.v-note')?.remove(); return (x.dataset.act === 'vieph-0-0' ? D.SAINTS[route.p].lettrine : '') + c.textContent; }).join(' ');
function ecrireVie(k, champ, v) {
  const A = etat.viesAnn[route.p] = etat.viesAnn[route.p] || {}, x = A[k] = A[k] || {}; if (v) x[champ] = v; else delete x[champ];
  if (!Object.keys(x).length) delete A[k]; if (!Object.keys(A).length) delete etat.viesAnn[route.p]; ecrire('viesAnn', etat.viesAnn);
}
/* couleurs, commentaires et barre d'outils remis à jour sur place, sans redessiner la page */
let vieY = 0;
function majVie() {
  const id = route.p, l = vieSels(), anciens = $('#surcouche .bib-sel:not(.sort)');
  $$('#defile .vq-texte .phrase').forEach(x => { const a = annVie(id, x.dataset.k), n = x.querySelector('.v-note'); x.className = `phrase${a.c ? ' surl-' + a.c : ''}${l.includes(x) ? ' choisi' : ''}`; if (a.n && !n) x.insertAdjacentHTML('beforeend', noteVie()); if (!a.n && n) n.remove(); });
  if (!l.length) { if (anciens) { anciens.classList.add('sort'); setTimeout(() => anciens.remove(), 400); } return; }
  const com = l.map(x => annVie(id, x.dataset.k).n).filter(Boolean), C = { jaune: '#f5d660', vert: '#9fd6a8', rose: '#f0b3c6', bleu: '#a9c6f0' };
  const h = `${com.length ? `<button class="bib-sel-latin vie-com" data-act="viecom"><b>Votre note</b>${com.map(x => `<span data-tel-quel>${esc(x)}</span>`).join('')}</button>` : ''}<div class="bib-sel-outils">
    ${Object.keys(C).map(c => `<button class="rond-couleur" data-act="viesurl-${c}" aria-label="Surligner en ${c}" aria-pressed="${l.every(x => annVie(id, x.dataset.k).c === c)}" style="background:${C[c]}"></button>`).join('')}
    <span class="bib-sel-sep"></span><button class="bs-b${com.length ? ' on' : ''}" data-act="viecom">${com.length ? IS.notePlein : IS.note}<span>Note</span></button><button class="bs-b" data-act="viecopier">${IS.copier}<span>Copier</span></button></div>`;
  if (anciens) { anciens.classList.remove('anim'); anciens.innerHTML = h; }
  else { $$('#surcouche .bib-sel').forEach(x => x.remove()); $('#surcouche').insertAdjacentHTML('beforeend', `<div class="bib-sel anim">${h}</div>`); }
}
const finVie = () => { etat.vieSel = []; majVie(); };
defile.addEventListener('scroll', () => { if (route.nom === 'saint' && etat.vieSel.length && !$('#fe') && Math.abs(defile.scrollTop - vieY) > 50) finVie(); }, { passive: true });
/* le commentaire se range sur la dernière phrase choisie, ou sur celle qui en a déjà un */
function feuilleComVie() {
  const id = route.p, l = vieSels(); if (!l.length) return;
  const k = (l.find(x => annVie(id, x.dataset.k).n) || l[l.length - 1]).dataset.k;
  pageBible(teteFeuille(esc(nomCourt(D.SAINTS[id].nom)), 'Ma', 'note') + `<blockquote class="vie-cit" data-tel-quel>${esc(texteVie(l))}</blockquote><textarea id="txt-note" class="vie-txt" rows="6" aria-label="Note" placeholder="Écrire une note…">${esc(annVie(id, k).n || '')}</textarea><div class="vie-ok"><button class="btn-or" id="ok-note">Enregistrer</button></div>`, f => {
    $('#ok-note', f).onclick = () => { const v = $('#txt-note', f).value.trim(), avait = annVie(id, k).n; ecrireVie(k, 'n', v); fermerFeuille(); if (v || avait) dire(v ? 'Note enregistrée' : 'Note supprimée'); finVie(); };
    setTimeout(() => $('#txt-note', f).focus(), 300);
  });
}
PAGES.saint = { onglet: 'aujourdhui', haut: 'retour', image: true, rendre(id) {
  if (!D.SAINTS[id]) id = 'alypios';
  etat.vieSel = [];
  const s = D.SAINTS[id], fav = etat.favoris.includes(id), [nuit, cadre, forme] = NUIT_SAINT[id] || ['#1b1b1e'], flou = forme === 'flou';
  /* titre en deux temps : le titre d'honneur en petit, le nom en grand */
  const nomS = enLangue(s.nom), m = nomS.match(/^(Our Venerable Father|Saint et Grand-Martyr|Saint et juste|Saints?|Sainte|Vénérable Père|Vénérable Mère|Vénérables Pères|Le Bienheureux|La Bienheureuse|Bienheureux|Bienheureuse)\s+(.*)$/);
  const honneur = m ? m[1] : '', nom = m ? m[2] : nomS;
  const mots = (s.vie || []).join(' ').split(/\s+/).length, minutes = Math.max(1, Math.round(mots / 200));
  /* résumé en tête ; pas quand il n'est que le début du texte, coupé par « … » */
  const chapeau = s.extrait && !(s.vie && s.extrait.endsWith('…')) ? s.extrait : '';
  const vie = s.vie ? `
    ${Object.keys(etat.viesAnn).length ? '' : '<p class="pad vq-aide">Touchez une phrase pour la surligner ou y ajouter une note.</p>'}
    <div class="lecture pad vq-texte" data-tel-quel style="font-size:${etat.police + 2}px">${lettrine(s.lettrine, true)}${s.vie.map((p, i) => `<p>${phrasesDe(p).map((x, j) => phraseVie(id, x, i, j)).join(' ')}</p>`).join('')}</div>
    ${s.source ? `<div class="vi-fin vq-fin"><span class="lc-croix">✣</span><p class="vq-src">Extrait du <b>Synaxaire</b> du hiéromoine Macaire de Simonos Pétra</p>${s.sansTome ? '' : '<p class="vq-src">Tome 2 · Novembre – Décembre</p>'}</div>` : ''}`
    : `<p class="pad vq-vide">La vie de ce saint sera bientôt disponible dans l’app.</p>`;
  const voir = (s.voirAussi || []).map(k => [k, D.SAINTS[k]]).filter(x => x[1]);
  return `<div class="vi-progres" data-fixe aria-hidden="true"><i></i></div>
  <div class="vq${flou || !s.image ? ' vq-court' : ''}${forme ? ' vq-' + forme : ''}" data-saint="${id}" style="--nuit:${nuit}">
    ${s.image ? `<div class="vq-im"><img src="${s.image}" alt=""${cadre ? ` style="object-position:${cadre}"` : ''}></div>` : ''}
  </div>
  <div class="vq-tt"><div class="vq-tx pad">
      ${honneur ? `<p class="vq-honneur">${esc(honneur)}</p>` : ''}
      <h1 class="vq-nom${nom.length > 30 ? ' long' : nom.length > 15 ? ' moyen' : ''}">${esc(nom).replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»')}</h1>
      <p class="vq-meta"><span>${esc(s.type)}${s.type ? ' · ' : ''}${/^Sainte\b/.test(s.nom) ? 'Fêtée' : 'Fêté'} le ${esc(s.fete)}</span>${s.vie ? ` · <span>${minutes} min de lecture</span>` : ''}</p>
      <div class="vq-act">
        <button data-act="fav-${id}" aria-pressed="${fav}">${fav ? sv('<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" fill="currentColor"/>', 18) : I.coeur}${fav ? 'Dans vos favoris' : 'Favori'}</button>
        <button data-act="partager">${I.partage}Partager</button>
      </div>
  </div></div>
  <div class="vq-feuille">
  ${chapeau ? `<p class="pad vq-chapeau">${esc(chapeau)}</p>` : ''}
  ${vie}
  ${voir.length ? `<h2 class="pad vq-h">À lire aussi</h2><div class="vq-g">${voir.map(([k, v]) => { const im = (NUIT_SAINT[k] || [])[2] === 'flou' ? '' : v.image || v.medaillon; return `<button class="vq-c" data-go="saint-${k}" style="--nuit:${(NUIT_SAINT[k] || ['#1b1b1e'])[0]}">${im ? `<img src="${im}" alt="" loading="lazy">` : ''}<span><b>${esc(nomCourt(v.nom))}</b><small>${esc(v.fete)}</small></span></button>`; }).join('')}</div>` : ''}
  <div class="signaler" style="margin-top:34px"><button data-act="signaler">${I.drapeau}Signaler un bug ou une erreur</button></div>
  </div>
  <button id="enhaut" data-fixe hidden data-act="haut" style="position:absolute;top:64px;left:50%;transform:translateX(-50%);z-index:25;height:38px;padding:0 16px;border-radius:999px;background:var(--carte);box-shadow:var(--ombre);font-weight:600;color:var(--titre);display:inline-flex;align-items:center;gap:6px">${sv('<path d="M6 15l6-6 6 6"/>', 16)}En haut</button>`;
} };
/* même effet que la page d'une église : l'icône reste en place, la feuille glisse dessus ; l'icône s'assombrit doucement */
defile.addEventListener('scroll', () => { const h = (route.nom === 'saint' || route.nom === 'priere') && $('.vq', defile); if (!h) return; h.style.setProperty('--s', Math.max(0, Math.min(1, defile.scrollTop / (h.offsetHeight - 90))).toFixed(3));
  /* le titre remonte avec la feuille ; il commence à s'effacer à 215 points du haut (hauteur choisie par la personne), et a disparu 90 points plus haut */
  const x = $('.vq-tx', defile), y0 = h.offsetHeight - 56 - x.offsetHeight, y = y0 - defile.scrollTop, o = Math.max(0, Math.min(1, (y - Math.min(215, y0 - 10)) / 90 + 1)); x.style.opacity = o === 1 ? '' : o.toFixed(3); x.style.pointerEvents = o < .3 ? 'none' : '';
  /* vie d'un saint : « Favori » et « Partager » s'effacent dès le début du défilement */
  const b = $('.vq-act', x), ob = Math.max(0, Math.min(1, 1 - defile.scrollTop / 50)); if (b) { b.style.opacity = ob === 1 ? '' : ob.toFixed(3); b.style.pointerEvents = ob < .5 ? 'none' : ''; } }, { passive: true });
/* fine barre de progression de lecture sous la barre du haut */
defile.addEventListener('scroll', () => { const b = $('.vi-progres i'); if (!b) return; const max = defile.scrollHeight - defile.clientHeight; b.style.transform = `scaleX(${max > 0 ? Math.min(1, defile.scrollTop / max) : 0})`; }, { passive: true });

/* saints dont la vie est écrite et qui ne sont pas fêtés ce jour, dans l'ordre du calendrier à partir du jour affiché */
const autresVies = duJour => {
  const rang = f => { const [j, m] = f.split(' '); return MOIS_FETE.indexOf(m) * 31 + parseInt(j, 10); }, d = new Date(etat.jour + 'T12:00'), ici = d.getMonth() * 31 + d.getDate();
  const dans = id => (rang(D.SAINTS[id].fete) - ici + 372) % 372;
  return Object.keys(D.SAINTS).filter(id => D.SAINTS[id].vie && !duJour.includes(id)).sort((a, b) => dans(a) - dans(b));
};
/* Vie des saints du jour */
PAGES.saints = { onglet: 'aujourdhui', haut: 'retour', rendre() {
  const j = jourDonnees(), s = D.SAINTS[j.une];
  const nSyn = j.synaxaire.flat().length, nGau = j.gaulois.length;
  const syn = etat.ongletSaints === 'synaxaire';
  const lignesSyn = j.synaxaire.map(g => `<div class="liste blanche vs-liste">${g.map(id => { const x = D.SAINTS[id]; return `<button class="ligne" data-go="saint-${id}">${medaillon(x)}<span class="t">${esc(x.nom)}${x.type ? `<small>${esc(x.type)}${x.vie ? ' · <b>Vie complète</b>' : ''}</small>` : ''}</span><span class="ch">${I.droite}</span></button>`; }).join('')}</div>`).join('');
  const groupes = [1, 2].map(g => j.gaulois.filter(x => x.groupe === g)).filter(g => g.length);
  const lignesGau = groupes.map(g => `<div class="liste blanche vs-liste">${g.map(x => `<button class="ligne" data-act="bientot">${medaillon(x)}<span class="t">${esc(x.nom)}<small>${esc(x.sous)}</small></span><span class="ch">${I.droite}</span></button>`).join('')}</div>`).join('') || `<p class="pad" style="color:var(--doux)">Aucun saint des Gaules ce jour dans la démo.</p>`;
  const dl = dateLongue(etat.jour), dC = dl[0].toUpperCase() + dl.slice(1);
  const livre = sv('<path d="M6.2 3.5h11.3c.6 0 1 .4 1 1v15H7.3a2.3 2.3 0 0 1-2.3-2.3V4.7c0-.7.5-1.2 1.2-1.2z"/><path d="M5 17.2c0-1.2 1-2.2 2.3-2.2h11.2"/><path d="M11.8 6.6v6M9.4 8.7h4.8"/>', 16);
  return `<div class="vs-heros"><img src="${s.image}" alt="">
    <div class="vs-heros-in">
      <span class="vs-heros-date">${dC}</span>
      <div class="vs-heros-ligne"><h1>${titreSaint(nomCourt(s.nom))}</h1><button class="vs-heros-cta" data-go="saint-${j.une}">${livre}Lire la vie</button></div>
      <p class="vs-heros-ext">${esc(s.extrait)}</p>
    </div>
  </div>
  <div class="vs-tete2 pad">
    <h2 class="titre2 vs-titre"><span class="l1">Vies</span><span class="l2">des saints</span></h2>
    <p class="vs-compte">${nSyn + nGau} saints fêtés ce jour</p>
  </div>
  <div class="seg vs-seg"><button data-act="ong-synaxaire" aria-pressed="${syn}">Synaxaire <em>(${nSyn})</em></button><button data-act="ong-gaulois" aria-pressed="${!syn}">Saints Gaulois <em>(${nGau})</em></button></div>
  ${syn ? '' : `<button class="gl-carte" data-go="gaules"><img src="v/gaules-carte.webp" alt=""><span class="in"><span class="sur">Collection</span><span class="t">Vies des saints<br>des Gaules</span></span></button>`}
  <p class="groupe-titre vs-source">${syn ? 'Synaxaire du père Macaire de Simonos-Pétra' : 'Les Petits Bollandistes'}</p>
  ${syn ? lignesSyn : lignesGau}
  ${syn ? `<p class="groupe-titre vs-source">Autres vies à lire</p><div class="liste blanche vs-liste">${autresVies(j.synaxaire.flat()).map(id => { const x = D.SAINTS[id]; return `<button class="ligne" data-go="saint-${id}">${medaillon(x)}<span class="t">${esc(x.nom)}<small>${esc(x.fete)}</small></span><span class="ch">${I.droite}</span></button>`; }).join('')}</div>` : ''}`;
} };

/* Vies des saints des Gaules (collection des Petits Bollandistes) */
const GAULES_NOV = [
  { j: 1, nom: 'Saint Bénigne de Smyrne', img: (window.GAULES_IMG || {}).benigne, sous: 'Disciple de saint Polycarpe de Smyrne, apôtre de la Bourgogne', lu: true },
  { j: 1, nom: 'Saint Marcel', img: (window.GAULES_IMG || {}).marcel, sous: 'Évêque et confesseur', lu: true },
  { j: 1, nom: 'Saint Vigor de Bayeux', img: (window.GAULES_IMG || {}).vigor, sous: 'Évêque' },
  { j: 1, nom: 'Saint Laurentin', sous: 'Ami de saint Grégoire de Langres', lu: true },
  { j: 1, nom: 'Saint Lézin d’Angers', img: (window.GAULES_IMG || {}).lezin, sous: 'Évêque' },
  { j: 3, nom: 'Saint Gwenaël', img: (window.GAULES_IMG || {}).gwenael, sous: 'Second higoumène de Landévennec' },
  { j: 3, nom: 'Saint Pirmin', img: (window.GAULES_IMG || {}).pirmin, sous: 'Chorévêque titulaire de Meltis' },
  { j: 4, nom: 'Saint Amans de Rodez', img: (window.GAULES_IMG || {}).amans, sous: 'Évêque' }
];
const MOIS_C = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];
const MOIS_L = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const VIE_IRENEE = {"id": "irenee", "nom": "Saint Irénée de Lyon", "titre": "Évêque de Lyon, théologien", "dates": "Vers 130/140 – vers 200", "ville": "Lyon", "fete": "Fêté le 23 août", "image": "v/irenee-grec.webp", "chapeau": "Venu d’Asie Mineure, disciple d’un disciple de l’apôtre Jean, Irénée fut évêque de Lyon et le premier grand théologien de l’Église en Gaule.", "article": [{"h": "De Smyrne à Lyon", "p": ["Irénée naît en Asie Mineure, vers 130-140. Dans une lettre conservée par Eusèbe de Césarée, il se souvient d’avoir écouté, adolescent, l’évêque Polycarpe de Smyrne raconter ce qu’il avait entendu de l’apôtre Jean et des autres témoins du Seigneur. Ce lien direct avec la génération apostolique fonde l’autorité de son témoignage.", "On ne sait pas quand il vint en Gaule. Lyon, carrefour commercial, abritait alors une communauté chrétienne de langue grecque, liée aux Églises d’Asie. Irénée y est prêtre quand éclate la persécution de 177."]}, {"h": "Les martyrs de Lyon", "p": ["En 177, des chrétiens de Lyon et de Vienne sont arrêtés, torturés et exécutés : l’évêque Pothin, presque nonagénaire, meurt en prison ; la jeune esclave Blandine est livrée aux bêtes dans l’amphithéâtre. La lettre que les survivants adressent aux Églises d’Asie et de Phrygie, conservée par Eusèbe, est l’un des plus anciens et des plus bouleversants documents du christianisme en Gaule.", "Irénée, envoyé à Rome pendant la persécution, échappe au martyre. À son retour, il succède à Pothin comme évêque de Lyon."]}, {"h": "Contre les hérésies", "p": ["Irénée affronte les doctrines gnostiques, qui opposaient au Dieu créateur un Dieu supérieur et méprisaient la chair. Dans son grand ouvrage, la « Dénonciation et réfutation de la gnose au nom menteur », dit Contre les hérésies, il expose ces systèmes, puis leur oppose la foi transmise par les apôtres, gardée dans les Églises par la succession des évêques et résumée dans la « règle de vérité ».", "Pour Irénée, un seul et même Dieu crée et sauve. Le Fils de Dieu « récapitule » en lui toute l’histoire humaine : nouvel Adam, il reprend le chemin de l’humanité pour le conduire à son accomplissement. Le salut n’est pas une fuite hors du corps, mais la vie de l’homme tout entier, chair comprise, dans la communion de Dieu."], "citation": ["Factus est quod sumus nos, uti nos perficeret esse quod est ipse.", "Il est devenu ce que nous sommes, pour faire de nous ce qu’il est lui-même.", "Contre les hérésies, V, préface"]}, {"h": "Un artisan de paix", "p": ["Vers 190, l’évêque de Rome Victor veut exclure de la communion les Églises d’Asie, qui célèbrent Pâques à une date différente. Irénée lui écrit pour l’en dissuader : les anciens, rappelle-t-il, avaient gardé la paix malgré ces différences. Eusèbe note qu’il portait bien son nom, qui signifie « pacifique »."]}, {"h": "Mémoire", "p": ["On ignore la date et les circonstances de sa mort ; la tradition qui fait de lui un martyr est tardive. Son tombeau était vénéré dans la crypte de l’église Saint-Irénée de Lyon, saccagée en 1562. Ses œuvres, écrites en grec, ne nous sont parvenues qu’en traduction : latine pour le Contre les hérésies, arménienne pour la Démonstration de la prédication apostolique.", "L’Église orthodoxe le commémore le 23 août comme hiéromartyr ; l’Occident le fête le 28 juin. Sa théologie de la récapitulation et de la divinisation de l’homme est très présente chez les théologiens orthodoxes."]}], "reperes": [["Naissance", "Asie Mineure, vers 130-140"], ["Évêque", "Lyon, après 177"], ["Mort", "Vers 200"], ["Fête", "23 août"]], "oeuvres": [["Contre les hérésies (Adversus haereses)", "Cinq livres ; original grec perdu, traduction latine ancienne complète."], ["Démonstration de la prédication apostolique", "Exposé de la foi ; conservé en arménien."]], "sources": ["Eusèbe de Césarée, Histoire ecclésiastique, V (lettre des Églises de Lyon et de Vienne ; Irénée).", "A. Rousseau, L. Doutreleau et al. (éd., trad.), Irénée de Lyon, Contre les hérésies, Paris, Cerf, Sources chrétiennes 100, 152-153, 210-211, 263-264, 293-294.", "A. Rousseau (éd., trad.), Démonstration de la prédication apostolique, Sources chrétiennes 406, 1995."], "credit": ""};
if (anglais() && EN.poser) EN.poser(VIE_IRENEE);
PAGES.gaules = { onglet: 'aujourdhui', haut: 'retour', image: true, rendre() {
  /* Vies des saints des Gaules : mêmes codes que les pages de livres (en-tête flouté, vignette, cartes blanches, listes ; pas de doré) */
  const m = etat.moisGaules ?? 10, nov = m === 10;
  const mot = MOIS_L[m];
  const jours = [...new Set(GAULES_NOV.map(x => x.j))];
  const ligne = x => `<button class="gl3-s" data-act="bientot"><span class="gl2-ico">${x.img ? `<img src="${x.img}" alt="" loading="lazy">` : SILHOUETTE}</span><span class="gl3-tx"><b>${esc(x.nom)}</b><small>${esc(x.sous)}</small></span>${x.lu ? `<span class="gl3-lu" role="img" aria-label="Vie lue">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16)}</span>` : ''}</button>`;
  return `<section class="gl2-heros">
    <div class="heros vi-heros"><img src="v/irenee-grec.webp" alt="Icône de saint Irénée de Lyon"></div>
    <div class="gl2-heros-tx pad">
      <p class="vi-eb">Saint du jour</p>
      <h1 class="gl2-heros-nom">Saint Irénée de Lyon</h1>
      <p class="gl2-heros-meta">Évêque de Lyon, théologien</p>
      <button class="gl2-heros-btn" data-go="gvie-irenee"><span>Lire sa vie</span>${sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 18)}</button>
    </div>
  </section>
  <div class="ch-corps gl2">
    <div class="gl3-mois">
      <button data-act="gmois-${(m + 11) % 12}" aria-label="Mois précédent">${sv('<path d="M15 6l-6 6 6 6"/>', 20)}</button>
      <h2>${mot[0].toUpperCase() + mot.slice(1)}</h2>
      <button data-act="gmois-${(m + 1) % 12}" aria-label="Mois suivant">${sv('<path d="M9 6l6 6-6 6"/>', 20)}</button>
    </div>
    ${nov ? jours.map(j => `<h3 class="gl3-jour">${j === 1 ? '1er' : j} ${mot}</h3><div class="gl3-carte">${GAULES_NOV.filter(x => x.j === j).map(ligne).join('')}</div>`).join('') : `<div class="gl3-carte gl2-vide"><p>Dans cette démo, seul le mois de novembre est rempli.</p></div>`}
    <p class="gl3-source">Vies des saints d’Occident, des premiers siècles jusqu’au schisme. D’après Mgr Paul Guérin, Les Petits Bollandistes.</p>
  </div>`;
} };

/* Vie d'un saint des Gaules (exemple : saint Irénée de Lyon, d'après la rubrique Occident du site) */
PAGES.gvie = { onglet: 'aujourdhui', haut: 'retour', image: true, rendre() {
  const s = VIE_IRENEE, mots = s.article.flatMap(a => a.p).join(' ').split(/\s+/).length, minutes = Math.max(1, Math.round(mots / 200));
  const cit = c => `<figure class="gv-cit"><blockquote lang="la">${esc(c[0])}</blockquote><p>${cite(esc(c[1]))}</p><figcaption>${esc(c[2])}</figcaption></figure>`;
  return `<div class="vi-progres" data-fixe aria-hidden="true"><i></i></div>
  <div class="heros vi-heros gv-heros"><img src="${s.image}" alt="Icône de saint Irénée de Lyon"></div>
  <div class="vi-tete pad">
    <p class="vi-eb">Saints des Gaules · ${esc(s.fete)}</p>
    <p class="vi-honneur">Saint</p>
    <h1 class="vi-nom">Irénée de Lyon</h1>
    <p class="vi-duree">${sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', 15)}${minutes} min de lecture · ${esc(s.titre)}</p>
    <div class="vi-actions"><button class="vi-b" data-act="bientot">${I.coeur}Favori</button><button class="vi-b" data-act="partager">${I.partage}Partager</button></div>
    <div class="pr-filet"></div>
  </div>
  <div class="lecture pad vi-texte gv-texte" style="font-size:${etat.police + 2}px">
    <p class="gv-chapeau">${esc(s.chapeau)}</p>

    ${s.article.map((a, i) => `<h2 class="gv-h">${esc(a.h)}</h2>${a.p.map((p, k) => (!i && !k ? `<p class="gv-p1">${lettrine(p[0].normalize('NFD')[0].toUpperCase(), true)}${esc(p.slice(1))}</p>` : `<p>${esc(p)}</p>`)).join('')}${a.citation ? cit(a.citation) : ''}`).join('')}
  </div>
  <div class="pad gv-bas">
    <p class="fl-groupe">Ses œuvres</p>
    <div class="fl-carte">${s.oeuvres.map(([t, d]) => `<div class="gv-o"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>
    <p class="fl-groupe">Sources</p>
    <div class="fl-carte gv-src">${s.sources.map(x => `<p>${esc(x)}</p>`).join('')}</div>
    <div class="vi-fin"><span class="lc-croix">✣</span><p class="vi-src">D’après la rubrique <b>Occident</b> de Doxologie</p></div>
  </div>`;
} };
/* Lectures du jour */
PAGES.lecture = { onglet: 'aujourdhui', haut: 'retour', retourVers: 'aujourdhui', image: true, rendre(type) {
  const apo = type === 'apotre', j = jourDonnees(), L = D.LECTURES[apo ? j.apotre : j.evangile];
  const autre = D.LECTURES[apo ? j.evangile : j.apotre];
  let n = L.debut;
  const vs = L.v.map((t, i) => {
    const m = t.match(/^(\d+)\|(.*)$/); if (m) { n = +m[1]; t = m[2]; }
    const num = `<sup class="lc-n">${n++}</sup>`;
    if (i === 0) { const l = t[0].toUpperCase(); return `<p class="lc-v lc-v1">${lettrine(l)}${esc(t.slice(1))}</p>`; /* la lettrine ouvre le premier verset : pas de numéro */ }
    return `<p class="lc-v">${num}${esc(t)}</p>`;
  }).join('');
  return `<div class="heros lc-heros"><img src="v/ecritures-manuscrit.webp" alt=""></div>
  <div class="lc-tete pad">
    <p class="eb">Saintes Écritures · ${dateCourte(etat.jour)}</p>
    <h1 class="titre2 lc-titre"><span class="l1">${apo ? 'L’Apôtre' : 'L’Évangile'}</span><span class="l2">du jour</span></h1>
  </div>
  <div class="seg lc-seg"><button data-go="lecture-apotre" aria-pressed="${apo}">Apôtre</button><button data-go="lecture-evangile" aria-pressed="${!apo}">Évangile</button></div>
  <div class="lc-ligne pad">
    <span class="lc-l-t"><small>${apo ? 'Épître' : 'Saint Évangile'} · Divine Liturgie</small>${esc(L.ref)}</span>
    <button class="lc-l-b" data-go="bible"><span class="lc-ico" style="--ico:url(${icoMenu('bible', false)})" aria-hidden="true"></span>Lire</button>
  </div>
  <div class="lc-puces pad"><button data-act="comprendre">${I.info}Comprendre les lectures</button><button data-act="usage">${I.info}Usage ${etat.usage === 'slave' ? 'slave' : 'grec'}</button></div>
  <div class="pad lc-texte versets" style="font-size:${etat.police + 2}px">${vs}</div>
  <div class="lc-fin pad"><span class="lc-croix">✣</span><p>Fin de la lecture</p></div>
  <button class="lc-suite" data-go="lecture-${apo ? 'evangile' : 'apotre'}"><span class="t"><small>Lire ensuite</small>${apo ? 'L’Évangile' : 'L’Apôtre'} · ${esc(autre.ref)}</span><span class="ch">${I.droite}</span></button>`;
} };

/* Hymnographie */
PAGES.hymnographie = { onglet: 'aujourdhui', haut: 'retour', image: true, rendre() {
  const h = D.HYMNES[jourDonnees().hymnes];
  return `<div class="heros-hymno"><img src="v/saints-copistes.webp" alt="Deux saints copistes, enluminure du Ménologe de Basile II"></div>
  <div class="hymno-tete">
    <p class="date">${dateLongue(etat.jour)}</p>
    <h1>Hymnographie</h1>
    <p class="sous-t">Tropaires et kondakia du jour</p>
    <div class="orne" aria-hidden="true"><i></i><svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 3v18M6.5 8.5h11M8 17.5h8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><i></i></div>
  </div>
  ${h.map(x => `<section class="pad hymne"><p class="genre">${x.genre} <span>· Ton ${x.ton}</span></p><h2>${x.titre}</h2><div class="lecture hymne-texte" style="font-size:${etat.police + 2}px">${lettrine(x.lettrine)}<p>${esc(x.texte)}</p></div><div class="rangee" style="gap:10px;clear:both"><button class="h-act" data-act="copier-hymne">${I.copier}Copier</button><button class="h-act" data-act="partager">${I.partage}Partager</button></div></section>`).join('')}`;
} };

/* Nos vidéos (toujours sombre) */
/* Couleur de fond du héros tirée de chaque miniature (moyenne, un peu assombrie) */
const VH_COULEURS = {};
function vhCouleur(img, cb) {
  const k = img.getAttribute('src'); if (VH_COULEURS[k]) return cb(VH_COULEURS[k]);
  const go = () => { try {
    const c = document.createElement('canvas'); c.width = 24; c.height = 14; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 24, 14);
    const d = x.getImageData(0, 0, 24, 14).data; let r = 0, g = 0, bl = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { const s = Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); const w = 1 + s / 40; r += d[i] * w; g += d[i + 1] * w; bl += d[i + 2] * w; n += w; }
    const m = Math.max(r, g, bl) / n, e = Math.min(.62, 92 / m); const f = v => Math.round(v / n * e); VH_COULEURS[k] = `rgb(${f(r)},${f(g)},${f(bl)})`; /* jamais trop clair */ cb(VH_COULEURS[k]);
  } catch (e) {} };
  img.complete && img.naturalWidth ? go() : img.addEventListener('load', go, { once: true });
}
const VH_MS = 10000; let vhEtape = 0, vhDebut = 0;
function vhMontrer(h, k) {
  vhEtape = k; vhDebut = Date.now(); etat.videoHero = k;
  ['.vh-imgs', '.vh-textes', '.vh-fonds'].forEach(s => [...h.querySelector(s).children].forEach((x, i) => x.classList.toggle('on', i === k)));
  h.querySelectorAll('.vh-points i').forEach((x, i) => { x.classList.remove('on'); if (i === k) { void x.offsetWidth; x.classList.add('on'); } });
  const t = h.querySelector('.vh-textes'), b = t.children[k]; if (b) t.style.height = b.offsetHeight + 'px';
}
setInterval(() => {
  const h = $('.vh'); if (!h) return;
  if (document.hidden) { vhDebut = Date.now(); return; }
  if (Date.now() - vhDebut >= VH_MS) vhMontrer(h, (vhEtape + 1) % h.querySelectorAll('.vh-points i').length);
}, 200);
const vidRemonter = () => { const bt = $('.vid-remonter'); if (bt) bt.classList.toggle('vu', defile.scrollTop > 500); };
defile.addEventListener('scroll', vidRemonter, { passive: true });
/* rangées de vidéos sous le héros ; les catéchèses viennent juste après les conférences */
function vidRangees() {
  const ordre = V.rows.filter(r => r.t !== 'Catéchèses'); const cat = V.rows.find(r => r.t === 'Catéchèses');
  if (cat) ordre.splice(ordre.findIndex(r => r.t === 'Conférences') + 1, 0, cat);
  const rows = ordre.filter(r => etat.filtreVideos === 'Toutes' || r.t === etat.filtreVideos);
  return rows.map(r => `<section style="margin-top:30px"><div class="sec-tete"><div><h2 style="margin:0;font-size:24px;font-weight:700;letter-spacing:-.02em">${esc(r.t)}</h2><div style="color:var(--doux);font-size:15px;margin-top:4px">${r.ranked ? 'Sur toute la chaîne' : r.v.length + ' vidéos'}</div></div>${r.ranked ? '' : `<button class="lien-souligne" data-act="bientot"><span>Voir la playlist</span>${I.fleche}</button>`}</div>
      <div class="carrousel">${r.v.map(x => `<a class="carte-video" style="width:280px" href="https://www.youtube.com/watch?v=${x.id}" target="_blank" rel="noopener"><span class="vign"><img src="v/thumbs/${x.id}.webp" alt="" loading="lazy"><span class="duree">${esc(x.d || '')}</span></span><h4 style="font-family:var(--sans);font-weight:700;font-size:17px;color:var(--titre)">${esc(x.t)}</h4><span class="meta">${esc((x.a || '') + (x.v ? ' · ' + x.v : ''))}</span></a>`).join('')}</div></section>`).join('');
}
PAGES.videos = { onglet: 'aujourdhui', haut: 'fermer', cinema: true, rendre() {
  const h = V.hero.slice(0, 4), i = Math.min(etat.videoHero || 0, h.length - 1); /* 4 diapos seulement */
  const filtres = ['Toutes', 'Conférences', 'Catéchèses', 'Entrevues', 'Apologétiques'];
  /* les catéchèses viennent juste après les conférences */
  const ordre = V.rows.filter(r => r.t !== 'Catéchèses'); const cat = V.rows.find(r => r.t === 'Catéchèses');
  if (cat) ordre.splice(ordre.findIndex(r => r.t === 'Conférences') + 1, 0, cat);
  
  const on = k => k === i ? ' on' : '';
  return `<div class="page-videos" style="padding-top:102px">
    <div class="vh">
      <div class="vh-fonds" aria-hidden="true">${h.map((x, k) => `<span class="${on(k)}"></span>`).join('')}</div>
      <div class="pad" data-glisse="hero"><div class="vh-imgs">${h.map((x, k) => `<a class="${on(k).trim()}" href="https://www.youtube.com/watch?v=${x.id}" target="_blank" rel="noopener" tabindex="${k === i ? 0 : -1}"><img src="v/thumbs-hd/${x.id}.webp" data-petite="v/thumbs/${x.id}.webp" alt="" onerror="this.onerror=null;this.src=this.dataset.petite"></a>`).join('')}</div></div>
      <div class="vh-textes">${h.map((v, k) => `<div class="${on(k).trim()}">
        <p class="eb vh-eb"><img src="v/logo-couleur.svg" alt="">Publication</p>
        <h1 class="vh-t">${esc(v.t).replace(/ ([:;?!»])/g, '\u00a0$1')}</h1>
        <div class="vh-meta"><span class="vh-cat">${esc(v.cat)}</span>${esc(v.d)}<span>${esc(v.v)}</span></div>
        <p class="vh-avec">Avec ${esc(v.who)}</p>
        <a class="vh-regarder" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">${I.lecture}Regarder</a>
      </div>`).join('')}</div>
      <div class="vh-points">${h.map((x, k) => `<button data-vh="${k}" aria-label="Vidéo ${k + 1}"><i${k === i ? ' class="on"' : ''}></i></button>`).join('')}</div>
    </div>
    <div class="carrousel" style="margin-top:22px;padding-bottom:8px">${filtres.map(f => `<button class="puce-v" data-act="filtre-${f}" aria-pressed="${etat.filtreVideos === f}">${f}</button>`).join('')}</div>
    <div id="vid-rangees">${vidRangees()}</div>
  </div>
  <button class="vid-remonter" data-fixe data-act="haut" aria-label="Remonter en haut">${sv('<path d="M12 19V5M6 11l6-6 6 6"/>', 20)}</button>`;
}, apres() {
  const h = $('.vh'); if (!h) return;
  const imgs = h.querySelectorAll('.vh-imgs img'), fonds = h.querySelectorAll('.vh-fonds span');
  imgs.forEach((im, k) => { const p = new Image(); p.src = im.dataset.petite; vhCouleur(p, c => fonds[k].style.setProperty('--c', c)); });
  h.querySelectorAll('[data-vh]').forEach(b => b.onclick = () => vhMontrer(h, +b.dataset.vh));
  vhMontrer(h, Math.min(etat.videoHero || 0, imgs.length - 1));
  vidRemonter();
} };

/* ===== Bible : livres lisibles, lieu de lecture, contenus éditoriaux =====
   Données dans bible/ (voir bible/bible.js) : textes bibliques, édition et Pères y sont séparés. */
const BI = window.BIBLE; BI.textes.jean = { 1: D.JEAN1 };
/* tous les livres sont lisibles : ceux que bible.js ne décrit pas viennent de bible/fr/<livre>.js (français seul) */
LIVRES.forEach(g => g.l.forEach(([, n, id]) => { if (!BI.livres[id]) BI.livres[id] = { chapitres: n, fichier: `bible/fr/${id}.js?v=${BI.versionFr}`, textes: [].concat(BI.sourceFr[id] || (g.nt ? 'segond1910' : 'giguet')) }; }));
const SEG = BI.segondAT.livres;
for (const l in SEG) BI.livres['ls_' + l] = { chapitres: SEG[l].n, fichier: `bible/fr-segond/${l}.js?v=${BI.segondAT.version}`, textes: ['segond1910'] };
/* même passage dans l'autre traduction : [chapitres de la Segond (texte hébreu) → chapitres de la Septante]. Psaumes et Jérémie changent de numéros ; 3 Rois 20 et 21 sont inversés */
const versSeptante = (b, c) => b === 'psautier' ? (c < 10 || c > 147 ? c : c < 114 ? c - 1 : c === 114 || c === 115 ? 113 : c === 116 ? 114 : c === 147 ? 146 : c - 1)
  : b === 'jeremie' ? (c < 26 || c > 51 ? c : c < 45 ? c + 7 : { 45: 51, 46: 26, 47: 29, 48: 31, 49: 30, 50: 27, 51: 28 }[c]) : b === '3regnes' && (c === 20 || c === 21) ? 41 - c : c;
const versSegond = (b, c) => { if (b === 'psautier') return c === 151 ? 0 : c === 115 ? 116 : c === 147 ? 147 : Array.from({ length: 150 }, (_, i) => i + 1).find(x => versSeptante(b, x) === c); if (b === 'jeremie') return c === 32 ? 25 : Array.from({ length: 52 }, (_, i) => i + 1).find(x => versSeptante(b, x) === c); return versSeptante(b, c); };
etat.tradAT = lire('tradAT', 'giguet');
/* le livre dans la traduction choisie pour l'Ancien Testament */
const prefTrad = l => { const b = baseDe(l); return SEG[b] && etat.tradAT === 'segond' && etat.langue1 !== 'en' ? 'ls_' + b : b; };
/* Jean 1 (cinq langues, commentaires) est toujours là ; les chapitres 2 à 21 se chargent à la demande */
const fichierEn = l => l === 'matthieu' || baseDe(l) !== l ? null : `bible/en/${l}.js?v=${BI.versionEn}`; /* Matthieu a déjà l'anglais dans son fichier */
const enPret = {}; /* livres dont le texte anglais est chargé (ou introuvable) */
const livreCharge = l => !!BI.textes[l] && (l !== 'jean' || !!BI.textes.jean[2]) && (etat.langue1 !== 'en' || !fichierEn(l) || !!enPret[l]);
const nomLivre = l => (livreDe(l) || livreDe('jean')).nom;
const nomLu = l => baseDe(l) === l ? enLangue(nomLivre(l)) : enLangue(nomLivre(baseDe(l))) + ' (Segond)'; /* nom affiché ; nomLivre reste en français : il sert de clé aux notes et aux surlignages */
const lisible = (l, c) => !!BI.livres[l] && c >= 1 && c <= BI.livres[l].chapitres;
const editionDe = (l, c) => { const b = baseDe(l), E = BI.edition[b]; if (c == null || !E || b === l) return c == null ? E : E && E.chapitres[c];
  /* Segond : nos intertitres suivent la Septante ; ils ne servent que là où les versets tombent pareil. Psaumes : un seul titre, en tête */
  const X = E.chapitres[versSeptante(b, c)]; if (!X || !X.sections) return X;
  return { ...X, sections: b === 'psautier' ? ([10, 114, 115, 116, 147].includes(c) ? [] : [[1, X.sections[0][1]]]) : SEG[b].memes.includes(c) ? X.sections : [] }; };
const pageLivre = l => (editionDe(l) || {}).icone ? 'evangile-' + l : 'chapitres-' + l;
/* textes traditionnels (bible/introductions.js) : {n} appelle une note, **gras** et *italique* */
const ANC = BI.anciens; for (const l in SEG) if (ANC.synopses[l]) ANC.synopses['ls_' + l] = ANC.synopses[l];
const ancienDe = l => ANC.livres[l] || {};
const riche = t => ty(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/\{(\d+)\}/g, '<sup class="be-ap">$1</sup>');
/* phrase sous le titre d'un chapitre : les premières entrées du sommaire traditionnel */
function resumeDe(l, c) {
  const E = editionDe(l, c); if (E && E.r) return E.r; /* Actes, épîtres, Apocalypse : suite des titres traditionnels du chapitre */
  const x = (ancienDe(l).chapitres || {})[c]; if (!x) return '';
  const simple = t => t.toLowerCase().replace(/[^a-zà-ÿ]/g, ''), t0 = simple((editionDe(l, c) || {}).t || ''); let r = '';
  for (const [, t] of x) { const p = t.replace(/\{\d+\}/g, ''); if (simple(p) === t0) continue; if (r && (r + ' ' + p).length > 105) break; r += (r ? ' ' : '') + p; }
  return r;
}
etat.lieu = lire('lieu', ['jean', 1]); if (!Array.isArray(etat.lieu) || !lisible(...etat.lieu)) etat.lieu = ['jean', 1];
const lieuLu = (l, c) => etat.langue1 === 'en' && baseDe(l) !== l ? [baseDe(l), versSeptante(baseDe(l), c)] : [l, c]; /* la Segond est en français : en anglais, on revient au même passage de la Septante */
etat.lieu = lieuLu(...etat.lieu);
/* « 1 Règnes » s'appelle désormais « 1 Rois » : notes, surlignages, signets et favoris déjà enregistrés suivent */
for (const k of ['surl', 'notes', 'signets', 'favoris']) { const t = JSON.stringify(etat[k]); if (/[1-4] Règnes/.test(t)) ecrire(k, etat[k] = JSON.parse(t.replace(/([1-4]) Règnes/g, '$1 Rois'))); }
/* signets : anciens numéros (Jean 1) remplacés par la référence complète */
etat.signets = etat.signets.map(x => typeof x === 'number' ? 'Jean 1, ' + (x + 1) : x);
/* le chapitre affiché : celui de l'adresse (#bible-matthieu-5), sinon le dernier lu */
function lieuBible() { const m = route.nom === 'bible' && route.p && route.p.match(/^(.+)-(\d+)$/); return lieuLu(...(m && lisible(m[1], +m[2]) ? [m[1], +m[2]] : etat.lieu)); }
const prefRef = (l, c) => `${nomLivre(l)} ${c}, `;
const prefIci = () => prefRef(...lieuBible());
const texteChap = (l, c) => (BI.textes[l] || {})[c];
/* dernier verset lu : livre, chapitre, verset (à partir de 0) et part du livre */
function reprise() { const [l, c] = etat.lieu, B = texteChap(l, c), v = B ? Math.min(lire('lecture', 0), B.fr.length - 1) : lire('lecture', 0), n = livreDe(l).n;
  return { l, c, v, n, texte: B ? ecrit(B)[v] || '' : '', part: B ? (v + 1) / B.fr.length : 0, pct: Math.max(1, Math.round(100 * (c - 1 + (B ? (v + 1) / B.fr.length : 0)) / n)) }; }
const chapLus = l => lire('lus', {})[l] || [];
function marquerLu(l, c) { const t = lire('lus', {}); if ((t[l] || []).includes(c)) return; t[l] = [...(t[l] || []), c]; ecrire('lus', t); }
/* le texte d'un livre n'est chargé que lorsqu'on en a besoin */
const enCharge = {};
function chargerTexte(l, suite) {
  const L = BI.livres[l]; if (!L || livreCharge(l)) return suite && suite();
  if (enCharge[l]) return suite && enCharge[l].push(suite);
  enCharge[l] = suite ? [suite] : [];
  const fini = () => { poserLangueBible(l); const q = enCharge[l]; delete enCharge[l]; q.forEach(f => f()); };
  const script = (src, ok, rate) => { const x = document.createElement('script'); x.src = src; x.onload = ok; x.onerror = () => { x.remove(); rate(); }; document.head.append(x); };
  const anglaisEnsuite = () => { const f = etat.langue1 === 'en' && !enPret[l] && fichierEn(l); if (!f) return fini();
    script(f, () => { enPret[l] = 1; const T = (BI.anglaise || {})[l] || {}; for (const c in T) if (BI.textes[l][c]) Object.assign(BI.textes[l][c], T[c]); fini(); }, () => { enPret[l] = 1; fini(); setTimeout(() => delete enPret[l], 4000); }); };
  if (BI.textes[l] && (l !== 'jean' || BI.textes.jean[2])) return anglaisEnsuite();
  script(L.fichier, () => { if (l === 'jean') { const F = BI.textes.jean[1]; BI.textes.jean[1] = { ...D.JEAN1, fr: (D.JEAN1.vf || D.JEAN1.fr).concat(F ? F.fr.slice(D.JEAN1.fr.length) : []) }; } /* versets 1 à 14 en cinq langues, la suite en français */ anglaisEnsuite(); },
    () => { const q = enCharge[l]; delete enCharge[l]; if (q.length) dire('Texte indisponible sans connexion'); });
}
/* « fr » est le texte principal, lu partout dans l'app (lecture, recherche, partage, copie) : en anglais, on y met l'anglais et le français attend dans « vf » */
function poserLangueBible(l) {
  for (const id of l ? [l] : Object.keys(BI.textes)) for (const c in BI.textes[id]) { const B = BI.textes[id][c]; if (!B.fr) continue;
    B.vf = B.vf || B.fr; B.fr = etat.langue1 === 'en' && B.en ? B.vf.map((t, k) => B.en[k] || t) : B.vf; if (B.avantEn) { B.avantFr = B.avantFr || B.avant; B.avant = etat.langue1 === 'en' ? B.avantEn : B.avantFr; }
    delete indexBible[id]; }
}
const lieuDeRef = ref => { const m = String(ref).match(/^(.+) (\d+), (\d+)$/); if (!m) return null; for (const l in BI.livres) if (nomLivre(l) === m[1] && lisible(l, +m[2])) return [l, +m[2], +m[3] - 1]; return null; };
const texteRef = ref => { const x = lieuDeRef(ref), B = x && texteChap(x[0], x[1]); return B ? ecrit(B)[x[2]] || '' : ''; };
const actRef = ref => { const x = lieuDeRef(ref); return x ? `aller-ref-${x.join('-')}` : 'bientot'; };
function ouvrirChap(l, c) { if (!lisible(l, c)) return dire(`${nomLivre(l)} ${c} : disponible dans l’app iPhone`); fermerFeuille(true); etat.verset = null; aller(`bible-${l}-${c}`); }
function allerVerset(l, c, k) {
  fermerFeuille(true);
  const montrer = () => { etat.selAnim = true; etat.plus = []; etat.verset = k; versetY = null; rendre();
    setTimeout(() => { const v = $(`#defile .verset[data-act="verset-${k}"]`); if (v) defile.scrollTo({ top: defile.scrollTop + v.getBoundingClientRect().top - defile.getBoundingClientRect().top - 180, behavior: 'smooth' }); }, 80); };
  const [l0, c0] = lieuBible(), ici = route.nom === 'bible' && l0 === l && c0 === c;
  chargerTexte(l, () => { if (ici) return montrer(); aller(`bible-${l}-${c}`); setTimeout(montrer, 60); });
}
function surJean1() { if (lieuBible()[0] === 'jean') return; etat.lieu = ['jean', 1]; ecrire('lieu', etat.lieu); ecrire('lecture', 0); history.replaceState(history.state, '', '#bible'); route = lireHash(); }
/* Écouter le Nouveau Testament : enregistrement de Trésor Sonore (Segond 1910, le texte même de l'app), lu à la demande depuis archive.org ; rien n'est copié dans l'app.
   Conditions de www.tresorsonore.com (mentions légales, lues le 27 décembre 2026) : diffusion permise si la source est affichée et cliquable (lien dans les Remerciements), aucun commerce.
   Un livre = son numéro dans l'enregistrement (Nouveau Testament : 40 à 66) */
const LIVRES_AUDIO = 'matthieu marc luc jean actesdesapotres romains 1corinthiens 2corinthiens galates ephesiens philippiens colossiens 1thessaloniciens 2thessaloniciens 1timothee 2timothee tite philemon hebreux jacques 1pierre 2pierre 1jean 2jean 3jean jude apocalypse'.split(' ');
/* Ancien Testament : seulement quand on lit la Segond 1910, le texte de l'enregistrement (livres 1 à 39, dans l'ordre de bible/segond-ancien.js) */
const LIVRES_AUDIO_AT = Object.keys(SEG).map(l => 'ls_' + l);
const EC = { audio: null, l: '', c: 0, joue: false, charge: false, vit: lire('ecVitesse', 1), libre: false, doigt: 0 };
const ecouteDispo = l => (LIVRES_AUDIO.includes(l) || LIVRES_AUDIO_AT.includes(l)) && etat.langue1 !== 'en' && !etat.latinSeul;
const urlEcoute = (l, c) => `https://archive.org/download/LSG_201807/LSG_B${String(LIVRES_AUDIO_AT.includes(l) ? 1 + LIVRES_AUDIO_AT.indexOf(l) : 40 + LIVRES_AUDIO.indexOf(l)).padStart(2, '0')}C${String(c).padStart(3, '0')}.mp3`;
const EC_ICO = { joue: '<g fill="currentColor" stroke="none"><rect x="6" y="4.5" width="4.4" height="15" rx="1.6"/><rect x="13.6" y="4.5" width="4.4" height="15" rx="1.6"/></g>', pause: '<path d="M8.2 5.6v12.8L18.6 12z" fill="currentColor" stroke-width="2.4"/>' };
const boutonEcoute = (l, c) => { const ici = EC.l === l && EC.c === c && EC.joue; return `<button class="ec-btn" data-act="ecouter-${l}-${c}">${sv(ici ? EC_ICO.joue : EC_ICO.pause, 17)}<span>${ici ? 'Mettre en pause' : 'Écouter le chapitre'}</span></button>`; };

/* écran verrouillé : la référence, le titre du chapitre et son icône ; pas d'adresse de site (consigne), la source reste citée dans les Remerciements.
   L'icône est recadrée en carré et donnée en JPEG, le format le plus sûr pour l'iPhone */
function ecranVerrou(l, c) {
  if (!navigator.mediaSession || !window.MediaMetadata) return;
  const m = { title: enLangue(nomLivre(baseDe(l))) + ' ' + c, artist: (editionDe(l, c) || {}).t || 'Louis Segond 1910', album: 'Louis Segond 1910' }, Z = sceneDe(l, c) || imageUn(l), poser = x => { try { navigator.mediaSession.metadata = new MediaMetadata(x); } catch (e) {} };
  poser(m); if (!Z) return;
  const im = new Image(); im.onload = () => {
    if (EC.l !== l || EC.c !== c) return; const w = im.naturalWidth, h = im.naturalHeight, n = Math.min(w, h), [x, y] = (Z.cadre || '50% 50%').split(' ').map(v => parseFloat(v) / 100), t = document.createElement('canvas'); t.width = t.height = 512;
    try { t.getContext('2d').drawImage(im, (w - n) * x, (h - n) * (y || 0), n, n, 0, 0, 512, 512); poser({ ...m, artwork: [{ src: t.toDataURL('image/jpeg', .86), sizes: '512x512', type: 'image/jpeg' }] }); } catch (e) {}
  }; im.src = Z.src;
}
function ecouter(l, c) {
  if (EC.l === l && EC.c === c && EC.audio) return ecouteBascule();
  if (!EC.audio) { const a = EC.audio = new Audio(); a.preload = 'metadata';
    a.addEventListener('playing', () => { EC.joue = true; EC.charge = false; majEcoute(); if (!lire('ecAide', false) && route.nom === 'bible') { ecrire('ecAide', true); dire('Touchez un verset pour l’écouter'); } });
    a.addEventListener('waiting', () => { EC.charge = true; majEcoute(); });
    a.addEventListener('pause', () => { EC.joue = EC.charge = false; majEcoute(); });
    a.addEventListener('timeupdate', suivreEc); a.addEventListener('seeked', suivreEc);
    a.addEventListener('error', () => { if (!EC.l) return; ecouteFermer(); dire('Écoute impossible : vérifiez la connexion'); });
    a.addEventListener('ended', () => { const { l, c } = EC, [vl, vc] = lieuBible(), suit = route.nom === 'bible' && vl === l && vc === c && !etat.continue && !$('#fe') && etat.verset == null;
      if (c >= livreDe(l).n) { ecouteFermer(); return dire("Fin du livre"); }
      ecouter(l, c + 1); if (suit) chapVoisin(1); }); /* chapitre suivant ; la page suit si on lisait celui-ci */
    if (navigator.mediaSession) { const s = (n, f) => { try { navigator.mediaSession.setActionHandler(n, f); } catch (e) {} };
      s('play', () => EC.l && ecouteBascule()); s('pause', () => EC.l && a.pause()); s('nexttrack', () => EC.l && EC.c < livreDe(EC.l).n && ecouter(EC.l, EC.c + 1)); s('previoustrack', () => EC.l && EC.c > 1 && ecouter(EC.l, EC.c - 1)); } }
  if (RADIO.joue) radioBasculer();
  EC.l = l; EC.c = c; EC.joue = EC.charge = true;
  EC.audio.src = urlEcoute(l, c); EC.audio.defaultPlaybackRate = EC.audio.playbackRate = EC.vit; lancerEc();
  ecranVerrou(l, c);
  EC.libre = false; chargerReperes(l); majEcoute();
}
const lancerEc = () => EC.audio.play().catch(e => { if (e.name === 'NotAllowedError') { EC.joue = EC.charge = false; majEcoute(); } });
function ecouteBascule() { if (!EC.audio.paused) return EC.audio.pause(); if (RADIO.joue) radioBasculer(); EC.joue = true; lancerEc(); majEcoute(); }
/* pendant l'écoute, toucher un verset fait aller la voix jusqu'à lui (en pause, le toucher le choisit comme d'habitude).
   Livre sans repères : le moment est estimé d'après la longueur des versets (essayé sur Jean : 1,5 s d'écart en général), et visé une seconde plus tôt */
function ecouterVerset(k) {
  const a = EC.audio, [l, c] = lieuBible(); if (route.nom !== 'bible' || !a || a.paused || EC.l !== l || EC.c !== c) return false;
  const T = ((BI.reperes || {})[l] || {})[c]; let t = T && T[k];
  if (t == null) { if (!a.duration) return true; const w = texteChap(l, c).fr.map(x => x ? x.length + 8 : 0), som = x => x.reduce((s, v) => s + v, 0); t = k ? Math.max(0, 1.2 + (a.duration - 3.2) * som(w.slice(0, k)) / som(w)) : 0; }
  a.currentTime = t; EC.libre = false; EC.doigt = 0;
  const v = $(`#defile .verset[data-act="verset-${k}"]`); if (v) { v.classList.remove('ec-touche'); void v.offsetWidth; v.classList.add('ec-touche'); setTimeout(() => v.classList.remove('ec-touche'), 1300); }
  return true;
}
function ecouteFermer() { EC.l = ''; EC.c = 0; EC.joue = EC.charge = false; if (EC.audio) { EC.audio.pause(); EC.audio.removeAttribute('src'); EC.audio.load(); } majEcoute(); }
/* le texte suit la voix : le verset lu est mis en valeur, les autres s'atténuent, la page avance avec lui.
   Débuts des versets : bible/reperes/<livre>.js (outils/bible-audio-reperes.py) ; un livre sans repères s'écoute comme avant.
   En pause, ou pendant qu'un verset est choisi, le texte redevient normal. Si la personne fait défiler la page (EC.libre), celle-ci
   ne bouge plus toute seule, jusqu'à ce que le verset lu soit de nouveau à l'écran ou que le titre du lecteur soit touché */
const VERSION_REPERES = 1;
function chargerReperes(l) {
  if (!(BI.reperesLivres || []).includes(l) || BI.reperes[l]) return;
  const x = document.createElement('script'); x.src = `bible/reperes/${l}.js?v=${VERSION_REPERES}`; x.onload = suivreEc; x.onerror = () => x.remove(); document.head.append(x);
}
function suivreEc() {
  const a = EC.audio, [vl, vc] = route.nom === 'bible' ? lieuBible() : [], bloc = vl === EC.l && vc === EC.c && $('#defile .bib-texte'), T = ((BI.reperes || {})[EC.l] || {})[EC.c];
  let k = -1;
  if (bloc && T && a && !a.paused && etat.verset == null) for (let i = 0; i < T.length; i++) if (T[i] != null && T[i] <= a.currentTime + .15) k = i;
  const v = k < 0 ? null : $(`.verset[data-act="verset-${k}"]`, bloc), avant = $('#defile .verset.ec-lu');
  $$('#defile .bib-texte.ec-suit').forEach(b => { if (b !== bloc || !v) b.classList.remove('ec-suit'); });
  if (avant && avant !== v) avant.classList.remove('ec-lu');
  if (!v) return; bloc.classList.add('ec-suit');
  const d = defile.getBoundingClientRect(), b = v.getBoundingClientRect(), y = (b.top - d.top) / d.height, vu = y > .1 && y < .7;
  if (EC.libre && vu) EC.libre = false;
  if (avant === v) return; v.classList.add('ec-lu');
  if (EC.libre || $('#fe') || Date.now() - EC.doigt < 1200) return;
  const e = d.height / defile.clientHeight || 1;
  defile.scrollTo({ top: defile.scrollTop + (b.top - d.top) / e - defile.clientHeight * .3, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
['touchmove', 'wheel'].forEach(n => defile.addEventListener(n, () => { if (EC.l) { EC.libre = true; EC.doigt = Date.now(); } }, { passive: true }));
/* le petit lecteur, au-dessus du menu, et le bouton sous le titre du chapitre */
function majEcoute() {
  suivreEc();
  let p = $('#ecoute'); app.classList.toggle('en-ecoute', !!EC.l);
  $$('#defile .ec-btn').forEach(b => { const [, l, c] = b.dataset.act.match(/^ecouter-(.+)-(\d+)$/); b.outerHTML = boutonEcoute(l, +c); });
  if (!EC.l) { p?.remove(); return; }
  if (!p) { p = document.createElement('div'); p.id = 'ecoute'; p.setAttribute('role', 'region'); p.setAttribute('aria-label', 'Écoute de la Bible');
    p.innerHTML = `<div class="ec-haut"><button class="ec-t" data-act="ec-ouvrir"><span class="ec-im"></span><span class="ec-tx"><b></b><small></small></span></button><button class="ec-v" data-act="ec-vitesse" aria-label="Vitesse de lecture"></button><button class="ec-play" data-act="ec-bascule"></button><button class="ec-x" data-act="ec-fermer" aria-label="Fermer">${sv('<path d="M7 7l10 10M17 7L7 17" stroke-width="2.4"/>', 16)}</button></div>`;
    app.appendChild(p); }
  p.hidden = !!(PAGES[route.nom] || {}).plein; p.classList.toggle('charge', EC.charge);
  const b = $('.ec-play', p); b.innerHTML = sv(EC.joue ? EC_ICO.joue : EC_ICO.pause, 24); b.setAttribute('aria-label', EC.joue ? 'Mettre en pause' : 'Écouter');
  /* carte noir charbon (choix de la personne), l'icône du chapitre ou du livre en vignette */
  const cle = EC.l + '-' + EC.c; if (p.dataset.chap !== cle) { p.dataset.chap = cle;
    const Z = sceneDe(EC.l, EC.c) || imageUn(EC.l), im = Z ? `<img src="${Z.src}" alt=""${Z.cadre ? ` style="object-position:${Z.cadre}"` : ''}>` : '', nom = nomLivre(baseDe(EC.l)) + ' ' + EC.c, t = (editionDe(EC.l, EC.c) || {}).t;
    $('.ec-im', p).innerHTML = im || sv(EC_ICO.pause, 20); const court = t && t.length < 23; /* titre long : la référence d'abord, elle n'est jamais coupée */
    $('.ec-tx b', p).textContent = court ? t : nom; $('.ec-tx small', p).textContent = court ? nom : t || 'Bible audio'; }
  $('.ec-v', p).textContent = String(EC.vit).replace('.', anglais() ? '.' : ',') + '×';
}
function chapVoisin(sens) {
  const [l, c] = lieuBible(), n = c + sens;
  if (sens > 0) marquerLu(l, c);
  if (lisible(l, n)) { etat.chapGlisse = { sens, t: Date.now() }; etat.zoom = null; return ouvrirChap(l, n); } /* le texte glisse dans le sens de la lecture (voir rendre) */
  dire(n < 1 ? `Vous êtes au premier chapitre de ${nomLivre(l)}` : n > livreDe(l).n ? `Fin du livre de ${nomLivre(l)}` : `${nomLivre(l)} ${n} : disponible dans l’app iPhone`);
}
/* texte éditorial : espaces insécables devant la ponctuation haute et dans les guillemets */
const ty = t => anglais() ? esc(t).replace(/«\s*/g, '“').replace(/\s*»/g, '”') : esc(t).replace(/« /g, '«\u00a0').replace(/ ([»:;?!])/g, '\u00a0$1');
/* l'icône d'un chapitre, et la couleur de chaque livre (tirée de son icône ; les teintes sont dans app.css) */
const sceneDe = (l, c) => { const b = baseDe(l), n = (BI.illustrations[b] || {})[b === l ? c : versSeptante(b, c)]; return n ? { src: `v/bible/scenes/${n}.webp`, ...BI.scenes[n] } : null; };
/* une couleur par Évangile, et une par catégorie de livres (dans l'ordre de LIVRES) pour tous les autres */
const TONS_LIVRE = { matthieu: 'ocre', marc: 'vermillon', luc: 'vert', jean: 'prune' }, TONS_GROUPE = ['bleu', 'olive', 'violet', 'grenat', 'ardoise', 'cyan'];
const tonDe = l => { const L = livreDe(l); return TONS_LIVRE[l] || (L ? TONS_GROUPE[LIVRES.indexOf(L.groupe)] : 'rouge'); };
function teinteDe(r) {
  if (!['bible', 'livres', 'chapitres', 'evangile', 'ancien', 'sommaire'].includes(r.nom)) return '';
  const l = r.nom === 'bible' ? lieuBible()[0] : r.nom === 'livres' ? '' : String(r.p || '').replace(/-(vie\d|introduction|sections)$/, '');
  return tonDe(l);
}
/* sommaire : numéro, titre et résumé de chaque chapitre ; « court » (fenêtre du lecteur) : sans les résumés */
function sommaire(l, court) {
  const E = editionDe(l), R = reprise(), lus = chapLus(l), parties = new Map(court ? [] : E.parties || []);
  return `<div class="be-som be-nt${court ? ' court' : ''}${E.apotre ? ' be-trad' : ''}">${Array.from({ length: livreDe(l).n }, (_, i) => { const c = i + 1, X = editionDe(l, c) || {}, cours = R.l === l && R.c === c;
    const Z = !court && sceneDe(l, c), lu = lus.includes(c);
    if (Z) return `${parties.has(c) ? `<h3 class="be-partie">${ty(parties.get(c))}</h3>` : ''}<button class="be-ch be-ill${cours ? ' en-cours' : ''}" data-act="ouvrir-chap" data-livre="${l}" data-chap="${c}"${cours ? ' aria-current="true"' : ''}><img src="${Z.src}" alt="" loading="lazy"${Z.cadre ? ` style="object-position:${Z.cadre}"` : ''}>${cours || lu ? `<span class="be-puce">${cours ? 'En cours' : 'Lu'}</span>` : ''}<span class="be-tx"><small>Chapitre ${c}</small><b>${ty(X.t)}</b></span></button>`;
    return `${parties.has(c) ? `<h3 class="be-partie">${ty(parties.get(c))}</h3>` : ''}<button class="be-ch${cours ? ' en-cours' : ''}" data-act="ouvrir-chap" data-livre="${l}" data-chap="${c}"${cours ? ' aria-current="true"' : ''}><span class="be-n">${c}</span><span class="be-tx"><b>${ty(X.t || 'Chapitre ' + c)}</b>${!court && !E.apotre && resumeDe(l, c) ? `<span>${ty(resumeDe(l, c))}</span>` : ''}${cours && court ? '<small>En cours</small>' : ''}</span>${court ? '' : cours ? '<span class="be-etat">En cours</span>' : lus.includes(c) ? `<span class="be-etat" aria-label="Lu">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 18)}</span>` : ''}</button>`; }).join('')}</div>`;
}
/* sources d'un livre, rangées par nature : Écritures, éditorial, tradition */
const NATURES = [['ecriture', 'Saintes Écritures'], ['editorial', 'Contenus éditoriaux'], ['tradition', 'Textes traditionnels']];
function sourcesDe(l) { const L = BI.livres[l] || {}, E = editionDe(l) || {};
  const textes = etat.langue1 === 'en' && l !== 'matthieu' ? [l === 'psaumesdesalomon' ? 'gray' : livreDe(l).groupe.nt ? 'webc' : 'brenton'] : L.textes || []; /* texte anglais : bible/en/ */
  return [...textes, E.source, ANC.livres[l] && (l === 'apocalypse' ? 'andre' : 'slavon'), ...(ANC.synopses[l] || []).map(k => ANC.textes[k].synopse)].filter(Boolean).map(k => BI.sources[k]); }
/* traductions proposées pour un livre : une par langue, sous le nom de son édition (elle change selon le livre : Septante, Nouveau Testament…).
   Pour en ajouter une : son texte dans bible/, sa source dans BIBLE.sources, son nom court ici */
const NOMS_TRAD = { segond1910: ['Louis Segond', '1910'], giguet: ['Pierre Giguet', 'Septante, 1872'], viteau: ['Joseph Viteau', '1911'], libre: ['Bible libre pour le monde', 'Traduction provisoire'], manasse: ['Doxologie', 'Traduit du grec, à relire'],
  brenton: ['Brenton', 'Septante, 1851'], webc: ['World English Bible', 'Édition classique'], gray: ['G. Buchanan Gray', '1913'] };
const traductionsDe = (l, c) => { const b = baseDe(l), c7 = b === l ? c : versSeptante(b, c), F = (BI.livres[b] || {}).textes || [], fr = b === 'psautier' && c7 === 151 ? 'libre' : F[0], en = b === 'psaumesdesalomon' ? 'gray' : livreDe(b).groupe.nt ? 'webc' : 'brenton';
  return [['fr', fr, b, c7], ...(SEG[b] && fr !== 'libre' ? [['fr', 'segond1910', 'ls_' + b, b === l ? versSegond(b, c) : c]] : []), ['en', en, b, c7]].filter(([, k]) => NOMS_TRAD[k]).map(([g, k, l, c]) => ({ g, k, l, c, nom: NOMS_TRAD[k][0], sous: NOMS_TRAD[k][1] })); };
const tradLue = (l, c) => { const T = traductionsDe(l, c), G = T.filter(x => x.g === etat.langue1); return G.find(x => x.l === l) || G[0] || T[0]; };
const boutonTrad = (l, c) => { const t = tradLue(l, c); return t ? `<button class="trad-b" data-act="traductions" aria-label="Changer de traduction">${esc(t.nom)}${sv('<path d="M8 10l4 4 4-4"/>', 14)}</button>` : ''; };
/* page de lecture : seulement les traductions du livre dans la langue choisie ; la langue se change dans les réglages de la Bible */
function feuilleTraductions() {
  const [l, c] = lieuBible(), T = traductionsDe(l, c), ici = tradLue(l, c) || {}, g = ici.g;
  feuille(`${teteFeuille(esc(nomLivre(baseDe(l))), 'Traduction', '')}<div class="trad-l" role="radiogroup" aria-label="Traduction">${T.filter(t => t.g === g).map(t => `<button role="radio" aria-checked="${t === T.find(x => x.k === ici.k)}" data-act="${t.g === 'fr' && SEG[baseDe(l)] ? `tradat-${t.l}-${t.c}` : 'traduction-' + t.g}"><span><b>${esc(t.nom)}</b><small>${t.sous}</small></span>${t.k === ici.k ? sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 20) : ''}</button>`).join('')}</div>`);
}
const nomTrad = () => (tradLue(...lieuBible()) || {}).nom || '';
/* Ancien Testament : Giguet ou Segond ; on reste sur le même passage, et le choix vaut pour tous les livres */
function choisirTradAT(l, c) { etat.tradAT = baseDe(l) === l ? 'giguet' : 'segond'; ecrire('tradAT', etat.tradAT); etat.verset = null; etat.plus = []; etat.suite = 0; history.replaceState(history.state, '', `#bible-${l}-${c}`); route = lireHash(); rendre(true); defile.scrollTop = 0; }
function choisirTraduction(g) {
  if (!LANGUES1[g]) return; etat.langue1 = g; ecrire('langue1', g); poserLangueBible();
  const l = lieuBible()[0]; if (!livreCharge(l)) chargerTexte(l, () => { if (route.nom === 'bible') rendre(); });
  rendre();
}
function feuilleSources(l) {
  const S = sourcesDe(l), E = editionDe(l) || {}; l = baseDe(l);
  pageBible(`${teteFeuille(esc(nomLivre(l)), 'Sources', '')}<div class="be-sources be-nt">${NATURES.map(([n, t]) => { const g = S.filter(s => s.nature === n); if (!g.length) return '';
    return `<h3>${t}</h3>${g.map(s => `<p><b>${esc(s.auteur ? s.auteur + ', ' : '')}${esc(s.titre)}</b>${[s.edition, s.traduction, s.statut && (s.langue === 'en' ? 'Text ' : 'Texte ') + s.statut, s.droits].filter(Boolean).map(x => `<span>${ty(x[0].toUpperCase() + x.slice(1))}</span>`).join('')}</p>`).join('')}`; }).join('')}
    ${E.icone ? `<h3>Icône</h3><p><b>${ty(E.icone.credit)}</b><span>${esc(E.icone.droits)}</span></p>` : ''}${BI.illustrations[l] ? `<h3>Icônes des chapitres</h3>${Object.entries(BI.illustrations[l]).map(([c, n]) => `<p><b>${c}. ${ty(BI.scenes[n].credit)}</b><span>${esc(BI.scenes[n].droits)}, image recadrée</span></p>`).join('')}` : ''}</div>`);
}
const FLECHE = sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 17);
const lienTexte = (id, nom) => `<button class="be-lien" data-go="${id === 'ecritures' ? 'introduction' : 'ancien'}-${id}">${ty(nom || ANC.textes[id].t)}${FLECHE}</button>`;
/* texte long replié : les premières lignes, puis « Lire la suite » */
const pli = html => `<div class="be-pli">${html}</div><button class="be-lien be-suite" data-act="be-deplier" aria-expanded="false">Lire la suite</button>`;
/* Présentation d'un Évangile : icône, vie de l'évangéliste, introduction traditionnelle, autres textes */
/* boutons en cartes « Avant de lire », « Les apôtres » : titre et chevron, sans icône */
const enCarte = lien => lien.replace(/<button class="be-lien"([^>]*)>/, `<button class="be-lien be-carte"$1><span>`).replace(FLECHE, `</span>${sv('<path d="M9 6l6 6-6 6"/>', 18)}`);
PAGES.evangile = { onglet: 'bible', haut: 'retour', image: true, rendre(l) {
  const E = editionDe(l), A = ancienDe(l), AT = E && E.ancien, EP = E && E.apotre; if (!E || !E.icone) return PAGES.chapitres.rendre(l); /* AT : livre de l'Ancien Testament, introduit par les synopses ; EP : Actes, épîtres et Apocalypse, introduits par l'argument traditionnel */
  l = prefTrad(l); chargerTexte(l);
  const L = livreDe(l), R = reprise(), cours = R.l === l && R.c <= (BI.livres[l] || {}).chapitres, intro = ANC.textes[AT ? (ANC.synopses[l] || [])[0] : EP ? l : l + '-introduction'];
  const auteur = t => t.auteur ? `<p class="be-auteur">${ty(t.auteur)}</p>` : '';
  const debut = intro ? intro.blocs.find(b => b[0] === 'p')[1] : '', court = debut.length > 300 ? debut.slice(0, debut.lastIndexOf('. ', 300) + 1) || debut.slice(0, debut.indexOf('. ') + 1) : debut;
  return `<div class="heros vi-heros be-heros"><img src="${E.icone.src}" alt="${AT || EP ? ty(E.icone.credit) : `Icône de ${esc(E.nom)}`}"${E.icone.cadre ? ` style="object-position:${E.icone.cadre}"` : ''}></div>
  <div class="vi-tete pad be-nt">
    <p class="vi-honneur">${esc(E.titre)}</p>
    <h1 class="vi-nom">${esc(E.nom)}</h1>
    <p class="be-chapeau">${ty(E.chapeau)}${E.chapeauRef ? `<small>${esc(E.chapeauRef)}</small>` : ''}</p>
    <div class="vi-actions">${lisible(l, 1) ? `<button class="vi-b be-lire" data-act="ouvrir-chap" data-livre="${l}" data-chap="${cours ? R.c : 1}">${cours ? `Lire le chapitre ${R.c}` : 'Commencer la lecture'}</button>` : ''}<button class="vi-b" data-go="chapitres-${l}">${L.n} ${baseDe(l) === 'psautier' ? 'psaumes' : L.n > 1 ? 'chapitres' : 'chapitre'}</button></div>
  </div>
  <div class="pad be-pres be-nt">
    ${intro ? `<section class="be-pere"><h2>Introduction</h2>${auteur(intro)}<blockquote>${court[0] === 'L' ? '<img class="be-fleurie" src="v/lettrine-fleurie-L.webp" alt="L">' : `<span class="be-init">${esc(court[0])}</span>`}${riche(court.slice(1).replace(/\{\d+\}/g, ''))}</blockquote>${lienTexte(AT || EP ? l : l + '-introduction', 'Lire l’introduction')}</section>` : ''}
    ${AT || EP ? '' : `<section><h2>L’évangéliste</h2>${pli(A.vies.map(id => { const t = ANC.textes[id]; return `<p class="be-auteur be-d1">${ty(t.auteur)}</p>${t.blocs.map(b => `<p>${riche(b[1].replace(/\{\d+\}/g, ''))}</p>`).join('')}`; }).join(''))}</section>`}
    ${E.livre ? `<section><h2>${ty(E.livre.titre)}</h2>${pli(`${E.livre.p.map(t => `<p>${ty(t)}</p>`).join('')}<p class="be-refs">${ty(E.livre.refs)}</p>`)}</section>` : ''}
    <section class="be-liens"><h2>Avant de lire</h2>${enCarte(lienTexte('priere', 'Prière avant la lecture'))}${AT ? enCarte(lienTexte('ecritures', 'Introduction aux Écritures')) : EP ? (l === 'actesdesapotres' ? ['douze', 'soixante-dix', 'miracles'] : l === 'apocalypse' ? [] : ['livres-apotre']).map(k => enCarte(lienTexte(k))).join('') : enCarte(`<button class="be-lien" data-go="sommaire-${l}">Sommaire traditionnel${FLECHE}</button>`) + enCarte(lienTexte('quatre-evangiles'))}</section>
    <button class="be-src" data-act="sources-bible" data-livre="${l}">Sources et traductions</button>
  </div>`;
} };
/* Ancien Testament : un livre peut avoir deux synopses. La première de la liste est le texte de la page (saint Athanase pour un livre,
   saint Jean Chrysostome pour l'introduction générale) ; la seconde vient dessous, « En complément », repliée */
/* un texte traditionnel : introduction, argument d'une épître, prière, récit sur les apôtres */
const notesBas = n => n && n.length ? `<ol class="be-notes">${n.map(t => `<li>${riche(t)}</li>`).join('')}</ol>` : '';
PAGES.ancien = { onglet: 'bible', haut: 'retour', rendre(id) {
  const Y = (ANC.synopses[id] || []).map(k => ANC.textes[k]), T = Y[0] || ANC.textes[id]; if (!T) return PAGES.livres.rendre();
  const corps = T => { let i = 0; const E = T.blocs.filter(x => x[0] === 'l'), longues = E.length && E.reduce((n, x) => n + x[2].length, 0) / E.length > 220;
    const bloc = ([g, a, b]) => g === 'i' ? `<p class="be-item">${riche(a)}</p>` : g === 'h' ? `<h2>${riche(a)}</h2>` : g === 'p' ? `<p>${!i++ && /^[A-ZÀ-Ý]/.test(a) ? `<span class="be-let">${esc(a[0])}</span>${riche(a.slice(1))}` : riche(a)}</p>` : `<p class="be-el${g === 's' ? ' be-sous' : ''}${longues ? ' be-long' : ''}"><span>${a}</span><span>${riche(b)}</span></p>`;
    return `<div class="be-corps" style="font-size:${etat.police + 3}px">${T.blocs.map(bloc).join('')}</div>`; };
  const court = Y[1] && Y[1].blocs.reduce((n, x) => n + x[x.length - 1].length, 0) < 320; /* complément de quelques lignes : montré en entier */
  const titre = `<h1>${ty(T.t)}</h1>`, auteur = T.auteur ? `<p class="be-auteur">${ty(T.auteur)}</p>` : '';
  return `<article class="pad be-page be-nt${Y.length ? ' be-synopse' : ''}">${Y.length ? titre + auteur : auteur + titre}${T.sous ? `<p class="be-dates">${ty(T.sous)}</p>` : ''}
    ${corps(T)}
    ${id === 'actesdesapotres' ? `<section class="be-liens"><h2>Les apôtres</h2>${['douze', 'soixante-dix', 'miracles', 'livres-apotre'].map(k => enCarte(lienTexte(k))).join('')}</section>` : ''}
    ${notesBas(T.notes)}
    ${Y[1] ? `<section class="be-comp"><p>En complément</p><h2>${ty(Y[1].auteur)}</h2><div class="be-pli${court ? ' ouvert' : ''}">${corps(Y[1])}${notesBas(Y[1].notes)}</div>${court ? '' : '<button class="be-lien be-suite" data-act="be-deplier" aria-expanded="false">Lire la suite</button>'}</section>` : ''}
    ${Y.length && id !== 'ecritures' ? `<section class="be-liens">${enCarte(lienTexte('ecritures', 'Introduction aux Écritures'))}</section>` : ''}<p class="be-note">${T.synopse ? 'Attribution traditionnelle : la critique moderne tient les deux synopses pour l’œuvre d’auteurs inconnus. Texte traduit de la version russe.' : T === ANC.textes.apocalypse ? 'Texte de saint André de Césarée, traduit de la version russe de 1884. À relire sur le grec.' : 'Texte de l’Évangile et de l’Apôtre liturgiques, traduit du slavon d’Église.'}</p></article>`;
} };
/* sommaire traditionnel d'un Évangile : toucher une entrée ouvre le verset quand le texte est dans l'app */
PAGES.sommaire = { onglet: 'bible', haut: 'retour', rendre(l) {
  const A = ancienDe(l); if (!A.chapitres) return PAGES.chapitres.rendre(l);
  chargerTexte(l, BI.textes[l] || !BI.livres[l] ? null : () => { if (route.nom === 'sommaire') rendre(); });
  return `<article class="pad be-page be-nt"><h1>Sommaire traditionnel</h1><p class="be-dates">${anglais() ? 'Gospel according to' : 'Évangile selon'} ${esc(editionDe(l).nom)}</p>
    ${Object.entries(A.chapitres).map(([c, x]) => { const B = texteChap(l, c); return `<section class="be-somt"><h2>Chapitre ${c}</h2>${x.map(([v, t]) => { const k = parseInt(v), ok = B && k <= B.fr.length;
      return `<${ok ? `button data-act="aller-ref-${l}-${c}-${k - 1}"` : 'p'} class="be-el"><span>${esc(v)}</span><span>${riche(t)}</span></${ok ? 'button' : 'p'}>`; }).join('')}</section>`; }).join('')}
    ${notesBas(A.notes)}${lienTexte(l + '-sections')}</article>`;
} };
/* premier chapitre d'un livre : toujours une image en haut. La scène du chapitre s'il y en a une, sinon l'icône du livre (son auteur ou un passage).
   CADRE1 : cadrage en largeur, pour les icônes dont le visage serait coupé */
const CADRE1 = {"philemon": "50% 6%", "nombres": "50% 45%", "josue": "50% 25%", "esdras": "50% 69%", "esther": "50% 45%", "judith": "50% 25%", "prieredemanasse": "50% 45%", "sagessedesirac": "50% 30%", "galates": "50% 23%", "exode": "50% 18%", "abdias": "50% 8%", "jean": "96% 40%", "1pierre": "50% 28%", "1thessaloniciens": "50% 25%", "2pierre": "50% 21%", "apocalypse": "50% 19%", "1esdras": "50% 18%", "nehemie": "50% 40%", "4regnes": "50% 25%", "sagessedesalomon": "50% 25%", "job": "50% 22%", "colossiens": "50% 24%", "romains": "50% 16%", "michee": "50% 18%", "luc": "50% 10%", "matthieu": "50% 10%", "1regnes": "50% 9%"};
const imageUn = l => { const i = (editionDe(l) || {}).icone; return i ? { src: i.src, cadre: CADRE1[baseDe(l)] || i.cadre || '50% 0%' } : null; };
/* essai du 24 décembre 2026 : dans les quatre Évangiles, les titres du sommaire traditionnel (bible/introductions.js) remplacent nos intertitres.
   Réglages de la Bible → « Titres traditionnels » pour revenir aux nôtres. Le sommaire donne parfois plusieurs versets (« 12, 17 ») : on garde le premier ;
   plusieurs titres au même verset sont réunis. Renvoie [[verset, titre]…], ou null si le livre n'a pas de sommaire */
function sectionsTrad(l, c) {
  const x = etat.titresTrad && (ancienDe(l).chapitres || {})[c]; if (!x) return null;
  const m = new Map(); x.forEach(([v, t]) => { const k = parseInt(v), p = t.replace(/\{\d+\}/g, '').trim(); m.set(k, m.has(k) ? m.get(k) + ' ' + p : p); });
  return [...m].map(([v, t]) => [v, t.replace(/\.$/, '')]);
}
/* un chapitre : mention et titre (pas de résumé : retiré à la demande, il répétait les titres du texte ; il reste dans la liste des chapitres), puis le texte biblique et ses intertitres.
   suite = vrai : chapitre ajouté par la lecture continue ; toucher un verset ouvre ce chapitre sur ce verset */
function blocChapitre(l, c, o) {
  const B = texteChap(l, c), X = editionDe(l, c) || {}, trad = sectionsTrad(l, c), S = new Map((trad || X.sections || []).filter(([v, t]) => v > 1 || t !== X.t).map(([v, t]) => [v - 1, t])), pre = prefRef(l, c), jean1 = l === 'jean' && c === 1;
  const kAvant = S.has(-1) ? -1 : 0, tAvant = B.avant ? S.get(kAvant) : ''; if (tAvant) S.delete(kAvant); /* suscription ou prologue : l'intertitre passe au-dessus */
  const L2 = B[etat.langue2] || B.la || null, n = B.fr.length, seul = etat.latinSeul && L2, u = baseDe(l) === 'psautier' ? 'Psaume' : 'Chapitre'; /* L2 absent : livre en français seul */
  const vs = B.fr.map((t, k) => {
    if (!t) return ''; /* numéro absent de la source */
    const cle = pre + (k + 1), coul = etat.surl[cle], texte = (seul ? L2[k] : etat.langue1 === 'en' && B.en ? B.en[k] : t) || t, orne = !k && (X.t || !jean1);
    const v = `<span class="verset${o.sel.includes(k) ? ' choisi' + (o.anim ? ' anim' : '') : ''}${coul ? ' surl-' + coul : ''}" data-act="${o.suite ? `aller-ref-${l}-${c}-${k}` : 'verset-' + k}">${orne ? `<span class="be-let">${esc([...texte][0])}</span>${esc([...texte].slice(1).join(''))}` : `<sup>${k + 1}</sup>${esc(texte)}`}${etat.notes[cle] ? `<span class="v-note">${I.notePlein}</span>` : ''}${jean1 && nbCom(k) ? o.icCom(k) : ''}${etat.bilingue && !seul && L2 && L2[k] ? `<span class="la" lang="${etat.langue2}">${esc(L2[k])}</span>` : ''}</span>`;
    const h = S.has(k) ? `<h3 class="be-inter">${ty(S.get(k))}</h3>` : '';
    if (!o.para) return h + v;
    return (!k || h ? h + '<p class="bp">' : '') + v + (k + 1 === n || S.has(k + 1) ? '</p>' : ' ');
  }).join('');
  const Z = sceneDe(l, c) || (c === 1 && imageUn(l)), ecoute = !o.suite && ecouteDispo(l) ? boutonEcoute(l, c) : '';
  return `${Z ? `<div class="be-scene"><img src="${Z.src}" alt="${esc(X.t || nomLivre(l))}"${Z.cadre ? ` style="object-position:${Z.cadre}"` : ''}></div>` : ''}${X.t ? `<header class="pad be-tete be-nt${(editionDe(l) || {}).apotre ? ' be-trad' : ''}"><p><span>Chapitre ${c}</span>${o.suite ? '' : boutonTrad(l, c)}</p><h1>${ty(X.t)}</h1>${ecoute}</header>` : jean1 ? '' : `<header class="pad be-tete be-nt"><p><span>${esc(nomLivre(baseDe(l)))}</span>${o.suite ? '' : boutonTrad(l, c)}</p><h1>${u} ${c}</h1>${ecoute}</header>`}
  <div class="pad versets bib-texte${o.para ? ' bib-para' : ''}${o.continu ? ' bib-continu' : ''}${trad ? ' bib-trad' : ''}" style="font-size:${etat.police + 2}px">${tAvant ? `<h3 class="be-inter">${ty(tAvant)}</h3>` : ''}${B.avant ? `<p class="bib-avant">${esc(B.avant)}</p>` : ''}${vs}</div>`;
}
/* Bible */
const I_ROUAGE = '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>';
const LANGUES2 = { grc: 'Grec', cu: 'Slavon', la: 'Latin' };
const LANGUES1 = { fr: 'Français', en: 'Anglais' };
const APERCU = { fr: 'Au commencement était la Parole, et la Parole était avec Dieu.', en: 'In the beginning was the Word, and the Word was with God.' };
if (etat.langue2 === 'en') { etat.langue2 = 'grc'; etat.langue1 = 'en'; ecrire('langue2', 'grc'); ecrire('langue1', 'en'); }
PAGES.bible = { onglet: 'bible', rendre() {
  const [liv, ch] = lieuBible();
  if (route.nom === 'bible' && (etat.lieu[0] !== liv || etat.lieu[1] !== ch)) { etat.lieu = [liv, ch]; ecrire('lieu', etat.lieu); ecrire('lecture', 0); }
  const B = texteChap(liv, ch), jean = liv === 'jean' && ch === 1, pre = prefRef(liv, ch), sel = B ? etat.verset : null, para = etat.bibAff === 'para' && !paraBloque(); /* langue liturgique sous chaque verset : verset par verset seulement */
  if (!B || (jean && !livreCharge('jean'))) chargerTexte(liv, () => { if (route.nom === 'bible') rendre(); });
  const L2 = B ? B[etat.langue2] || B.la : null, nomL2 = LANGUES2[etat.langue2] || 'Latin';
  const anim = etat.selAnim; etat.selAnim = false; /* animation d'ouverture seulement quand on vient de choisir un verset */
  const selL = selV(), nc = jean ? selL.reduce((n, k) => n + nbCom(k), 0) : 0;
  const barre = sel == null
    ? `
       <span style="flex:1"></span>
       <div class="bib-bt bib-ref-btn"><button class="bib-livres" data-act="choisir-livre" aria-label="Les livres de la Bible">${sv('<path d="M12 6.6C10.2 5.2 7.6 4.6 4.6 4.7a1 1 0 0 0-1 1v11.6a1 1 0 0 0 1 1c3-.1 5.6.5 7.4 1.9 1.8-1.4 4.4-2 7.4-1.9a1 1 0 0 0 1-1V5.700a1 1 0 0 0-1-1c-3-.1-5.600.5-7.400 1.900z"/><path d="M12 6.6v13.600"/>', 22)}</button><button data-act="choisir-livre" aria-label="Choisir un livre">${esc(nomLivre(baseDe(liv)))}</button><button data-act="choisir-chap" aria-label="Choisir un chapitre">${ch}${sv('<path d="M8 10l4 4 4-4"/>', 14)}</button></div>
       <span style="flex:1"></span>
       <div class="bib-bt bib-outils bib-droite">
         <button data-act="cherche-bible" aria-label="Rechercher dans la Bible">${sv('<circle cx="10.8" cy="10.8" r="6.8"/><path d="M20.200 20.200l-4.500-4.500"/>', 22)}</button>
         <button data-act="sauvegardes" aria-label="Signets">${sv('<path d="M8.300 3.600h7.400a2.400 2.400 0 0 1 2.400 2.400v13.300a.9.9 0 0 1-1.440.72L12 16.500l-4.660 3.520a.9.9 0 0 1-1.440-.72V6a2.400 2.400 0 0 1 2.400-2.400z"/>', 22)}</button>
         <button data-act="reglages-bible" aria-label="Réglages de la Bible">${sv('<path d="M3.600 7.800h8.200M17.600 7.800h2.800M3.600 16.200h2.800M12.200 16.200h8.200"/><circle cx="14.700" cy="7.800" r="2.700"/><circle cx="9.300" cy="16.200" r="2.700"/>', 22)}</button>
       </div>`
    : `<button class="btn-gris bib-ref" data-act="deselect"><span class="fermer">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 16)}</span>${refV(selL, pre)}</button>
       <span style="flex:1"></span>
       ${nc ? `<button class="btn-gris bib-com" data-act="commentaires"><span class="bib-com-av"><img src="v/m-cyrille.webp" alt=""><img src="v/m-chrysostome.webp" alt=""></span>Commentaires <span class="bib-com-n">${nc}</span>${sv('<path d="M9 5l7 7-7 7"/>', 14)}</button>`
           : `<span class="bib-com bib-com-vide">Pas de commentaire</span>`}`;
  const icCom = k => `<button class="v-com" data-act="com-${k}" aria-label="Commentaires des Pères sur le verset ${k + 1}">${sv('<path d="M4.5 5h15v10.5H10.5L6.5 19v-3.5h-2z"/><path d="M8.5 9h7M8.5 12h4.5"/>', 16)}</button>`;
  /* mode « en continu » : tout le chapitre d'un seul tenant, sans retour à la ligne entre les versets */
  const o = { sel: selL, anim, para, icCom, continu: etat.continue };
  const der = Math.min(BI.livres[liv].chapitres, ch + (etat.continue ? etat.suite || 0 : 0)); /* lecture continue : dernier chapitre déjà ajouté à la suite */
  const aNote = sel != null && etat.notes[pre + (sel + 1)];
  return `<div class="bib-barre${sel == null ? '' : ' fixe'}${anim ? ' anim' : ''}">${barre}</div>
  ${etat.continue && sel == null ? `<div class="pad bib-cont"><span class="bib-cont-p">${sv('<path d="M7 4.8v14.4a.9.9 0 001.4.8l11.3-7.2a.9.9 0 000-1.6L8.4 4a.9.9 0 00-1.4.8z" fill="currentColor" stroke="none"/>', 12)}Lecture continue · ${esc(nomLivre(liv))}</span><button data-act="continu-off" aria-label="Arrêter la lecture continue">Arrêter</button></div>` : ''}
  ${B ? blocChapitre(liv, ch, o) : '<p class="pad be-attente" role="status">Chargement du texte…</p>'}
  ${B ? Array.from({ length: der - ch }, (_, i) => blocChapitre(liv, ch + 1 + i, { ...o, sel: [], suite: true })).join('') : ''}
  <div class="pad bib-fin bib-fin0${!B || (etat.continue && der < BI.livres[liv].chapitres) ? ' cache' : ''}"><p class="eb">Fin du ${baseDe(liv) === 'psautier' ? 'psaume' : 'chapitre'} ${der}</p>${der < livreDe(liv).n ? `<button class="bib-suivant" data-act="chap-suivant"><span><small>${baseDe(liv) === 'psautier' ? 'Psaume' : 'Chapitre'} suivant</small><b>${esc((editionDe(liv, der + 1) || {}).t || nomLivre(liv) + ' ' + (der + 1))}</b></span>${I.droite}</button><p class="bib-geste">Ou glissez la page vers la gauche</p>` : ''}<div class="bib-fin-b"><button data-go="chapitres-${liv}">Chapitres</button><button data-go="livres">Tous les livres</button></div>${sourcesDe(liv).length ? `<button class="be-src" data-act="sources-bible" data-livre="${liv}">Sources et traductions</button>` : ''}</div>
  ${sel == null ? ''
  : `<div data-fixe class="bib-sel${anim ? ' anim' : ''}">
      ${L2 && selL.every(k => L2[k]) ? `<div class="bib-sel-latin"><p class="bib-sur" style="margin:0 0 6px">${nomL2}</p><p lang="${etat.langue2}">${selL.map(k => `<sup>${k + 1}</sup>${esc(L2[k])}`).join(' ')}</p></div>` : ''}
      <div class="bib-sel-outils">
        ${['jaune', 'vert', 'rose', 'bleu'].map(c => `<button class="rond-couleur" data-act="surl-${c}" aria-label="Surligner en ${c}" aria-pressed="${selL.every(k => etat.surl[pre + (k + 1)] === c)}" style="background:${{ jaune: '#f5d660', vert: '#9fd6a8', rose: '#f0b3c6', bleu: '#a9c6f0' }[c]}"></button>`).join('')}
        <span class="bib-sel-sep"></span>
        ${(() => { const a = selL.every(k => etat.signets.includes(pre + (k + 1))); return `<button class="bs-b${a ? ' on' : ''}" data-act="signet" aria-label="${a ? 'Retirer le signet' : 'Ajouter un signet'}" aria-pressed="${a}">${a ? IS.signetPlein : IS.signet}<span>Signet</span></button>`; })()}<button class="bs-b${aNote ? ' on' : ''}" data-act="note" aria-label="${aNote ? 'Modifier la note' : 'Ajouter une note'}">${aNote ? IS.notePlein : IS.note}<span>Note</span></button><button class="bs-b" data-act="copier-verset" aria-label="Copier">${IS.copier}<span>Copier</span></button><button class="bs-b" data-act="partager-versets" aria-label="Partager">${IS.partage}<span>Partager</span></button>
      </div></div>`}`;
} };

/* Calendrier */
/* icônes des fêtes (à compléter) */
const FETES_IMG = { '2026-11-21': 'v/fetes/entree-temple.webp', '2026-12-25': 'v/fetes/nativite.webp', '2027-01-06': 'v/fetes/theophanie.webp', '2027-02-02': 'v/fetes/rencontre.webp', '2026-09-08': 'v/fetes/nativite-mdd.webp', '2026-09-14': 'v/fetes/exaltation.webp' };
/* Accueil personnalisable : ordre et choix des blocs (gardés sur l'appareil) */
/* verset du jour : bloc de l'accueil (blocVersetAccueil) */
/* « Prologue d'Ohrid » (bible/prologue.js) : les jours présents remplacent le verset du jour et ouvrent une page ; les autres jours, verset habituel */
const prologueDe = k => (window.PROLOGUE || {})[k], cleJour = d => String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
/* le jour du verset : celui choisi sur l'accueil. Les jours de démonstration (26 et 27 novembre) comptent comme aujourd'hui et demain.
   Calendrier julien : treize jours de moins, pour que chaque texte tombe à la même date de l'Église */
function dateVerset(iso = etat.jour) {
  const d = D.JOURS[iso] ? maintenantEglise() : dateDe(iso);
  if (D.JOURS[iso]) d.setDate(d.getDate() + Math.round((dateDe(iso) - dateDe(AUJ)) / 864e5));
  if (etat.calendrier === 'julien') d.setDate(d.getDate() - 13);
  return d;
}
const versetJour = iso => { const d = dateVerset(iso), G = prologueDe(cleJour(d)); if (G) return { l: G.l, c: G.c, v: parseInt(G.v), t: G.t, ref: `${nomLivre(G.l)} ${G.c}, ${G.v}`, prologue: cleJour(d) };
  const L = BIBLE.versetsJour, [l, c, v, t] = L[Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) % L.length]; /* change à minuit, heure du téléphone */
  return { l, c, v, t, ref: `${l === 'psautier' ? 'Psaume' : nomLivre(l)} ${c}, ${v}` }; };
/* méditation du jour terminée (dernier écran atteint) : gardé sur l'appareil, avec l'année ; le bouton de l'accueil est alors validé, et permet toujours de relire */
const medFaite = k => lire('prlFini', {})[k] === new Date().getFullYear();
/* accueil : une grande photo, qui change chaque jour (v/verset/, tirées de v/bible/partage/), le verset en blanc, et des boutons en verre */
const PHOTOS_VERSET = { nature: 5, mosaique: 5, liturgie: 4 }; /* une famille par jour, à tour de rôle ; les images sont numérotées dans chaque famille */
function blocVersetAccueil() {
  const x = versetJour(), d = dateVerset(), j = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), [fam, nb] = Object.entries(PHOTOS_VERSET)[j % 3], n = `${fam}-${Math.floor(j / 3) % nb + 1}`, fini = x.prologue && medFaite(x.prologue);
  const part = sv('<path d="M12 14.8V3.6M8.2 7.2L12 3.4l3.8 3.8"/><path d="M8.2 10.4h-.8a2.6 2.6 0 0 0-2.6 2.6v5a2.6 2.6 0 0 0 2.6 2.6h9.2a2.6 2.6 0 0 0 2.6-2.6v-5a2.6 2.6 0 0 0-2.6-2.6h-.8"/>', 20);
  const cop = `<i class="vj-cop" aria-hidden="true">${sv('<rect x="8.6" y="8.6" width="11.8" height="11.8" rx="3.4"/><path d="M15.4 5.4a2.9 2.9 0 0 0-2.8-1.8H6.8a3.2 3.2 0 0 0-3.2 3.2v5.8a2.9 2.9 0 0 0 1.8 2.8"/>', 20)}${sv('<path d="M5.5 12.6l4.3 4.3 8.9-9.2"/>', 20)}</i>`; /* deux carrés, puis une coche une fois copié */
  return `<div class="vp" data-photo="${n}"><img class="vp-i" src="v/verset/${n}.webp" alt="" decoding="async">
    <div class="vp-h"><small>Verset du jour</small><button data-act="vj-partager" aria-label="Partager le verset">${part}</button><button data-act="vj-copier" aria-label="Copier le verset">${cop}</button></div>
    <p class="${x.t.length > 130 ? 'vp-long' : x.t.length < 60 ? 'vp-court' : ''}">${esc(x.t)}</p><b>${esc(x.ref)}</b>
    ${x.prologue ? `<button class="vp-go${fini ? ' vj-fini' : ''}" data-go="prologue-${x.prologue}">${fini ? `<i aria-hidden="true">${sv('<path d="M5.5 12.6l4.3 4.3 8.9-9.2"/>', 18)}</i>` : ''}<span>${fini ? 'Méditation terminée' : 'Commencer à méditer'}</span></button>` : ''}</div>`;
}
/* Prologue du jour en story plein écran, en fil continu : chaque toucher ajoute la suite sous le texte déjà lu ; on remonte librement
   (toucher ramène alors à l'endroit où l'on en était) et les barres du haut ne comptent que ce qui a été dévoilé.
   #prologue-MM-JJ : couverture, verset, homélie, méditation point par point, prière, fin ; #prologue-MM-JJ-reflexion : la réflexion, au choix du lecteur. Images : v/prologue/. */
const phrasesPg = t => t.split(/(?<=[.!?…](?: »|”)?)\s+(?=[A-ZÀ-ÝŒ«“])/);
/* regroupe les phrases en écrans d'une longueur agréable ; une phrase trop longue est coupée à une ponctuation forte */
function ecransPg(paras, max = 210) {
  return paras.flatMap(p => {
    const L = [[]], long = e => e.join(' ').length;
    phrasesPg(p).flatMap(f => { if (f.length <= 300) return [f]; const m = f.split(/(?<=[;:])\s+/), R = []; m.forEach(x => { if (R.length && (R[R.length - 1] + x).length < 240) R[R.length - 1] += ' ' + x; else R.push(x); }); return R; })
      .forEach(f => { const e = L[L.length - 1]; if (e.length && long(e) + f.length > max) L.push([f]); else e.push(f); });
    if (L.length > 1 && long(L[L.length - 1]) < 60 && long(L[L.length - 2]) < 230) L[L.length - 2].push(...L.pop());
    return L;
  });
}
/* story en fil continu : un écran (bloc), un texte découpé en écrans (texte), puis la page entière (coqueStory) ; le mouvement est dans PAGES.prologue.apres */
const bloc = (chap, html, cl = '') => ({ chap, html, cl });
const texte = (chap, L) => L.map(e => bloc(chap, `<p class="prl-t">${e.map((f, i) => `<span style="--i:${i}">${riche(f)} </span>`).join('')}</p>`));
function coqueStory(C, img, ton, nom) {
  const chaps = [...new Set(C.map(c => c.chap))], titre = (c, i) => c.cl !== 'prl-couv' && (!i || c.cl === 'prl-titre' || C[i - 1].chap !== c.chap);
  return `<div class="prl" data-fixe data-ton="${ton}" data-chaps="${C.map(c => chaps.indexOf(c.chap)).join()}" style="--pt:${Math.min(1.25, Math.max(.9, etat.police / 18))}">
    <img class="prl-fond" src="${img}" alt=""><div class="prl-voile"></div>
    <div class="prl-fil" tabindex="0" aria-live="polite" aria-label="${esc(nom)}">${C.map((c, i) => `<section class="prl-c ${c.cl}${titre(c, i) ? ' prl-neuf' : ''}">${titre(c, i) ? `<h2>${c.chap}</h2>` : ''}${c.html}</section>`).join('')}</div>
    <div class="prl-tete"><div class="prl-barres">${chaps.map(() => '<i><b></b></i>').join('')}</div><button data-act="retour" aria-label="Fermer">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 20)}</button></div>
    <p class="prl-aide" aria-hidden="true">Toucher pour continuer</p><button class="prl-reprendre" data-prl="reprendre">Reprendre ${sv('<path d="M12 5v14M6 13l6 6 6-6"/>', 18)}</button>
  </div>`;
}
PAGES.prologue = { onglet: 'aujourdhui', haut: 'retour', plein: true, rendre(p) {
  const k = String(p || '').slice(0, 5), G = prologueDe(k), suite = String(p).endsWith('-reflexion');
  if (!G) return '<article class="pad be-page be-nt"><h1>Prologue d’Ohrid</h1><p class="be-dates">Pas de texte pour ce jour.</p></article>';
  const jours = Object.keys(window.PROLOGUE), n = jours.indexOf(k), date = q => `${+q.slice(3)} décembre`, ref = `${nomLivre(G.l)} ${G.c}, ${G.v}`, img = `v/prologue/${k}.webp?v=1`;
  const autres = `<div class="prl-jours">${jours[n - 1] ? `<button data-prl="prologue-${jours[n - 1]}">‹ ${date(jours[n - 1])}</button>` : '<i></i>'}${jours[n + 1] ? `<button data-prl="prologue-${jours[n + 1]}">${date(jours[n + 1])} ›</button>` : ''}</div>`; /* jours d'avant et d'après, à la fin des deux textes */
  const C = suite ? [...texte(ty(G.titre), ecransPg(G.reflexion)), bloc(ty(G.titre), '<div class="prl-bts"><button class="prl-bt prl-plein" data-act="retour">Revenir à l’accueil</button></div>' + autres)] : [
    bloc('Verset', `<div class="prl-ic"><img src="${img}" alt=""></div><div class="prl-bas"><small>${date(k)}</small><h1>Prologue d’Ohrid</h1><p class="prl-accroche">${ty(G.accroche)}</p><p class="prl-sous">${ty(G.sujet)}</p><p class="prl-geste">Toucher pour commencer</p></div>`, 'prl-couv'),
    bloc('Verset', `<p class="prl-t ${G.t.length < 60 ? 'prl-xxl' : 'prl-xl'}"><span>${cite(ty(G.t))}</span></p><p class="prl-ref">${esc(ref)}</p>`),
    ...texte('Homélie', ecransPg(G.homelie)),
    bloc('Méditation', `<p class="prl-t prl-l"><span>${ty(G.med[0])}</span></p>`),
    /* chaque point est présenté comme une question à méditer (« Comment… ? ») ; ceux qui n'en sont pas (« La pureté… ») finissent par un point */
    ...G.med[1].map((t, i) => bloc('Méditation', `<p class="prl-t prl-pt"><b>${i + 1}</b><span>${ty(t[0].toUpperCase() + t.slice(1).replace(/ ?[;.]$/, '') + (/^comment\b/.test(t) ? ' ?' : '.'))}</span></p>`)),
    bloc('Prière', `<p class="prl-t prl-l"><span>${ty(G.priere.replace(/ ?Amen\.$/, ''))}</span></p><div class="prl-bts"><button class="prl-bt prl-plein" data-prl="amen">Amen</button></div>`, 'prl-pri'),
    bloc('Prière', `<p class="prl-sur">À garder aujourd’hui</p><p class="prl-t prl-l"><span>${cite(ty(G.t))}</span></p><p class="prl-ref">${esc(ref)}</p><div class="prl-bts"><button class="prl-bt prl-plein prl-aussi" data-prl="prologue-${k}-reflexion"><small>Lire aussi</small>${ty(G.titre)}</button><button class="prl-bt" data-prl="partager">Partager le verset</button></div>
      ${autres}
      <p class="prl-src">Saint Nicolas Vélimirovitch, Prologue d’Ohrid, 1928. Traduction Doxologie, à relire sur le serbe.</p>`, 'prl-fin')];
  return coqueStory(C, img, tonDe(G.l), G.accroche);
}, apres(p) {
  const f = $('#surcouche .prl'); if (!f) return;
  const fil = $('.prl-fil', f), K = [...fil.children], ch = f.dataset.chaps.split(',').map(Number), cle = 'prl:' + p, doux = !matchMedia('(prefers-reduced-motion:reduce)').matches;
  const intro = route.nom === 'introduction'; /* introduction : longue, on garde l'endroit atteint sur l'appareil ; une fois finie, elle reprend au début */
  let i = Math.min(K.length - 1, (intro ? lire('introPos', {}) : etat.prl || {})[intro ? p : cle] || 0), auto = false; /* i : dernier bloc dévoilé ; auto : on avance même si l'on est remonté (« Amen ») */
  /* où s'arrêter : une nouvelle partie (verset, homélie, méditation, prière) commence seule, au quart de l'écran, le texte d'avant est sorti par le haut ;
     la suite s'ajoute dessous, puis la page monte pour garder le bas du dernier bloc aux trois quarts de l'écran, sans jamais cacher son début */
  const premier = K.map((e, j) => j && ch[j] === ch[j - 1] && !K[j - 1].classList.contains('prl-couv') ? 0 : 1); premier.forEach((v, j) => { if (v && j) K[j].classList.add('prl-part'); });
  const cible = () => { if (!i) return 0; const e = K[i], H = fil.clientHeight, d = K[premier.lastIndexOf(1, i)];
    return Math.max(0, Math.min(e.offsetTop - 96, Math.max(d === K[0] ? 0 : d.offsetTop - H * .25, e.offsetTop + e.offsetHeight - H * (i === K.length - 1 ? .96 : .74)))); };
  /* vide sous le texte : juste ce qu'il faut pour pouvoir s'arrêter là */
  const place = () => { const e = K[i], H = fil.clientHeight; f.style.setProperty('--quart', H * .25 + 'px'); f.style.setProperty('--vide', Math.ceil(cible() + H - e.offsetTop - e.offsetHeight) + 'px'); };
  const etatFil = () => { const loin = !auto && fil.scrollTop < cible() - 90; f.classList.toggle('prl-loin', loin); f.classList.toggle('prl-une', K[0].classList.contains('prl-couv') && (performance.now() < mi ? depart : fil.scrollTop) < fil.clientHeight * .5); return loin; };
  /* glissement : la page est tout de suite à sa place d'arrivée et c'est l'image du texte qui glisse jusque-là (transform, fluide même sur téléphone) ;
     on peut toucher ou défiler pendant ce temps : un nouveau toucher repart de l'endroit où l'on est */
  let mi = 0, depart = 0, G = []; /* depart : position de lecture au début du glissement, gardée jusqu'à mi (moitié du chemin) pour la couverture */
  const va = lisse => { const reste = G.length ? new DOMMatrix(getComputedStyle(K[0]).transform).m42 : 0; G.forEach(a => a.cancel()); G = []; auto = false;
    const y0 = fil.scrollTop - reste; place(); fil.scrollTop = cible(); const d = fil.scrollTop - y0; mi = 0;
    if (lisse && doux && Math.abs(d) > 2) { const T = Math.min(1500, 1050 + Math.abs(d) * .35); depart = y0; mi = performance.now() + T * .3;
      G = K.filter((e, j) => j <= i).map(e => e.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: T, easing: 'cubic-bezier(.33,.08,.14,1)' }));
      const moi = G; G[0].onfinish = () => { if (G === moi) G = []; }; setTimeout(etatFil, T * .3 + 20); }
    etatFil(); };
  const montre = () => { (etat.prl = etat.prl || {})[cle] = i; if (intro) ecrire('introPos', { ...lire('introPos', {}), [p]: i === K.length - 1 ? 0 : i }); else if (i === K.length - 1 && !String(p).endsWith('-reflexion') && !medFaite(p)) { ecrire('prlFini', { ...lire('prlFini', {}), [p]: new Date().getFullYear() }); etat.medVient = p === cleJour(new Date()); } K.forEach((e, j) => { e.classList.toggle('prl-vu', j <= i); e.classList.toggle('prl-der', j === i); });
    f.classList.toggle('prl-debut', i > 0 && i < 4 && i < K.length - 1);
    $$('.prl-barres b', f).forEach((b, c) => { const T = ch.filter(x => x === c).length, d = ch.indexOf(c); b.style.width = Math.max(0, Math.min(1, (i - d + 1) / T)) * 100 + '%'; }); };
  const suivant = () => { if (etatFil() || i >= K.length - 1) return va(true); i++; montre(); va(true); };
  fil.addEventListener('scroll', etatFil, { passive: true });
  f.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) { const a = b.dataset.prl || '';
      if (a === 'reprendre') va(true); else if (a === 'amen') { auto = true; suivant(); }
      else if (/^(prologue|introduction)-/.test(a)) { etat.prl[cle] = 0; etat.remplace = true; location.replace('#' + a); } /* remplace la page : la croix ramène à l'accueil */
      else if (a === 'partager') { const G = prologueDe(String(p).slice(0, 5)); feuillePartage({ l: G.l, t: G.t, ref: `${nomLivre(G.l)} ${G.c}, ${G.v}` }); }
      return; }
    if (!e.target.closest('.prl-tete') && (i < K.length - 1 || etatFil())) suivant();
  });
  f.addEventListener('keydown', e => { if (e.key === 'Escape') return $('.prl-tete button', f).click(); if (e.target.closest('button')) return; if (['ArrowRight', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); suivant(); } });
  f.classList.add('prl-sans'); montre(); va(false); requestAnimationFrame(() => f.classList.remove('prl-sans')); fil.focus({ preventScroll: true });
} };
/* « Introduction aux Écritures » en story : #introduction-ecritures (synopse attribuée à saint Jean Chrysostome), puis en complément
   #introduction-athanase. Icône : la Transfiguration, le Christ entre Moïse (la Loi) et Élie (les Prophètes) ; crédit dans v/bible/partage/credits.txt. Texte entier, un chapitre par paragraphe de la source ; les titres de chapitres sont de Doxologie. */
const INTROS = {
  ecritures: { cle: 'preface-chrysostome', chaps: ['Deux Testaments, un seul but', 'Les livres de l’histoire', 'D’Adam au peuple de Dieu', 'Histoire, sagesse et prophétie', 'En figures et en paroles', 'Le Nouveau Testament'] },
  athanase: { cle: 'preface-athanase', chaps: ['L’Ancien Testament', 'Le Nouveau Testament', 'Les colonnes de la foi', 'Avant d’ouvrir chaque livre'] }
};
PAGES.introduction = { onglet: 'bible', haut: 'retour', plein: true, rendre(p) {
  const N = INTROS[p] || INTROS.ecritures, T = ANC.textes[N.cle], img = 'v/bible/partage/transfiguration.webp', fin = N.chaps[N.chaps.length - 1];
  const C = [
    bloc(N.chaps[0], `<div class="prl-ic"><img src="${img}" alt=""></div><div class="prl-bas"><small>${p === 'athanase' ? 'En complément' : 'Avant de lire'}</small><h1>${ty(T.t)}</h1><p class="prl-sous">${ty(T.auteur)}</p><p class="prl-geste">Toucher pour commencer</p></div>`, 'prl-couv'),
    ...T.blocs.flatMap((b, i) => texte(N.chaps[i] || fin, ecransPg([b[1]], 400))),
    bloc(fin, `<div class="prl-bts">${p === 'athanase' ? '' : `<button class="prl-bt prl-plein prl-aussi" data-prl="introduction-athanase"><small>En complément</small>${ty(ANC.textes[INTROS.athanase.cle].auteur.replace(/^Synopse attribuée à s/, 'S'))}</button>`}<button class="prl-bt${p === 'athanase' ? ' prl-plein' : ''}" data-act="retour">Terminer</button></div>
      <p class="prl-src prl-notes">${(T.notes || []).map((n, i) => `${i + 1}. ${riche(n)}<br>`).join('')}Attribution traditionnelle : la critique moderne tient les deux synopses pour l’œuvre d’auteurs inconnus. Texte traduit de la version russe ; titres des parties : Doxologie. Icône : la Transfiguration, attribuée à Théophane le Grec, XVᵉ siècle.</p>`)];
  C[1].cl = 'prl-titre'; /* la couverture appartient à la première partie : son titre s'affiche sur l'écran suivant */
  return coqueStory(C, img, 'ocre', T.t);
}, apres(p) { PAGES.prologue.apres(p); } };
/* ---------- partager un verset en image : on glisse d'un fond à l'autre, catégorie et format au choix ----------
   L'image est dessinée sur l'appareil, rien n'est envoyé. Liste des fonds, réglages et crédits obligatoires : bible/partage-fonds.js. */
const TEINTES_PART = { ocre: '#8a4a08', vermillon: '#8f2415', vert: '#134f3f', prune: '#5c2041', bleu: '#22397a', olive: '#474c10', violet: '#482c74', grenat: '#761932', ardoise: '#3a4652', cyan: '#075763' };
/* couleurs proposées sous l'icône (« Texte dessous ») et pour les plaques des mosaïques ; « auto » : couleur du livre, ou celle prévue pour la mosaïque */
const COULEURS_PART = [['#101011', 'Noir'], ['#f5ecdc', 'Crème'], ['#ffffff', 'Blanc'], ['#761932', 'Grenat'], ['#22397a', 'Bleu'], ['#134f3f', 'Vert'], ['#474c10', 'Olive'], ['#8a4a08', 'Ocre'], ['#482c74', 'Violet'], ['#3a4652', 'Ardoise']];
/* vrai si la couleur est claire : le texte passe alors en noir */
const estClaire = h => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b > .18; };
const nomFond = c => c.id === 'nature' && anglais() ? 'Landscapes' : c.nom; /* « Nature » se traduit déjà par « Type » dans les filtres de la carte */
const catPart = k => BIBLE.fondsPartage.find(c => c.f.some(f => f[0] === k));
const fondPart = k => { const c = catPart(k); return c ? c.f.find(f => f[0] === k) : ['photo', 'Votre photo', { y: .5 }]; };
const imagePart = src => new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = src; });
/* découpe le texte en lignes, puis réduit la taille jusqu'à ce qu'il tienne dans la hauteur donnée */
function lignesPart(x, t, large, haut, max) {
  for (let T = max; ; T -= 4) {
    x.font = `500 ${T}px "Crimson Pro", Georgia, serif`;
    const L = []; let l = '';
    t.split(' ').forEach(m => { const e = l ? l + ' ' + m : m; if (l && x.measureText(e).width > large) { L.push(l); l = m; } else l = e; }); L.push(l);
    const h = T * 1.22;
    if (L.length * h <= haut) return { L, T, h };
    if (T <= 36) { const n = Math.floor(haut / h); return { L: [...L.slice(0, n - 1), L[n - 1].replace(/[\s,;:.]*$/, '') + '… »'], T, h }; }
  }
}
async function dessinerPart(o, fond, format, photo, style, teinte) {
  const r = { ...fondPart(fond)[2] }, choix = teinte && teinte !== 'auto' && ['icones', 'mosaiques', undefined].includes(catPart(fond)?.id) ? teinte : null;
  if (choix && r.plaque) { r.plaque = choix; r.clair = !estClaire(choix); }
  const mode = r.mode, W = 1080, H = format === 'story' ? 1920 : 1350, m = 96, livre = TEINTES_PART[tonDe(o.l)] || '#761932', couleur = fond === 'livre' ? livre : r.c;
  const [img, logo] = await Promise.all([couleur ? null : fond === 'photo' ? photo : imagePart(`v/bible/partage/${fond}.webp`), imagePart('v/logo-partage.webp'),
    document.fonts.load('500 80px "Crimson Pro"', 'aé«').catch(() => {}), document.fonts.load('600 36px Inter', 'aé').catch(() => {}), document.fonts.load('60px "dominican"', 'Doxologie').catch(() => {})]);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high';
  const story = format === 'story', bas = story ? 230 : 84, texte = cite(o.t).replace(/« /g, '«\u00a0').replace(/ ([»;:!?])/g, '\u00a0$1');
  const couvre = (i, X, Y, w, h, px = .5, py = .5) => { const k = Math.max(w / i.width, h / i.height); x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.drawImage(i, X + (w - i.width * k) * px, Y + (h - i.height * k) * py, i.width * k, i.height * k); x.restore(); };
  /* fond flou : l'image réduite puis agrandie par étapes (le filtre « blur » n'existe pas sur iPhone) */
  const floute = () => { let t = img; for (const n of [240, 60, 14, 28, 56, 112, 224, 448]) { const q = document.createElement('canvas'); q.width = n; q.height = Math.round(n * H / W); const y = q.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(t, 0, 0, q.width, q.height); t = q; } return t; };
  x.textBaseline = 'alphabetic';
  /* logo suivi du nom en police Dominican, comme en haut de l'app ; le « D » est centré sur la hauteur du logo ; renvoie la largeur totale */
  const signe = (X, Y, t, ecrit) => { x.font = `${Math.round(t * .94)}px "dominican", Georgia, serif`; const d = x.measureText('D'), l = t * 1.24 + x.measureText('Doxologie').width; if (ecrit) { x.drawImage(logo, X, Y, t, t); x.fillText('Doxologie', X + t * 1.24, Y + (t + d.actualBoundingBoxAscent - d.actualBoundingBoxDescent) / 2); } return l; };
  if (mode === 'page' || mode === 'cadre' || mode === 'plaque') {      /* texte centré : verset, référence, logo */
    let z = [W * .13, story ? 270 : 110, W * .87, H - (story ? 270 : 110)], max = 84;
    if (mode === 'cadre') {
      couvre(floute(), 0, 0, W, H);
      x.fillStyle = 'rgba(20,14,8,.28)'; x.fillRect(0, 0, W, H);
      const k = Math.min(W * .92 / img.width, H * .93 / img.height), w = img.width * k, h = img.height * k, X = (W - w) / 2, Y = (H - h) / 2;
      x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 60; x.shadowOffsetY = 24; x.drawImage(img, X, Y, w, h); x.restore();
      z = [X + w * r.zone[0], Y + h * r.zone[1], X + w * r.zone[2], Y + h * r.zone[3]]; max = 68;
    } else { couvre(img, 0, 0, W, H, r.x, r.y); if (r.voile) { x.fillStyle = `rgba(10,6,4,${r.voile})`; x.fillRect(0, 0, W, H); } }
    if (mode === 'plaque') { z = [170, story ? 400 : 190, W - 170, H - (story ? 400 : 190)]; max = 72; }
    const suite = r.credit ? 226 : 190, { L, T, h } = lignesPart(x, texte, z[2] - z[0], z[3] - z[1] - suite, max), ht = L.length * h, haut = ht + suite, cx = (z[0] + z[2]) / 2, y0 = (z[1] + z[3] - haut) / 2;
    if (mode === 'plaque') {
      const p = [92, y0 - 84, W - 184, haut + 168]; x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 60; x.shadowOffsetY = 20; x.fillStyle = r.plaque; x.fillRect(...p); x.restore();
      x.strokeStyle = r.clair ? 'rgba(226,193,118,.9)' : 'rgba(120,90,40,.7)'; x.lineWidth = 3; x.strokeRect(p[0] + 20, p[1] + 20, p[2] - 40, p[3] - 40);
    }
    x.fillStyle = r.clair ? '#fff' : '#17120d'; x.textAlign = 'center'; x.font = `500 ${T}px "Crimson Pro", Georgia, serif`;
    L.forEach((l, i) => x.fillText(l, cx, y0 + T * .9 + i * h));
    x.font = '600 34px Inter, system-ui, sans-serif'; x.globalAlpha = .8; x.fillText(o.ref, cx, y0 + ht + 62); x.globalAlpha = 1;
    x.textAlign = 'left'; signe(cx - signe(0, 0, 60) / 2, y0 + ht + 128, 60, true);
    if (r.credit) { x.textAlign = 'center'; x.font = '500 22px Inter, system-ui, sans-serif'; x.globalAlpha = .75; x.fillText(r.credit, cx, y0 + ht + 226); x.globalAlpha = 1; x.textAlign = 'left'; }
    return c;
  }
  const plein = !!img && (mode === 'photo' || (style === 'degrade' && !r.bande)), aplat = couleur || choix || r.bande || livre;
  x.fillStyle = aplat; x.fillRect(0, 0, W, H);
  if (img) {                                                         /* « Texte dessous » et « Dégradé noir » : verset, référence et logo centrés */
    const cx = W / 2, encre = !plein && estClaire(aplat) ? '#141414' : '#fff', cote = plein ? 92 : 84;
    const { L: L0, T, h } = lignesPart(x, texte, W - 2 * cote, H * (story ? .3 : .27), story ? 76 : 64);
    /* lignes de longueurs proches : on resserre tant que le nombre de lignes ne change pas */
    let L = L0; if (T > 36) for (let w = W - 2 * cote - 20; w > 420; w -= 20) { const E = []; let l = ''; texte.split(' ').forEach(m => { const e = l ? l + ' ' + m : m; if (l && x.measureText(e).width > w) { E.push(l); l = m; } else l = e; }); E.push(l); if (E.length > L0.length) break; L = E; }
    const htxt = L.length * h, sous = 72 + 74 + 60 + (r.credit ? 54 : 0), nat = img.naturalHeight / img.naturalWidth;   /* sous le verset : référence, logo, crédit */
    let y0;
    if (!plein) {                                                    /* l'icône entière, posée comme un tableau sur la couleur */
      let g = x.createRadialGradient(cx, H * .3, 0, cx, H * .3, H * .75); g.addColorStop(0, `rgba(255,255,255,${encre === '#fff' ? .13 : .35})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      g = x.createLinearGradient(0, H * .5, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${encre === '#fff' ? .2 : .05})`); x.fillStyle = g; x.fillRect(0, H * .5, W, H * .5);
      const haut = story ? 150 : 64, fin = H - (story ? 190 : 64), ecart = story ? 76 : 52, hi = Math.min((W - 2 * 72) * nat, fin - haut - ecart - htxt - sous), wi = hi / nat, X = (W - wi) / 2, Y = (haut + fin - hi - ecart - htxt - sous) / 2;
      x.save(); x.shadowColor = `rgba(0,0,0,${encre === '#fff' ? .5 : .28})`; x.shadowBlur = 70; x.shadowOffsetY = 28; x.drawImage(img, X, Y, wi, hi); x.restore();
      y0 = Y + hi + ecart;
    } else {                                                         /* l'image occupe tout, le noir monte en douceur sous le verset */
      y0 = H - (story ? 200 : 64) - sous - htxt;
      const large = !mode && fond !== 'photo' && W * nat < y0 * .8, plat = Math.round(W * nat), entier = mode === 'photo' || fond === 'photo', monte = !entier && plat > y0 + 150 ? Math.round((plat - y0 - 150) * (r.y || 0)) : 0, hi = entier ? H : monte ? Math.min(H, plat - monte) : Math.min(H, Math.max(plat, Math.round(H * .74), Math.round(y0 + 200))); /* monte : une icône haute est remontée, les personnages restent au-dessus du verset */
      x.fillStyle = '#080605'; x.fillRect(0, 0, W, H);
      if (large) { couvre(floute(), 0, 0, W, H); x.fillStyle = 'rgba(8,6,5,.45)'; x.fillRect(0, 0, W, H); couvre(img, 0, (y0 - plat) / 2, W, plat); } /* image en largeur : entière, sur son propre flou */
      else if (monte) x.drawImage(img, 0, -monte, W, plat);
      else couvre(img, 0, 0, W, hi, r.x, r.y || 0);
      const d = large ? (y0 + plat) / 2 : Math.max(0, y0 - 460), g = x.createLinearGradient(0, d, 0, H), k = (y0 + 40 - d) / (H - d), fin = large || hi >= H ? .96 : 1;
      for (let i = 0; i <= 12; i++) { const t = i / 12; g.addColorStop(t * k, `rgba(8,6,5,${(.86 * t * t * (3 - 2 * t)).toFixed(3)})`); }
      if (hi < H && !large) g.addColorStop(Math.max(k + .01, Math.min(1, (hi - 4 - d) / (H - d))), 'rgb(8,6,5)');
      g.addColorStop(1, `rgba(8,6,5,${fin})`); x.fillStyle = g; x.fillRect(0, d, W, H - d);
    }
    x.fillStyle = encre; x.textAlign = 'center'; x.font = `500 ${T}px "Crimson Pro", Georgia, serif`;
    L.forEach((l, i) => x.fillText(l, cx, y0 + T * .9 + i * h));
    x.font = '600 34px Inter, system-ui, sans-serif'; x.globalAlpha = .78; x.fillText(o.ref, cx, y0 + htxt + 58); x.globalAlpha = 1;
    x.textAlign = 'left'; signe(cx - signe(0, 0, 60) / 2, y0 + htxt + 146, 60, true);
    if (r.credit) { x.textAlign = 'center'; x.font = '500 22px Inter, system-ui, sans-serif'; x.globalAlpha = .7; x.fillText(r.credit, cx, y0 + htxt + 252); x.globalAlpha = 1; x.textAlign = 'left'; }
    return c;
  }
  /* couleur unie : verset, référence et logo à gauche */
  const pied = H - bas, yRef = pied - 166, { L, T, h } = lignesPart(x, texte, W - 2 * m, yRef - 110 - (story ? 300 : m), 92);
  const htxt = L.length * h, y0 = ((story ? 300 : m) + yRef - 70 - htxt) / 2;
  x.fillStyle = !plein && estClaire(aplat) ? '#141414' : '#fff'; x.font = `500 ${T}px "Crimson Pro", Georgia, serif`;
  L.forEach((l, i) => x.fillText(l, m, y0 + T * .9 + i * h));
  x.font = '600 38px Inter, system-ui, sans-serif'; x.globalAlpha = .82; x.fillText(o.ref, m, y0 + htxt + 78); x.globalAlpha = 1;
  signe(m, pied - 72, 72, true);
  return c;
}
function feuillePartage(o) {
  o = { ...o, ref: enLangue(o.ref) };
  let fond = lire('fondPartage', 'livre'), format = lire('formatPartage', 'story'), style = lire('stylePartage', 'dessous'), teinte = lire('teintePartage', 'auto'), tour = 0, liste = [], i = 0;
  if (!catPart(fond)) fond = 'livre'; /* fond retiré depuis */
  let cat = catPart(fond).id; const faites = new Map(), places = {};      /* images déjà fabriquées ; dernière place dans chaque catégorie */
  pageBible(`${teteFeuille('Verset', 'Partager', '')}
    <div class="pt-vue" data-glisse></div><p class="pt-nom" aria-live="polite"></p>
    <div class="seg pt-seg pt-style"><button data-style="dessous">Texte dessous</button><button data-style="degrade">Dégradé noir</button></div>
    <div class="pt-teintes" data-glisse><button data-teinte="auto" aria-label="Couleur d’origine" title="Couleur d’origine"></button>${COULEURS_PART.map(([c, n]) => `<button data-teinte="${c}" aria-label="${n}" title="${n}" style="background:${c}"></button>`).join('')}<label class="pt-libre" aria-label="Choisir une autre couleur" title="Autre couleur"><input type="color" value="${teinte === 'auto' ? '#761932' : teinte}"></label></div>
    <label class="pt-format pt-fond"><span>Fond</span><b></b>${sv('<path d="M8 10l4-4 4 4M8 14l4 4 4-4"/>', 18)}<select aria-label="Fond de l’image">${BIBLE.fondsPartage.map(c => `<option value="${c.id}">${nomFond(c)}</option>`).join('')}</select></label>
    <label class="pt-format pt-taille"><span>Format</span><b></b>${sv('<path d="M8 10l4-4 4 4M8 14l4 4 4-4"/>', 18)}<select aria-label="Format de l’image"><option value="story">9:16</option><option value="post">4:5</option></select></label>
    <div class="pt-b"><button class="pt-go" data-pt="partager" disabled>${I.partage}Partager</button><button data-pt="enregistrer" disabled>Enregistrer</button></div>`, f => {
    f.classList.add('feuille-partage');
    const vue = $('.pt-vue', f), btn = $$('[data-pt]', f), cle = k => [k, format, style, teinte].join('|');
    const nom = () => `Doxologie - ${o.ref.replace(/[^\wÀ-ÿ -]+/g, '')}.jpg`;
    const fabrique = async k => {
      const q = cle(k); if (faites.has(q)) return faites.get(q);
      const z = await dessinerPart(o, k, format, null, style, teinte);
      /* le fichier est fabriqué d'un seul coup (toDataURL) et c'est lui qu'on montre : avec toBlob, certains navigateurs inversaient le rouge et le bleu dans l'aperçu */
      const B = atob(z.toDataURL('image/jpeg', .92).split(',')[1]), T = new Uint8Array(B.length); for (let n = 0; n < B.length; n++) T[n] = B.charCodeAt(n);
      const blob = new Blob([T], { type: 'image/jpeg' }), v = { blob, url: URL.createObjectURL(blob) }; faites.set(q, v); return v;
    };
    /* fabrique l'image au centre, puis ses voisines ; les plus lointaines sont oubliées pour ménager la mémoire du téléphone */
    const dessine = async () => {
      const n = ++tour, pret = faites.has(cle(liste[i])); btn.forEach(b => { b.disabled = !pret; });
      for (const j of [i, i + 1, i - 1, i + 2, i - 2]) {
        if (!liste[j]) continue;
        try { const v = await fabrique(liste[j]); if (n !== tour || !f.isConnected) return; const e = vue.children[j].firstChild; if (e.getAttribute('src') !== v.url) e.src = v.url; if (j === i) btn.forEach(b => { b.disabled = false; }); }
        catch (e) { if (n !== tour) return; if (j === i) dire('Image indisponible, choisissez un autre fond'); }
      }
      const garde = new Set(liste.slice(Math.max(0, i - 4), i + 5).map(cle));
      faites.forEach((v, q) => { if (garde.has(q)) return; URL.revokeObjectURL(v.url); faites.delete(q); const j = liste.findIndex(k => cle(k) === q); if (j >= 0) vue.children[j].firstChild.removeAttribute('src'); });
    };
    const marque = () => { fond = liste[i]; places[cat] = i; ecrire('fondPartage', fond); [...vue.children].forEach((e, j) => e.classList.toggle('on', j === i)); const q = fondPart(fond)[2]; $('[data-teinte="auto"]', f).style.background = q.bande || q.plaque || TEINTES_PART[tonDe(o.l)] || '#761932'; $('.pt-nom', f).textContent = fondPart(fond)[1] + (liste.length > 1 ? ` · ${i + 1} / ${liste.length}` : ''); };
    const peint = () => { $$('[data-teinte]', f).forEach(b => b.setAttribute('aria-pressed', b.dataset.teinte === teinte)); $('.pt-libre', f).classList.toggle('on', teinte !== 'auto' && !COULEURS_PART.some(c => c[0] === teinte)); };
    const colore = c => { teinte = c; ecrire('teintePartage', c); peint(); dessine(); };
    const pas = () => vue.children.length > 1 ? vue.children[1].offsetLeft - vue.children[0].offsetLeft : 1;
    const monte = () => {                                                /* (re)construit la rangée d'images de la catégorie */
      liste = BIBLE.fondsPartage.find(c => c.id === cat).f.map(x => x[0]); i = Math.max(0, liste.indexOf(fond));
      $('.pt-fond select', f).value = cat; $('.pt-fond b', f).textContent = nomFond(catPart(fond));
      $('.pt-taille select', f).value = format; $('.pt-taille b', f).textContent = format === 'story' ? '9:16' : '4:5'; $$('[data-style]', f).forEach(b => b.setAttribute('aria-pressed', b.dataset.style === style));
      const s = cat !== 'icones'; $('.pt-style', f).hidden = s; const t = cat === 'mosaiques' || (!s && style === 'dessous'); $('.pt-teintes', f).hidden = !t; vue.className = `pt-vue ${format}${s ? ' haute' : ''}${t ? ' teintes' : ''}`; peint();
      vue.innerHTML = liste.map((k, j) => `<button data-n="${j}" aria-label="${esc(fondPart(k)[1])}"><img alt=""></button>`).join('');
      marque(); vue.scrollLeft = i * pas(); dessine();
    };
    let att = 0;
    vue.addEventListener('scroll', () => { const j = Math.max(0, Math.min(liste.length - 1, Math.round(vue.scrollLeft / pas()))); if (j !== i) { i = j; tour++; btn.forEach(b => { b.disabled = true; }); marque(); clearTimeout(att); att = setTimeout(dessine, 90); } }, { passive: true });
    const enregistre = b => { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = nom(); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000); dire('Image enregistrée'); };
    f.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.n) vue.scrollTo({ left: b.dataset.n * pas(), behavior: 'smooth' });
      else if (b.dataset.teinte) colore(b.dataset.teinte);
      else if (b.dataset.style) { style = b.dataset.style; ecrire('stylePartage', style); monte(); }
      else if (b.dataset.pt) {
        const v = faites.get(cle(fond)); if (!v) return; if (b.dataset.pt === 'enregistrer') return enregistre(v.blob);
        const F = [new File([v.blob], nom(), { type: 'image/jpeg' })]; if (navigator.canShare?.({ files: F })) navigator.share({ files: F }).catch(() => {}); else enregistre(v.blob);
      }
    });
    $('.pt-fond select', f).addEventListener('change', e => { cat = e.target.value; fond = BIBLE.fondsPartage.find(c => c.id === cat).f[places[cat] || 0][0]; monte(); });
    $('.pt-taille select', f).addEventListener('change', e => { format = e.target.value; ecrire('formatPartage', format); monte(); });
    let attT = 0; $('.pt-libre input', f).addEventListener('input', e => { const c = e.target.value; clearTimeout(attT); attT = setTimeout(() => colore(c), 160); });
    monte();
  });
}
const BLOCS_ACC = [['verset', 'Verset du jour'], ['cal', 'Prochaine fête'], ['fetes', 'Fêtés ce jour'], ['priere', 'Prière de l’heure'], ['radio', 'Radio'], ['lectures', 'Lectures du jour'], ['videos', 'Nos vidéos'], ['carte', 'Églises et reliques'], ['saints', 'Vies des saints'], ['gaules', 'Saints des Gaules']];
const ACC_DEFAUT = ['verset', 'cal', 'fetes', 'radio', 'lectures', 'priere', 'gaules', 'videos'];
/* blocs toujours présents sur l'accueil : on peut les déplacer, pas les retirer */
const ACC_FIXES = ['fetes', 'lectures'];
const ordreAcc = () => {
  const s = lire('accueil', null); 
  /* accueil jamais personnalisé : l'ordre par défaut est à jour, les ajustements ci-dessous n'auront pas à passer plus tard sur ses propres choix */
  if (!Array.isArray(s)) { ['accGaules', 'accVerset', 'accRadio', 'accFetes', 'accSaints', 'accVersetHaut', 'accRadioSaints'].forEach(k => { if (!lire(k, false)) ecrire(k, true); }); return ACC_DEFAUT.slice(); }
  const o = s.filter(k => BLOCS_ACC.some(b => b[0] === k));
  ACC_FIXES.forEach(k => { if (!o.includes(k)) o.push(k); });
  /* nouveau bloc « Saints des Gaules » : ajouté une fois (après les lectures) pour ceux qui avaient déjà personnalisé l'accueil */
  if (!lire('accGaules', false)) { ecrire('accGaules', true); if (!o.includes('gaules')) { const i = o.indexOf('lectures'); o.splice(i < 0 ? o.length : i + 1, 0, 'gaules'); ecrire('accueil', o); } }
  /* verset du jour : ajouté une fois, juste au-dessus de la prochaine fête, pour ceux qui avaient déjà personnalisé l'accueil */
  if (!lire('accVerset', false)) { ecrire('accVerset', true); if (!o.includes('verset')) { o.splice(Math.max(0, o.indexOf('cal')), 0, 'verset'); ecrire('accueil', o); } }
  /* la radio passe juste après les lectures du jour (une fois, pour ceux qui avaient déjà personnalisé l'accueil) */
  if (!lire('accRadio', false)) { ecrire('accRadio', true); const r = o.indexOf('radio'), l = o.indexOf('lectures'); if (r >= 0 && l >= 0 && r !== l + 1) { o.splice(r, 1); o.splice(o.indexOf('lectures') + 1, 0, 'radio'); ecrire('accueil', o); } }
  /* lectures avant la prière (une fois, pour ceux qui avaient déjà personnalisé l'accueil) */
  if (!lire('accFetes', false)) { ecrire('accFetes', true); const avant = (k, r) => { const a = o.indexOf(k), b = o.indexOf(r); if (a > b && b >= 0) { o.splice(a, 1); o.splice(b, 0, k); } }; avant('lectures', 'priere'); ecrire('accueil', o); }
  /* « Fêtés ce jour » juste sous « Prochaine fête » (une fois, de même) */
  if (!lire('accSaints', false)) { ecrire('accSaints', true); if (o.includes('cal')) { o.splice(o.indexOf('fetes'), 1); o.splice(o.indexOf('cal') + 1, 0, 'fetes'); ecrire('accueil', o); } }
  /* verset du jour, prochaine fête, puis saints du jour (une fois, de même) */
  if (!lire('accVersetHaut', false)) { ecrire('accVersetHaut', true); const c = o.indexOf('cal'), v = o.indexOf('verset'); if (c >= 0 && v > c) { o[c] = 'verset'; o[v] = 'cal'; ecrire('accueil', o); } }
  /* la radio, devenue compacte, passe juste sous « Fêtés ce jour » (une fois, de même) */
  if (!lire('accRadioSaints', false)) { ecrire('accRadioSaints', true); if (o.includes('radio')) { o.splice(o.indexOf('radio'), 1); o.splice(o.indexOf('fetes') + 1, 0, 'radio'); ecrire('accueil', o); } }
  return o; };
function blocsAccueil(B) { return ordreAcc().map(k => B[k] ? B[k]() : '').join('\n'); }
function listePerso() {
  const o = ordreAcc(), nom = k => BLOCS_ACC.find(b => b[0] === k)[1];
  const fl = d => sv(d, 16);
  const vis = o.map(k => `<div class="pa-l" data-k="${k}">
      ${ACC_FIXES.includes(k) ? `<span class="pa-b pa-fixe" aria-label="Bloc toujours affiché" title="Toujours affiché">${fl('<rect x="6" y="10.5" width="12" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/>')}</span>` : `<button class="pa-b pa-moins" data-act="acc-retirer-${k}" aria-label="Retirer">${fl('<path d="M6 12h12"/>')}</button>`}
      <span class="pa-n">${nom(k)}</span>
      <span class="pa-grip" aria-label="Glisser pour déplacer">${fl('<path d="M5 8h14M5 12h14M5 16h14"/>')}</span></div>`).join('');
  const caches = BLOCS_ACC.filter(b => !o.includes(b[0]));
  return `<p class="pa-h">Sur l’accueil</p><div class="pa-g pa-vis">${vis || '<p class="pa-vide">Aucun bloc : ajoutez-en ci-dessous.</p>'}</div>
    ${caches.length ? `<p class="pa-h">À ajouter</p><div class="pa-g">${caches.map(([k, n]) => `<button class="pa-l pa-ajout" data-k="${k}" data-act="acc-ajout-${k}"><span class="pa-b pa-plus">${fl('<path d="M12 6v12M6 12h12"/>')}</span><span class="pa-n">${n}</span></button>`).join('')}</div>` : ''}`;
}
/* la liste change en douceur : chaque bloc glisse de son ancienne place à la nouvelle */
function flipPerso(change) {
  const l = $('#fe .pa-liste'); if (!l) return change();
  const avant = {}; l.querySelectorAll('[data-k]').forEach(x => { avant[x.dataset.k] = x.getBoundingClientRect().top; });
  change();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  l.querySelectorAll('[data-k]').forEach(x => {
    const a = avant[x.dataset.k], d = a == null ? null : a - x.getBoundingClientRect().top;
    if (d == null) x.animate([{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.2,1.3,.4,1)' });
    else if (Math.abs(d) > 1) x.animate([{ transform: `translateY(${d}px) scale(1.02)`, zIndex: 2 }, { transform: 'none', zIndex: 2 }], { duration: Math.min(560, 300 + Math.abs(d) * .4), easing: 'cubic-bezier(.2,.9,.25,1.08)' });
  });
}
/* glisser un bloc avec le doigt (par sa poignée) */
document.addEventListener('pointerdown', e => {
  const h = e.target.closest('#fe .pa-grip'); if (!h) return;
  e.preventDefault();
  const row = h.closest('.pa-l'), rows = [...row.parentElement.querySelectorAll('.pa-l[data-k]')], i0 = rows.indexOf(row);
  const pas = row.getBoundingClientRect().height, y0 = e.clientY; let cible = i0;
  try { navigator.vibrate?.(8); } catch (_) {}
  row.classList.add('pa-tire'); rows.forEach(r => { if (r !== row) r.style.transition = 'transform .24s cubic-bezier(.2,.8,.3,1)'; });
  const bouge = ev => {
    const dy = Math.max(-i0 * pas - 8, Math.min((rows.length - 1 - i0) * pas + 8, ev.clientY - y0));
    row.style.transform = `translateY(${dy}px) scale(1.035)`;
    const n = Math.max(0, Math.min(rows.length - 1, i0 + Math.round(dy / pas)));
    if (n !== cible) { cible = n; try { navigator.vibrate?.(4); } catch (_) {} }
    rows.forEach((r, k) => { if (r === row) return; const t = k > i0 && k <= cible ? -pas : k < i0 && k >= cible ? pas : 0; r.style.transform = t ? `translateY(${t}px)` : ''; });
  };
  const fin = () => {
    removeEventListener('pointermove', bouge); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin);
    row.style.transition = 'transform .22s cubic-bezier(.2,.9,.3,1.1)'; row.style.transform = `translateY(${(cible - i0) * pas}px)`;
    setTimeout(() => {
      if (cible !== i0) { const o = ordreAcc(), [k] = o.splice(i0, 1); o.splice(cible, 0, k); ecrire('accueil', o); $('#fe .pa-liste').innerHTML = listePerso(); fondPerso(); }
      else { rows.forEach(r => { r.style.transition = ''; r.style.transform = ''; }); row.classList.remove('pa-tire'); }
    }, 220);
  };
  addEventListener('pointermove', bouge); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
}, true);
function fondPerso() { const y = defile.scrollTop; rendre(); defile.scrollTop = y; }
function feuillePerso() {
  feuille(teteFeuille('Accueil', 'Personnaliser', 'l’accueil') + `<p class="feuille-txt pa-intro">Faites glisser un bloc pour le déplacer, retirez ceux dont vous n’avez pas besoin, ajoutez-en d’autres.</p>
    <div class="pa-liste">${listePerso()}</div>
    <button class="pa-raz" data-act="acc-raz">Rétablir l’accueil d’origine</button>
    <button class="sig-envoyer" data-ferme>Terminé</button>`);
}
function majPerso(o) {
  flipPerso(() => {
    if (o) ecrire('accueil', o); else { try { localStorage.removeItem('dx2-accueil'); } catch (e) {} }
    const l = $('#fe .pa-liste'); if (l) l.innerHTML = listePerso();
  });
  fondPerso();
}
/* explication courte de chaque fête (paragraphe déroulant) */
const FETES_TXT = {
  '2026-11-21': 'Vers l’âge de trois ans, la Vierge Marie est conduite par ses parents, Joachim et Anne, au Temple de Jérusalem pour y être consacrée à Dieu. Elle y grandit dans la prière jusqu’à ses fiançailles avec Joseph. L’Église voit en elle le vrai Temple, qui accueillera le Christ.',
  '2026-12-25': 'Le Fils de Dieu naît de la Vierge Marie à Bethléem : Dieu se fait homme pour que l’homme soit uni à Dieu. Les bergers et les mages viennent l’adorer. La fête est préparée par le carême de la Nativité.',
  '2027-01-06': 'Le Christ est baptisé dans le Jourdain par saint Jean-Baptiste. La Trinité se manifeste : la voix du Père se fait entendre, l’Esprit descend comme une colombe. Ce jour-là, l’Église bénit solennellement les eaux.',
  '2027-02-02': 'Quarante jours après sa naissance, Jésus est présenté au Temple par Marie et Joseph. Le vieillard Syméon le reçoit dans ses bras et reconnaît en lui le Sauveur ; la prophétesse Anne l’annonce à tous.',
  '2026-09-08': 'Naissance de la Vierge Marie, fille de Joachim et Anne, restés longtemps sans enfant. C’est la première grande fête de l’année liturgique, qui commence le 1ᵉʳ septembre : l’aube du salut.',
  '2026-09-14': 'L’Église rappelle la découverte de la Croix du Christ à Jérusalem par sainte Hélène, au IVᵉ siècle, et son élévation devant le peuple. La Croix, instrument de mort, devient signe de victoire. C’est un jour de jeûne.',
};
/* heure d'une notification choisie (roue de l'iPhone) : enregistrée, et la carte « À cette heure » suit */
document.addEventListener('change', e => {
  const k = e.target.dataset && e.target.dataset.heure; if (!k || !e.target.value) return;
  etat.heures[k] = e.target.value; ecrire('heures', etat.heures);
  const l = e.target.nextElementSibling; if (l) l.textContent = e.target.value.replace(/^0/, '').replace(':', ' h ');
  if (k === 'matin' || k === 'soir') dire(soir() ? 'Prière du soir affichée en ce moment' : 'Prière du matin affichée en ce moment');
});
document.addEventListener('change', e => {
  const s = e.target.closest('select[data-menu]'); if (!s) return;
  if (s.dataset.menu === 'debut') { debutJour = s.value === 'vepres' ? 'vepres' : 'minuit'; ecrire('debutJour', debutJour); veilleMinuit(); return; }
  if (s.dataset.menu === 'semaine') { etat.semaine = s.value === 'dimanche' ? 'dimanche' : 'lundi'; ecrire('semaine', etat.semaine); return; }
  action(s.dataset.menu + '-' + s.value, s);
});
/* déroulants (<details>) : ouverture et fermeture en douceur.
   On anime un conteneur ordinaire (.dt-corps, toujours en overflow:hidden) plutôt que le <details> lui-même :
   aucune mise en page ne change à la fin, donc pas de saut (notamment sur Safari). */
document.addEventListener('click', e => {
  const s = e.target.closest('details > summary'); if (!s) return;
  const d = s.parentElement, c = d.querySelector(':scope > .dt-corps'); if (!c) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  e.preventDefault();
  const ouvrir = !d.classList.contains('ouvert');
  const hAct = d.open ? c.getBoundingClientRect().height : 0;
  c.getAnimations().forEach(a => a.cancel()); [...c.children].forEach(x => x.getAnimations().forEach(a => a.cancel()));
  d._anim = null;
  if (ouvrir) d.open = true;
  const hFin = ouvrir ? c.getBoundingClientRect().height : 0, hDep = hAct;
  d.classList.toggle('ouvert', ouvrir);
  const an = c.animate([{ height: hDep + 'px' }, { height: hFin + 'px' }], { duration: ouvrir ? 560 : 400, easing: 'cubic-bezier(.25,.8,.25,1)', fill: 'forwards' });
  [...c.children].forEach(x => x.animate(ouvrir ? [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 1 }, { opacity: 0 }], { duration: ouvrir ? 460 : 220, delay: ouvrir ? 120 : 0, easing: 'ease-out', fill: 'both' }));
  d._anim = an;
  an.onfinish = () => { if (d._anim !== an) return; if (!ouvrir) d.open = false; c.getAnimations().forEach(a => a.cancel()); [...c.children].forEach(x => x.getAnimations().forEach(a => a.cancel())); d._anim = null; };
});
const expFete = (iso, cls = '') => FETES_TXT[iso] ? `<details class="fete-exp ${cls}"><summary><span>Comprendre la fête</span>${sv('<path d="M6 9l6 6 6-6"/>', 14)}</summary><div class="dt-corps"><p>${FETES_TXT[iso]}</p></div></details>` : '';
const FETES = { '2026-11-21': 'Entrée au Temple de la Très Sainte Mère de Dieu', '2026-12-25': 'Nativité de notre Seigneur Jésus-Christ', '2027-01-06': 'Théophanie de notre Seigneur', '2027-02-02': 'Sainte Rencontre du Seigneur', '2026-09-08': 'Nativité de la Très Sainte Mère de Dieu', '2026-09-14': 'Exaltation de la Sainte Croix' };
function jeune(d) {
  const iso = isoDe(d), m = d.getMonth() + 1, j = d.getDate();
  if ((m === 11 && j >= 15) || (m === 12 && j <= 24)) return true;
  if ((m === 12 && j >= 25) || (m === 1 && j <= 4)) return false;
  if (iso === '2027-01-05') return true;
  return d.getDay() === 3 || d.getDay() === 5;
}
/* calendrier : le contenu qui change (grille, fiche, listes) apparaît en fondu */
function fonduCal(seulement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$(seulement || '#defile .cal-grille, #defile .cal-mois, #defile .cal-fiche, #defile .cal-liste, #defile .cal-cars').forEach(e => e.animate([{ opacity: seulement ? .25 : 0, transform: seulement ? 'translateY(4px)' : 'none' }, { opacity: 1, transform: 'none' }], { duration: seulement ? 320 : 260, easing: 'ease-out' }));
}
/* carêmes selon le calendrier choisi (dates civiles) : [nom, période, début, fin] */
function listeCaremes() { return etat.calendrier === 'julien'
    ? [['Carême de la Nativité', 'du 28 novembre 2026 au 6 janvier 2027', '2026-11-28', '2027-01-06'], ['Grand Carême', 'du 15 mars au 1ᵉʳ mai 2027', '2027-03-15', '2027-05-01'], ['Jeûne des Apôtres', 'du 28 juin au 11 juillet 2027', '2027-06-28', '2027-07-11'], ['Jeûne de la Dormition', 'du 14 au 27 août 2027', '2027-08-14', '2027-08-27']]
    : [['Carême de la Nativité', 'du 15 novembre au 24 décembre 2026', '2026-11-15', '2026-12-24'], ['Grand Carême', 'du 15 mars au 1ᵉʳ mai 2027', '2027-03-15', '2027-05-01'], ['Jeûne des Apôtres', 'le 28 juin 2027 (un seul jour cette année)', '2027-06-28', '2027-06-28'], ['Jeûne de la Dormition', 'du 1ᵉʳ au 14 août 2027', '2027-08-01', '2027-08-14']]; }
function caremeDu(iso) { return listeCaremes().find(c => iso >= c[2] && iso <= c[3]); }
PAGES.calendrier = { onglet: 'calendrier', rendre() {
  const [a, m] = etat.mois, prem = new Date(a, m, 1), nb = new Date(a, m + 1, 0).getDate();
  const dec = etat.semaine === 'dimanche' ? prem.getDay() : (prem.getDay() + 6) % 7; /* premier jour de la semaine : réglage */
  const choisi = etat.jourChoisi || AUJ;
  /* carêmes selon le calendrier choisi (dates civiles ; Pâques 2027 le 2 mai pour les deux calendriers) */
  const careme = listeCaremes();
  const enCareme = iso => careme.some(c => iso >= c[2] && iso <= c[3]);
  let cases = '<span></span>'.repeat(dec);
  for (let k = 1; k <= nb; k++) {
    const d = new Date(a, m, k), iso = isoDe(d);
    const cls = ['cal-j']; if (d.getDay() === 0) cls.push('dim'); if (iso === AUJ) cls.push('auj'); if (iso === choisi) cls.push('sel'); if (FETES[iso]) cls.push('fete'); if (FETES[iso] && enCareme(iso)) cls.push('fete-car');
    /* le jeûne se lit d'un coup d'œil : bande continue pour un carême, pastille pour un jour seul */
    const type = x => enCareme(isoDe(x)) ? 'c' : jeune(x) ? 'j' : '', ty = type(d), col = (dec + k - 1) % 7;
    if (ty) { cls.push('jn', 'jn-' + ty); if (k === 1 || col === 0 || type(new Date(a, m, k - 1)) !== ty) cls.push('jn-deb'); if (k === nb || col === 6 || type(new Date(a, m, k + 1)) !== ty) cls.push('jn-fin'); }
    cases += `<button class="${cls.join(' ')}" data-act="jourcal-${iso}" aria-label="${dateLongue(iso)}${FETES[iso] ? ', ' + esc(FETES[iso]) : ''}${ty === 'c' ? ', carême' : ty ? ', jeûne' : ''}"><b>${k}</b><span class="pts">${FETES[iso] ? '<i class="f"></i>' : ''}</span></button>`;
  }
  const moisCle = a + '-' + String(m + 1).padStart(2, '0');
  const fetesMois = Object.entries(FETES).filter(([k]) => k.startsWith(moisCle));
  const jours = (x, y) => Math.round((dateDe(y) - dateDe(x)) / 864e5);
  const surMoisCourant = a === +AUJ.slice(0, 4) && m === +AUJ.slice(5, 7) - 1;
  /* fiche du jour choisi */
  const dd = dateDe(choisi), J = D.JOURS[choisi], jn = jeune(dd), f = FETES[choisi], s = J && D.SAINTS[J.une];
  const pastilles = [J ? `<span class="cal-p">Ton ${J.ton}</span>` : '', enCareme(choisi) ? `<span class="cal-p cal-p-c"><i></i>${esc(careme.find(c => choisi >= c[2] && choisi <= c[3])[0])}</span>` : jn ? `<span class="cal-p cal-p-j"><i></i>${J ? esc(J.jeune) : 'Jour de jeûne'}</span>` : `<span class="cal-p"><i class="libre"></i>Pas de jeûne</span>`, f ? `<span class="cal-p cal-p-f${enCareme(choisi) ? ' en-car' : ''}"><i></i>${enCareme(choisi) ? 'Fête en temps de carême' : 'Fête'}</span>` : ''].join('');
  const fiche = `<div class="cal-fiche">
      <p class="eb">${choisi === AUJ ? 'Aujourd’hui' : dd.toLocaleDateString('fr-FR', { weekday: 'long' })}</p>
      <h2>${dd.getDate()} ${MOIS[dd.getMonth()]}${dd.getFullYear() !== new Date().getFullYear() ? ' ' + dd.getFullYear() : ''}</h2>
      ${f ? `<p class="cal-fete">${esc(f)}</p>` : ''}
      <div class="cal-ps">${pastilles}</div>
      ${f ? expFete(choisi) : ''}
      ${s ? `<button class="cal-saint" data-act="ouvrir-jour-${choisi}">${medaillon(s)}<span><small>Saint du jour</small>${esc(nomCourt(s.nom))}</span><span class="cal-go">Ouvrir ${sv('<path d="M9 6l6 6-6 6"/>', 15)}</span></button>`
        : `<p class="cal-note">Démo : les saints et les lectures de ce jour ne sont pas encore chargés (seuls le 26 et le 27 novembre le sont).</p>`}
      ${fetesMois.length ? `<p class="eb cal-fm-h">Grandes fêtes du mois</p><div class="cal-liste cal-fm">${fetesMois.map(([k, n]) => `<button data-act="jourcal-${k}">${FETES_IMG[k] ? `<span class="cal-ico"><img src="${FETES_IMG[k]}" alt=""></span>` : `<span class="cal-date"><b>${+k.slice(8)}</b><small>${MOIS_C[+k.slice(5, 7) - 1]}</small></span>`}<span class="cal-nom">${FETES_IMG[k] ? `<small class="cal-nom-d">${+k.slice(8)} ${MOIS[+k.slice(5, 7) - 1]}</small>` : ''}${esc(n)}</span></button>`).join('')}</div>` : ''}
    </div>`;
  return `<div class="cal" style="padding-top:84px"><img class="cal-fond" data-fond src="v/cal-coupole2.webp" alt="">
    <h1 class="h1 pad cal-titre" style="font-size:34px;font-weight:600">Calendrier</h1>
    <div class="cal-carte">
      <div class="cal-tete">
        <button class="cal-nav" data-act="mois-1" aria-label="Mois précédent">${I.gauche}</button>
        <div class="cal-mois"><b>${MOIS[m][0].toUpperCase() + MOIS[m].slice(1)} ${a}</b><small>${calLib()}</small></div>
        <button class="cal-nav" data-act="mois+1" aria-label="Mois suivant">${I.droite}</button>
      </div>
      <div class="cal-grille">${(x => etat.semaine === 'dimanche' ? [x[6], ...x.slice(0, 6)] : x)(etat.langue === 'en' ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['L', 'M', 'M', 'J', 'V', 'S', 'D']).map(x => `<span class="js">${x}</span>`).join('')}${cases}</div>
      <div class="cal-leg"><span><i class="f"></i>Fête</span><span><i class="c"></i>Carême</span><span><i class="j"></i>Jeûne</span>${surMoisCourant ? '' : `<button data-act="cal-auj">Aujourd’hui</button>`}</div>
    </div>
    ${fiche}
    <p class="rg-h cal-h">Carêmes</p>
    <div class="cal-cars">${careme.filter(c => c[3] >= AUJ).map(c => { const enCours = c[2] <= AUJ, tot = jours(c[2], c[3]) + 1, fait = enCours ? jours(c[2], AUJ) + 1 : 0;
      return `<div class="cal-car${enCours ? ' en-cours' : ''}"><div class="cal-car-l"><span class="cal-nom">${c[0]}</span>${enCours ? `<span class="cal-badge">En cours</span>` : `<span class="cal-badge cal-avenir">À venir</span>`}</div><small>${c[1]}</small>${enCours ? `<div class="cal-barre"><i style="width:${Math.round(fait / tot * 100)}%"></i></div><small class="cal-reste">Jour ${fait} sur ${tot} · encore ${tot - fait} jour${tot - fait > 1 ? 's' : ''}</small>` : `<small class="cal-reste">Dans ${jours(AUJ, c[2])} jour${jours(AUJ, c[2]) > 1 ? 's' : ''} · ${tot} jour${tot > 1 ? 's' : ''} de jeûne</small>`}</div>`; }).join('')}</div>
    <p class="pad cal-note cal-avert" style="margin-top:14px">${sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r="1.1" fill="currentColor" stroke="none"/>', 17)}<span>Règles de jeûne indicatives : demandez conseil à votre autorité spirituelle.</span></p>
  </div>`;
} };

/* Prières */
PAGES.prieres = { onglet: 'prieres', image: true, rendre() {
  const s = soir();
  const carte = (id, img, lib) => `<button data-go="priere-${id}" style="position:relative;display:block;height:146px;border-radius:20px;overflow:hidden;box-shadow:var(--ombre)"><img src="${img}" alt="" style="width:100%;height:100%;object-fit:cover"><span style="position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(0,0,0,.7))"></span><span style="position:absolute;left:10px;right:8px;bottom:9px;color:#fff;font-weight:700;font-size:15px;line-height:1.15;text-align:left">${lib}</span></button>`;
  return `<div class="prr-page">
    ${herosIntentions()}
    <div class="prr-suite">
    <button class="pr-heure ${s ? 'pr-nuit' : 'pr-aube'}" data-go="priere-${s ? 'soir' : 'matin'}" style="position:relative;display:block;width:calc(100% - 28px);margin:0 14px;height:178px;border-radius:24px;overflow:hidden;box-shadow:var(--ombre);background:${s ? '#4a4a9a' : '#e0876a'}"><img src="v/${s ? 'prieres-soir.webp' : 'prieres-matin.webp'}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><span style="position:relative;display:block;padding:22px 18px;text-align:left;color:#fff"><span class="eb" style="color:rgba(255,255,255,.72)">À cette heure</span><span style="display:block;font-size:20px;font-weight:700;margin-top:3px">Prières du ${s ? 'soir' : 'matin'}</span><span style="display:block;opacity:.85;margin-top:4px;font-size:15px">${s ? 'Avant le repos' : 'Au lever'}</span><span style="display:inline-flex;align-items:center;gap:10px;margin-top:18px;height:40px;padding:0 18px;border-radius:999px;border:1px solid rgba(255,255,255,.55);font-weight:600">Commencer ${I.fleche}</span></span></button>
    ${(id => { const p = D.PRIERES[id], m = id === 'matin'; return `<h2 class="h2 pad pr-c2" style="margin:34px 0 14px">${m ? 'Demain matin' : 'Ce soir'}</h2>
    <div class="pad pr-g2"><button class="pr-autre${m ? ' matin' : ''}" data-go="priere-${id}"><img src="v/${m ? 'prieres-matin.webp' : 'prieres-soir.webp'}" alt=""><span class="pr-autre-t"><b>${p.titre}</b><i>${p.citation}</i><small>${p.ref}</small></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button></div>`; })(s ? 'matin' : 'soir')}
    <h2 class="h2 pad pr-c3" style="margin:34px 0 14px">À table</h2>
    <div class="pad pr-g3" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${['avantRepas', 'apresRepas'].map(id => { const p = D.PRIERES[id]; return `<button data-go="priere-${id}" style="position:relative;display:block;height:214px;border-radius:22px;overflow:hidden;box-shadow:var(--ombre)"><img src="${p.image}" alt="" style="width:100%;height:100%;object-fit:cover"><span style="position:absolute;inset:0;background:linear-gradient(transparent 50%,rgba(0,0,0,.7))"></span><span style="position:absolute;left:12px;bottom:12px;color:#fff;text-align:left"><span style="display:block;font-weight:700;font-size:20px">${p.titre}</span><span style="display:block;font-size:13px;opacity:.85">${p.sous}</span></span></button>`; }).join('')}</div>
    <h2 class="h2 pad pr-c1" style="margin:34px 0 14px">En un clic</h2>
    <div class="pad pr-g1" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${carte('initiales', 'v/initiales-chapelet.webp', 'Prières initiales')}${carte('psaume50', 'v/psaume50.webp', 'Psaume 50')}${carte('symbole', 'v/credo-main.webp', 'Credo')}${carte('notrePere', 'v/notre-pere.webp', 'Notre Père')}${carte('ilEstDigne', 'v/il-est-digne2.webp', 'Il est digne')}${carte('route', 'v/priere-route.webp?2', 'Prière pour la route')}${carte('jesus', 'v/ecritures-manuscrit.webp', 'Prière de Jésus')}${carte('ange', 'v/ange-gardien.webp', 'Ange gardien')}${carte('ephrem', 'v/ephrem-manuscrit.webp?2', 'Saint Éphrem')}${carte('defunts', 'v/defunts-calice.webp', 'Pour les défunts')}${carte('etude', 'v/travail-nazareth.webp?2', 'Avant l’étude')}</div>
  </div></div>`;
} };
/* page d'une prière (27 décembre 2026) : même présentation que la vie d'un saint (styles vq-), l'image fondue dans une couleur sombre, puis la feuille de lecture.
   Pour chaque prière : couleur, cadrage, « bas » pour une image en largeur ou petite */
const NUIT_PRIERE = { initiales: ['#2b2c24', '50% 100%'], psaume50: ['#23222e', '50% 0', 'bas'], notrePere: ['#33160f', '60% 0'], ilEstDigne: ['#1c2427', '50% 20%'], route: ['#0f151b', '54% 50%', 'bas'], jesus: ['#2f1d12', '0 0', 'bas'],
  rejouisToi: ['#1d1732', '50% 20%'], ange: ['#33241a', '50% 0'], ephrem: ['#1b1928', '40% 0'], defunts: ['#25211d', '20% 40%'], etude: ['#2a231c', '50% 0'], symbole: ['#24120b', '60% 20%'],
  matin: ['#4a2320', '70% 50%'], soir: ['#1c1a48', '70% 50%'], avantRepas: ['#10233a', '50% 0'], apresRepas: ['#2a1a1c', '50% 0'] };
PAGES.priere = { onglet: 'prieres', haut: 'retour', image: true, rendre(id) {
  if (!D.PRIERES[id]) id = 'initiales';
  const p = D.PRIERES[id], [nuit, cadre, forme] = NUIT_PRIERE[id] || ['#1b1b1e', '50% 0'];
  /* un bloc : [texte, mention rouge (« 3 fois »), 'rubrique'] ; lettrine sur la première longue prière de chaque partie */
  /* lettrine ornée : sur la première longue prière de la page ; une prière courte n'en a pas */
  let ornee = false; const uni = x => esc(x).replace(/[^\s-]+(-[^\s-]+)+/g, '<span style="white-space:nowrap">$&</span>'); /* « Saint-Esprit » jamais coupé en fin de ligne */
  const partie = blocs => { const priere = blocs.filter(b => b[2] !== 'rubrique'), cible = ornee ? null : priere.find(b => b[0].length > 70); if (cible) ornee = true; return blocs.map(b => {
    if (b[2] === 'rubrique') return `<p class="pr-rub">${esc(b[0])}</p>`;
    const note = b[1] ? ` <em class="pr-fois">${esc(b[1].replace(/^\((.*)\)$/, '$1'))}</em>` : '';
    if (b === cible) { return `<p class="pr-p pr-p1">${lettrine(b[0][0].normalize('NFD')[0], true)}${uni(b[0].slice(1))}${note}</p>`; }
    return `<p class="pr-p">${uni(b[0])}${note}</p>`; }).join(''); };
  const sep = (t) => `<h2 class="pr-h2">${esc(t)}</h2>`;
  const sections = [];
  if (p.ouverture) sections.push(partie(p.ouverture));
  if (p.suite) sections.push(sep(D.PRIERES[p.suite].titre) + partie(D.PRIERES[p.suite].blocs.filter(b => !(p.ouverture && b[0].startsWith('Au nom du Père')))));
  sections.push((p.suite ? sep(p.titre) : '') + partie(p.blocs));
  const autres = Object.keys(D.PRIERES).filter(k => k !== id && k !== p.suite), i0 = Object.keys(D.PRIERES).indexOf(id), voir = [...autres.slice(i0), ...autres.slice(0, i0)].slice(0, 5);
  return `<div class="vq${forme ? ' vq-' + forme : ''}" style="--nuit:${nuit}">
    <div class="vq-im"><img src="${p.image}" alt="" style="object-position:${cadre}"></div>
  </div>
  <div class="vq-tt"><div class="vq-tx pad">
      <p class="vq-honneur">${esc(p.sous || 'Prière')}</p>
      <h1 class="vq-nom${p.titre.length > 24 ? ' long' : p.titre.length > 15 ? ' moyen' : ''}">${esc(p.titre)}</h1>
  </div></div>
  <div class="vq-feuille">
    <div class="pad pr-texte" style="font-size:${etat.police + 2}px">${sections.join('')}</div>
    <div class="vi-fin vq-fin" aria-hidden="true"><span class="lc-croix">✣</span></div>
    <h2 class="pad vq-h">Autres prières</h2><div class="vq-g">${voir.map(k => { const v = D.PRIERES[k], [n, c] = NUIT_PRIERE[k] || ['#1b1b1e', '50% 0']; return `<button class="vq-c" data-go="priere-${k}" style="--nuit:${n}"><img src="${v.image}" alt="" loading="lazy" style="object-position:${c}"><span><b>${esc(v.titre)}</b></span></button>`; }).join('')}</div>
    <div style="height:34px"></div>
  </div>`;
} };

/* « Priez les uns pour les autres » (Jacques 5, 16) : demandes de prière. Tant que intentions.js n'est pas réglé, tout reste sur le
   téléphone (clés « demandes » et « demandesPriees », avec des exemples). Une fois réglé (IN.actif), les demandes viennent du serveur
   (champ « srv ») : voir intentions-serveur/LISEZMOI.md.
   Une demande : type (« vivant » ou « defunt »), nom (personne pour qui prier), de (personne qui demande, facultatif),
   conf (confession de foi), av (photo de profil : l'icône du saint patron), deces (date, si défunt), cat (sujet, qui donne la couleur, sauf défunt), t (description). */
const SUJETS_DP = { sante: 'Santé', travail: 'Travail', foi: 'Foi', autre: 'Autre' };
const CONFESSIONS_DP = ['Orthodoxe', 'Catholique', 'Protestante', 'Autre confession', 'Pas baptisé(e)', 'Je ne sais pas'];
/* défunts : jours où la prière est rappelée à tous ; le jour du décès compte pour le premier */
const JOURS_DEFUNT = [1, 3, 9, 40];
const ordinal = n => n === 1 ? '1er' : n + 'e';
const estDefunt = d => (d.type || '').startsWith('defunt');
const ilYa = n => { const d = new Date(); d.setDate(d.getDate() - n); return isoDe(d); };
const jourDefunt = (d, n) => { const x = dateDe(d.deces); x.setDate(x.getDate() + n - 1); return isoDe(x); };
const rappelDuJour = d => estDefunt(d) && d.deces ? JOURS_DEFUNT.find(n => jourDefunt(d, n) === ilYa(0)) || 0 : 0;
const DEMANDES_EX = [
  { id: 'ex5', type: 'defunt', nom: 'Georges', conf: 'Orthodoxe', deces: ilYa(39), de: 'Geneviève', av: 'genevieve', t: 'Mon grand-père. Merci de le porter dans vos prières.', n: 18 },
  { id: 'ex1', type: 'vivant', nom: 'Marie', conf: 'Orthodoxe', cat: 'sante', de: 'Madeleine', av: 'madeleine', t: 'Ma mère est opérée jeudi. Que le Seigneur lui donne force et paix.', n: 12 },
  { id: 'ex2', type: 'vivant', nom: 'Élie', conf: 'Catholique', cat: 'travail', de: 'Nicolas', av: 'nicolas', t: 'Mon frère cherche du travail depuis plusieurs mois. Qu’il garde courage.', n: 7 },
  { id: 'ex4', type: 'vivant', nom: 'Paul', conf: 'Orthodoxe', cat: 'autre', de: '', t: 'Que mon ami se réconcilie avec son père avant la Nativité.', n: 34 },
  { id: 'ex6', type: 'defunt', nom: 'Jeanne', conf: 'Protestante', deces: ilYa(1), de: 'Luc', av: 'luc', t: '', n: 9 },
  { id: 'ex3', type: 'vivant', nom: 'Anne', conf: 'Pas baptisé(e)', cat: 'foi', de: 'Hélène', av: 'helene', t: 'Ma filleule se prépare au baptême. Que Dieu affermisse sa foi.', n: 21 }
];
const ICO_FLAMME = '<path d="M12 3c.6 3.2 5 5.4 5 10a5 5 0 0 1-10 0c0-2 1-3.3 2-4.3.3 1.3 1 2 1.7 2.3C10.5 8 10.8 5.3 12 3z"/>';
/* un jour de rappel, on peut prier de nouveau pour le défunt : la prière est notée pour ce jour-là */
const cleDemande = d => { const r = rappelDuJour(d); return r ? `${d.id}@${r}` : d.id; };
const ICO_PERSONNE = '<circle cx="12" cy="8" r="3.6"/><path d="M5 19.5c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>';
const joursHtml = d => { const auj = ilYa(0); return `<ol class="dp-jours">${JOURS_DEFUNT.map(n => { const x = jourDefunt(d, n), dt = dateDe(x); return `<li class="${x === auj ? 'auj' : x < auj ? 'passe' : ''}"><b>${ordinal(n)} jour</b><span>${x === auj ? 'Aujourd’hui' : `${dt.getDate()}/${String(dt.getMonth() + 1).padStart(2, '0')}`}</span></li>`; }).join('')}</ol>`; };
const sujetDe = d => estDefunt(d) ? 'defunt' : SUJETS_DP[d.cat] ? d.cat : 'autre';
const priee = d => d.srv ? d.priee : !d.d && lire('demandesPriees', []).includes(cleDemande(d));
const confDemande = d => /-o$/.test(d.type || '') ? 'Orthodoxe' : d.conf && d.conf !== 'Je ne sais pas' ? d.conf : /-h$/.test(d.type || '') ? 'Hétérodoxe' : '';
/* photo de la personne qui demande : l'icône de son saint patron, comme dans son compte ; sans prénom, une silhouette */
const photoDemande = d => d.d ? `<span class="dp-av">${photoProfil()}</span>` : d.srv && imageSaint(d.av) ? `<span class="dp-av"><img src="${esc(imageSaint(d.av))}" alt=""></span>` : !d.srv && d.av ? `<span class="dp-av"><img src="v/avatars/${d.av}.webp" alt=""></span>` : `<span class="dp-av dp-av-v">${sv(ICO_PERSONNE, 24)}</span>`;
const titreDemande = d => d.titre ? `<span class="dp-qui">${esc(d.titre)}</span>` : `<span>Pour</span> <span class="dp-qui">${esc(d.nom || '…')}</span>`;
/* petite prière selon le sujet, en gris à gauche du bouton (rédaction Doxologie, à relire) */
const PRIERES_DP = anglais() ? {   /* English: our own translation, to be proofread */
  sante: n => `O Lord, physician of souls and bodies, heal ${n}.`,
  travail: n => `O Lord, uphold ${n} and bless the work of their hands.`,
  foi: n => `O Lord, enlighten ${n} and strengthen their faith.`,
  autre: n => `O Lord, have mercy on ${n} and grant them thy peace.`,
  defunt: n => `Give rest, O Lord, to the soul of ${n}. Memory eternal!`
} : {
  sante: n => `Seigneur, médecin des âmes et des corps, guéris ${n}.`,
  travail: n => `Seigneur, soutiens ${n} et bénis l’ouvrage de ses mains.`,
  foi: n => `Seigneur, éclaire ${n} et affermis sa foi.`,
  autre: n => `Seigneur, aie pitié de ${n} et accorde ta paix.`,
  defunt: n => `Seigneur, donne le repos à l’âme de ${n}. Mémoire éternelle !`
};
/* le bouton réunit les mains jointes et le nombre de personnes qui prient */
const basDemande = d => { const p = priee(d), n = (d.n || 0) + (p && !d.srv ? 1 : 0);
  return `<div class="dp-b"><p class="dp-inv dp-qui">${PRIERES_DP[sujetDe(d)](esc(d.nom || (anglais() ? 'thy servant' : 'ton serviteur')))}</p><button class="dp-mains" data-act="dp-prier-${d.id}" aria-pressed="${p}" aria-label="${p ? 'J’ai prié' : 'Prier'}, ${n}"><span aria-hidden="true">🕯️</span><b>${n}</b></button></div>`; };
/* un post se lit de haut en bas : qui demande (photo, prénom), pour qui, l'intention, puis les mains jointes pour prier.
   Défunt dont c'est le 1er, 3e, 9e ou 40e jour (rappel à tous) : « pour qui » est posé sur la photo de la veilleuse */
const ETATS_DP = { attente: 'En cours de relecture', refusee: 'Non publiée' };
function carteDemande(d) {
  const cat = sujetDe(d), defunt = cat === 'defunt', r = rappelDuJour(d), conf = confDemande(d);
  return `<article class="dp-c" data-sujet="${cat}" data-id="${d.id}">
    <div class="dp-h">${photoDemande(d)}<div><b>${d.d ? 'Vous' : d.de ? `<span class="dp-qui">${esc(d.de)}</span>` : 'Anonyme'}</b><p>${d.d ? (d.de ? 'Votre demande' : 'Votre demande anonyme') : d.srv ? 'Demande une prière' : '<span>Demande une prière</span> · <span>Exemple</span>'}</p></div><span class="dp-s">${defunt ? 'Défunt' : SUJETS_DP[cat]}</span>${d.srv && !d.d ? `<button class="dp-sig" data-act="dp-signaler-${d.id}" aria-label="Signaler cette demande">${sv('<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>', 20)}</button>` : ''}</div>
    <div class="${r ? 'dp-veil' : 'dp-pour'}">${r ? '<img src="v/priez-veilleuse.webp" alt="">' : ''}<h2>${titreDemande(d)}</h2>${r ? `<p>${ordinal(r)} jour après son décès</p>` : conf ? `<p>${esc(conf)}</p>` : ''}</div>
    ${d.t ? `<p class="dp-txt">${esc(d.t)}</p>` : ''}
    ${defunt && d.deces && !r ? joursHtml(d) : ''}
    ${!d.d ? basDemande(d) : dpFiltre === 'mes' ? `<div class="dp-b"><span>${ETATS_DP[d.etat] || ''}</span><button data-act="dp-retirer-${d.id}">${d.srv ? 'Retirer' : 'Retirer ma demande'}</button></div>` : ''}
  </article>`;
}
/* demandes du serveur : dp.toutes et dp.mes, null tant qu'elles ne sont pas arrivées, 'panne' si elles n'ont pas pu l'être.
   Pendant la visite guidée, on montre les exemples. */
const IN = window.INTENTIONS || { actif: false };
const enLigne = () => IN.actif && !document.documentElement.classList.contains('tuto-on');
const dp = { toutes: null, mes: null, relire: null, equipe: false }; /* « relire » : pour l'équipe de relecture seulement */
const deServeur = (l, a_moi) => (l || []).map(x => ({ srv: true, id: x.id, type: x.type, nom: x.nom, conf: x.conf, cat: x.cat, deces: (x.deces || '').slice(0, 10), de: x.de, av: x.avatar, t: x.texte, n: x.n, priee: x.priee, signalee: x.signalee, etat: x.etat, d: a_moi || x.mienne }));
async function chargerDemandes() {
  if (!IN.actif) return;
  chargerRelecture();
  if (dpFiltre === 'relire') return;
  const mes = dpFiltre === 'mes', k = mes ? 'mes' : 'toutes';
  if (mes && !IN.connecte()) { dp.mes = null; return majDemandes(); }
  try { dp[k] = deServeur(await (mes ? IN.miennes() : IN.publiees()), mes); }
  catch (e) { if (!Array.isArray(dp[k])) dp[k] = 'panne'; }
  if (route.nom === 'priez') majDemandes();
}
/* onglet « À relire » : montré seulement aux comptes de l'équipe ; le serveur refuse la liste et les décisions à tous les autres */
async function chargerRelecture() {
  try { dp.equipe = IN.connecte() && await IN.estEquipe(); if (dp.equipe) dp.relire = await IN.aRelire(); }
  catch (e) { if (!Array.isArray(dp.relire)) dp.relire = 'panne'; if (!IN.connecte()) dp.equipe = false; }
  if (!dp.equipe) { dp.relire = null; if (dpFiltre === 'relire') { dpFiltre = 'toutes'; chargerDemandes(); } }
  if (route.nom !== 'priez') return;
  const z = $('.dp-filtres'); if (z) z.innerHTML = htmlFiltres();
  if (dpFiltre === 'relire') majDemandes();
}
const htmlFiltres = () => [...FILTRES_DP, ...(enLigne() && dp.equipe ? [['relire', 'À relire']] : [])].map(([k, l]) => `<button data-act="dp-filtre-${k}" aria-pressed="${k === dpFiltre}"><span>${l}</span>${k === 'relire' && Array.isArray(dp.relire) && dp.relire.length ? `<i>${dp.relire.length}</i>` : ''}</button>`).join('');
function carteRelecture(x) {
  const [d] = deServeur([x]), cat = sujetDe(d), attente = x.etat === 'attente', masquee = x.etat === 'masquee', ns = x.signalements;
  const note = [...(attente ? x.motifs.map(k => IN.motifs[k] || k) : []), ns ? `${ns} signalement${ns > 1 ? 's' : ''} (${x.raisons.map(k => IN.raisons[k] || k).join(', ')}), ${masquee ? 'masquée' : 'encore visible'}` : ''].filter(Boolean).join(' · ');
  const quand = new Date(x.cree_le).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  return `<article class="dp-c" data-sujet="${cat}" data-id="${d.id}">
    <div class="dp-h">${photoDemande(d)}<div><b>${d.de ? `<span class="dp-qui">${esc(d.de)}</span>` : 'Anonyme'}</b><p>${quand}</p></div><span class="dp-s">${cat === 'defunt' ? 'Défunt' : SUJETS_DP[cat]}</span></div>
    ${note ? `<p class="dp-corr">${esc(note)}</p>` : ''}
    <div class="dp-pour"><h2>${titreDemande(d)}</h2><p>${esc([d.conf, d.deces && `décès le ${d.deces.split('-').reverse().join('/')}`].filter(Boolean).join(' · '))}</p></div>
    ${d.t ? `<p class="dp-txt">${esc(d.t)}</p>` : ''}
    <div class="dp-dec"><button class="dp-envoi" data-act="dp-publier-${d.id}">${attente ? 'Publier' : masquee ? 'Remettre' : 'Garder'}</button><button class="dp-envoi dp-second" data-act="dp-refuser-${d.id}">${attente ? 'Refuser' : 'Supprimer'}</button></div>
    <button class="dp-lien" data-act="dp-bloquer-${d.id}">Bloquer l’auteur</button>
  </article>`;
}
async function deciderDemande(id, decision) {
  const c = $(`#dp-liste [data-id="${id}"]`), bs = c ? $$('button', c) : []; bs.forEach(b => { b.disabled = true; });
  try { await IN.decider(id, decision); }
  catch (e) { if (e.code !== 'introuvable') { bs.forEach(b => { b.disabled = false; }); return direErreur(e); } dire('Son auteur l’a retirée'); return chargerRelecture(); }
  dire({ publier: 'La demande est publiée', refuser: 'La demande est refusée', bloquer: 'L’auteur est bloqué' }[decision]);
  dp.relire = (Array.isArray(dp.relire) ? dp.relire : []).filter(x => x.id !== id); dp.toutes = dp.mes = null; majDemandes(); chargerRelecture();
}
/* deux décisions demandent une confirmation : publier malgré un danger possible, et bloquer quelqu'un */
function confirmerDecision(id, decision) {
  const x = (Array.isArray(dp.relire) ? dp.relire : []).find(y => y.id === id); if (!x) return;
  const danger = decision === 'publier' && x.etat === 'attente' && x.motifs.includes('detresse');
  if (!danger && decision !== 'bloquer') return deciderDemande(id, decision);
  feuille(popRond(danger ? 'Publier quand même ?' : 'Bloquer l’auteur ?', danger ? 'alerte' : 'bloquer', 'rouge') + `<div class="dp-form"><p class="dp-intro">${danger ? 'Le filtre craint un danger pour quelqu’un. Relisez bien cette demande avant de la publier.' : 'Toutes ses demandes seront retirées, et il ne pourra plus en déposer.'}</p>
    <button class="dp-envoi${danger ? '' : ' dp-rouge'}" id="dpd-oui">${danger ? 'Publier' : 'Bloquer'}</button><button class="dp-lien" data-ferme>Annuler</button></div>`, f => { $('#dpd-oui', f).onclick = () => { fermerFeuille(true); deciderDemande(id, decision); }; });
}
const demandesTriees = () => enLigne() ? (Array.isArray(dp.toutes) ? dp.toutes : []) : IN.actif ? DEMANDES_EX : [...lire('demandes', []), ...DEMANDES_EX];
let dpFiltre = 'toutes'; /* « toutes » ou « mes » */
const FILTRES_DP = [['toutes', 'Toutes'], ['mes', 'Mes demandes']];
const videDemandes = (p, act, b) => `<div class="dp-vide"><span>${sv(ICO_FLAMME, 30)}</span><p>${p}</p>${act ? `<button class="dp-envoi" data-act="${act}">${b}</button>` : ''}</div>`;
function htmlDemandes() {
  if (enLigne()) {
    if (dpFiltre === 'relire') return dp.relire === 'panne' ? videDemandes('Impossible de charger les demandes.', 'dp-recharger', 'Réessayer') : !dp.relire ? '<p class="dp-vide">Chargement…</p>' : dp.relire.map(carteRelecture).join('') || videDemandes('Rien à relire.');
    const mes = dpFiltre === 'mes', l = mes ? dp.mes : dp.toutes;
    if (mes && !IN.connecte()) return videDemandes('Connectez-vous pour retrouver vos demandes.', 'dp-connexion', 'Se connecter');
    if (l === 'panne') return videDemandes('Impossible de charger les demandes.', 'dp-recharger', 'Réessayer');
    if (!l) return '<p class="dp-vide">Chargement…</p>';
    if (mes) return (l.length ? l.map(carteDemande).join('') : videDemandes('Vous n’avez pas encore déposé de demande.')) + '<button class="dp-lien" data-act="dp-accord">Mon accord et mes données</button>';
    if (!l.length) return videDemandes('Aucune demande pour le moment. Soyez la première personne à en déposer une.');
  }
  const tout = demandesTriees(), avecRappels = dpFiltre === 'toutes';
  const l = dpFiltre === 'mes' && !enLigne() ? lire('demandes', []) : tout.filter(d => !rappelDuJour(d));
  const h = (avecRappels ? tout.filter(rappelDuJour).map(carteDemande).join('') : '') + l.map(carteDemande).join('');
  return h || `<div class="dp-vide"><span>${sv(ICO_FLAMME, 30)}</span><p>Vous n’avez pas encore déposé de demande.</p></div>`;
}
const majDemandes = () => { const z = $('#dp-liste'); if (z) z.innerHTML = htmlDemandes(); $$('.dp-filtres button').forEach(b => b.setAttribute('aria-pressed', b.dataset.act === 'dp-filtre-' + dpFiltre)); };
/* héros de la page Prières : l'image de l'assemblée en prière. Il reste en place pendant que la suite de la page monte par-dessus,
   et se floute à mesure (iphDefilement) */
/* « petit » : le même héros en tête de la page des intentions, image et verset exactement au même endroit, sans la phrase ni le bouton */
/* buissons découpés dans la même illustration, posés devant : fermés sur la page Prières, ils s'écartent en ouvrant les intentions
   (g et d : à gauche et à droite ; 1 : derrière, 2 : devant ; les plans de derrière sont l'autre buisson, retourné) */
const BUISSONS = [['d1', 'g'], ['g1', 'd'], ['d2', 'd'], ['g2', 'g']].map(([c, i]) => `<img class="iph-bu bu-${c}" src="v/priez-buisson-${i}.webp?2" alt="">`).join('');
function herosIntentions(petit) {
  return `<section class="iph${petit ? ' iph-petit' : ''}"><div class="iph-c"><img class="iph-i" src="v/priez-foret.webp" alt="">
    ${BUISSONS}
    <div class="iph-t">
      <h1>« Priez les uns pour les autres »</h1>
      <p>Jacques 5, 16</p>
      <p class="iph-d">Confiez vos intentions, portez celles des autres.</p>
      <div class="iph-b"><button class="iph-prier" data-go="priez"><span>Voir les intentions</span></button></div>
    </div></div></section>`;
}
/* défilement à partir duquel la barre du haut peut se cacher. Sous le héros des prières, elle attend que le panneau arrive jusqu'à elle */
function seuilHaut() {
  const h = $('.iph', defile), lg = h && $('#haut > *'); if (!lg) return 90;
  return h.offsetHeight - 28 - (lg.offsetTop + lg.offsetHeight + haut.offsetTop - defile.offsetTop);
}
function iphDefilement() {
  const h = $('.iph', defile); if (!h) return;
  const y = Math.max(0, defile.scrollTop), libre = h.offsetHeight - 28;
  h.style.setProperty('--f', Math.min(1, y / (libre * .8)).toFixed(3));
  /* le texte et le bouton s'effacent en fondu dès le début du défilement, avant que la page ne les recouvre ; ils reviennent de même */
  const t = Math.max(0, 1 - y / 62), tx = $('.iph-t', h); tx.style.opacity = t.toFixed(3); tx.style.visibility = t ? '' : 'hidden';
  haut.classList.toggle('sur-image', y < libre - 60); /* la page est passée sous la barre : logo et bouton reprennent leurs couleurs normales */
}
defile.addEventListener('scroll', iphDefilement, { passive: true });
PAGES.priez = { onglet: 'prieres', haut: 'retour', image: true, rendre() {
  if (enLigne()) setTimeout(chargerDemandes, 0);
  return `<div class="dp-page">${herosIntentions(true)}
  <div class="dp-panneau">
    <div class="dp-filtres" role="group" aria-label="Filtrer les demandes">${htmlFiltres()}</div>
    <div class="dp-liste" id="dp-liste">${htmlDemandes()}</div>
  </div></div>
  <button class="flottant dp-plus" data-fixe data-act="dp-demander" aria-label="Demander une prière">${sv(ICO_PG.plus, 20)}Demander</button>`;
} };
/* demander une prière : un seul écran, des listes à choix. Le sujet « Décès » et « Pour un défunt » vont ensemble : choisir l'un choisit l'autre,
   et la date du décès est alors demandée (pour les rappels) */
function feuilleDemande() {
  feuille(popPhoto('Demander une prière', 'foret') + `<div class="dp-form" data-type="vivant">
    <label for="dp-type">Votre demande</label>
    <select id="dp-type"><option value="vivant">Pour un vivant</option><option value="defunt">Pour un défunt</option></select>
    <label for="dp-nom">Pour qui prier ?</label>
    <input id="dp-nom" type="text" maxlength="30" autocomplete="off" placeholder="Prénom de la personne">
    <label for="dp-conf">Sa confession de foi</label>
    <select id="dp-conf"><option value="">Choisir</option>${CONFESSIONS_DP.map(c => `<option>${c}</option>`).join('')}</select>
    <label for="dp-suj">Le sujet</label>
    <select id="dp-suj"><option value="">Choisir</option>${[...Object.entries(SUJETS_DP).slice(0, -1), ['deces', 'Décès'], ['autre', SUJETS_DP.autre]].map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select>
    <div data-pour="defunt" hidden><label for="dp-deces">Date du décès</label>
      <input id="dp-deces" type="date" max="${ilYa(0)}">
      <p>Rappel à tous les 1er, 3e, 9e et 40e jours.</p></div>
    <label for="dp-t">L’intention</label>
    <textarea id="dp-t" rows="2" maxlength="240" placeholder="Que demander au Seigneur ?"></textarea>
    <label for="dp-de">De la part de</label>
    <input id="dp-de" type="text" maxlength="30" autocomplete="off" placeholder="Votre prénom (facultatif)" value="${etat.compte ? esc(etat.compte.prenom || '') : ''}">
    <label class="cpt-case"><input type="checkbox" id="dp-anon"><span>Demander anonymement, sans mon prénom ni ma photo</span></label>
    <p>${enLigne() ? 'Le prénom suffit, sans nom de famille. La demande est relue, puis visible de tous pendant 40 jours.' : 'Le prénom suffit, sans nom de famille. Dans ce prototype, la demande reste sur votre téléphone.'}</p>
    <div class="dp-corr" id="dp-corr" role="alert" hidden></div>
    <button class="dp-envoi" data-act="dp-deposer">Déposer ma demande</button></div>`, f => {
    const ty = $('#dp-type', f), suj = $('#dp-suj', f);
    const maj = () => { const defunt = ty.value === 'defunt'; $('.dp-form', f).dataset.type = ty.value; $('[data-pour]', f).hidden = !defunt;
      $('#dp-t', f).placeholder = defunt ? 'Quelques mots (facultatif)' : 'Que demander au Seigneur ?'; };
    $('#dp-anon', f).addEventListener('change', e => { $('#dp-de', f).disabled = e.target.checked; });
    ty.addEventListener('change', () => { if (ty.value === 'defunt') suj.value = 'deces'; else if (suj.value === 'deces') suj.value = ''; maj(); });
    suj.addEventListener('change', () => { ty.value = suj.value === 'deces' ? 'defunt' : 'vivant'; maj(); });
  });
}
/* --- avec le serveur : connexion, accord, dépôt vérifié, signalement --- */
const ERREURS_DP = { reseau: 'Pas de connexion. Réessayez dans un instant.', limite: 'Vous avez déposé assez de demandes pour aujourd’hui. Revenez demain.', bloque: 'Vous ne pouvez plus déposer de demande.', interdit: 'Cette action n’est pas possible avec votre compte.',
  introuvable: 'Cette demande n’est plus visible.', trop_signalements: 'Vous avez fait beaucoup de signalements aujourd’hui. Revenez demain.', invalid_credentials: 'E-mail ou mot de passe incorrect.', email_not_confirmed: 'Confirmez d’abord votre adresse, avec le lien reçu par e-mail.', captcha_failed: 'La vérification a échoué. Réessayez.', same_password: 'Choisissez un mot de passe différent de l’ancien.', bad_jwt: 'Ce lien n’est plus valable. Demandez-en un nouveau.', session_not_found: 'Ce lien n’est plus valable. Demandez-en un nouveau.', weak_password: 'Mot de passe trop faible : 8 caractères au moins, avec des lettres et des chiffres.', email_address_invalid: 'Cette adresse e-mail n’est pas valide.', validation_failed: 'Cette adresse e-mail n’est pas valide.',
  over_email_send_rate_limit: 'Trop d’e-mails envoyés pour le moment. Réessayez dans une heure, ou continuez avec Google.', email_address_not_authorized: 'L’inscription par e-mail n’est pas encore ouverte. Continuez avec Google.', over_request_rate_limit: 'Trop d’essais. Patientez quelques minutes.', signup_disabled: 'Les inscriptions sont fermées pour le moment.', non_connecte: 'Reconnectez-vous pour continuer.' };
const direErreur = e => dire(ERREURS_DP[e.code] || 'Une erreur est survenue. Réessayez.');
/* ce que l'auteur peut corriger lui-même, selon la réponse du filtre */
const CORRIGER_DP = { vulgaire: 'Un mot est grossier.', nom_de_famille: 'Gardez le prénom, sans le nom de famille.', coordonnees: 'Retirez l’adresse, le téléphone ou l’e-mail.', detail_medical: 'Dites la maladie simplement, sans détail médical.', argent: 'Les appels aux dons ne sont pas possibles ici.', publicite: 'Retirez le lien ou la publicité.' };
function connecteDp() {
  const m = IN.moi(); dp.mes = null; dp.toutes = null;
  if (m && !etat.compte) { etat.compte = { prenom: m.prenom || 'Ami', email: m.email, patron: lire('patron', ''), via: m.via }; ecrire('compte', etat.compte); barreHaut(PAGES[route.nom]); if (/^(parametres|profil)$/.test(route.nom)) rendre(); }
  chargerDemandes();
  if ($('#onb.onb-bv') && BV.k === 1) bienvenue(2);   /* compte créé pendant l'accueil : étape suivante */
}
/* une seule feuille pour se connecter, créer un compte (vue « creer »), attendre l'e-mail de confirmation (« mail »),
   demander un nouveau mot de passe (« oubli », puis « envoye », puis « nouveau » en revenant par le lien reçu). On passe d'une vue à l'autre en fondu, dans la même fenêtre ;
   « o.de » : la vue d'où l'on vient, où ramène la croix (ou un toucher à côté, ou la fenêtre glissée vers le bas) */
function feuilleConnexionDp(suite, vue = 'connexion', o = {}) {
  let jetonC = '', c = null, caseVue = false;
  const creer = vue === 'creer', oubli = vue === 'oubli', envoye = vue === 'envoye', nouveau = vue === 'nouveau', mail = vue === 'mail' || envoye, connexion = vue === 'connexion', titreC = creer ? 'Créer un compte' : oubli ? 'Mot de passe oublié' : nouveau ? 'Nouveau mot de passe' : 'Se connecter';
  const priere = !!suite || ['prieres', 'priez'].includes(route.nom);   /* l'image de la prière ne sert que dans l'espace de prière */
  const deuxCases = `<label class="cpt-case"><input type="checkbox" id="dpc-lu"><span>J’ai 15 ans ou plus, ou l’accord d’un parent, et j’ai lu la <a href="https://doxologie.fr/confidentialite" target="_blank" rel="noopener">politique de confidentialité</a>.</span></label>
    <label class="cpt-case"><input type="checkbox" id="dpc-acc"><span>J’accepte que Doxologie conserve mon compte et ce que j’y enregistre, qui peuvent révéler mes convictions religieuses. Je peux retirer cet accord à tout moment.</span></label>${texteFr('J’ai 15 ans ou plus, ou l’accord d’un parent, et j’ai lu la politique de confidentialité. J’accepte que Doxologie conserve mon compte et ce que j’y enregistre, qui peuvent révéler mes convictions religieuses. Je peux retirer cet accord à tout moment.')}`;
  changerFeuille('compte', (mail ? popRond('Vérifiez vos e-mails', 'lettre', 'bleu') : priere ? popPhoto(titreC, 'foret') : popBanniere(titreC)) + `<div class="dp-form">
    ${envoye ? `<p class="dp-intro">Si un compte existe pour cette adresse, un lien vient de partir :</p><p class="dp-intro"><b>${esc(o.email)}</b></p><p class="dp-intro">Touchez ce lien pour choisir un nouveau mot de passe. Pensez aux indésirables.</p>`
      : mail ? `<p class="dp-intro">Un lien de confirmation a été envoyé à cette adresse :</p><p class="dp-intro"><b>${esc(o.email)}</b></p><p class="dp-intro">Touchez ce lien, puis revenez ici pour vous connecter. Pensez aux indésirables.</p>`
      : `${o.note || creer || oubli || suite ? `<p class="dp-intro">${o.note || (oubli ? 'Indiquez votre e-mail : vous recevrez un lien pour choisir un nouveau mot de passe.' : creer ? 'Gratuit. Le même compte marche sur doxologie.fr.' : 'Un compte Doxologie est demandé pour publier dans l’espace de prières.')}</p>` : ''}
    ${creer ? '<label for="dpc-p">Prénom</label><input id="dpc-p" type="text" maxlength="40" autocomplete="given-name" placeholder="Séraphim">' : oubli || nouveau ? '' : '<button class="dp-envoi" id="dpc-a">' + ICO_APPLE + '<span>Continuer avec Apple</span></button><button class="dp-envoi" id="dpc-g">' + ICO_GOOGLE + '<span>Continuer avec Google</span></button>'}
    ${nouveau ? '' : '<label for="dpc-e">E-mail</label><input id="dpc-e" type="email" autocomplete="email" inputmode="email" placeholder="nom@exemple.fr">'}
    ${oubli ? '' : `<label for="dpc-m">Mot de passe</label><input id="dpc-m" type="password" autocomplete="${creer || nouveau ? 'new-password' : 'current-password'}"${creer || nouveau ? ' placeholder="8 caractères, lettres et chiffres"' : ''}>`}
    ${creer ? deuxCases : ''}`}
    <div class="dp-captcha" id="dpc-c"></div>
    <div class="dp-corr" id="dp-corr" role="alert" hidden></div>
    <button class="dp-envoi${creer || oubli || nouveau ? '' : ' dp-second'}" id="dpc-ok">${mail ? 'Renvoyer l’e-mail' : oubli ? 'Recevoir le lien' : nouveau ? 'Enregistrer' : creer ? 'Créer mon compte' : 'Se connecter'}</button>
    ${creer ? '<button class="dp-envoi dp-second" id="dpc-a">' + ICO_APPLE + '<span>Continuer avec Apple</span></button><button class="dp-envoi dp-second" id="dpc-g">' + ICO_GOOGLE + '<span>Continuer avec Google</span></button>' : ''}
    <button class="${connexion ? 'dp-envoi' : 'dp-lien'}" id="dpc-autre">${oubli || envoye || nouveau ? 'Retour à la connexion' : mail ? 'J’ai confirmé : me connecter' : creer ? 'J’ai déjà un compte' : 'Créer un compte'}</button>
    ${connexion ? '<button class="dp-lien dp-lien2" id="dpc-oubli">Mot de passe oublié ?</button>' : ''}</div>`, f => {
    c = nouveau ? { refaire() {} } : IN.captcha($('#dpc-c', f), j => { jetonC = j; }, v => { caseVue = v; });
    const val = s => ($(s, f)?.value || '').trim(), ok = $('#dpc-ok', f), z = $('#dp-corr', f);
    const faute = t => { z.textContent = t; z.hidden = !t; if (t) voirCorr(z); };
    const accepte = () => $('#dpc-lu', f).checked && $('#dpc-acc', f).checked;
    if (o.email && !mail && !nouveau) $('#dpc-e', f).value = o.email;
    if (connexion || creer) [['#dpc-a', IN.apple], ['#dpc-g', IN.google]].forEach(([b, aller]) => { $(b, f).onclick = () => { if (creer && !accepte()) return faute('Cochez les deux cases pour créer un compte.'); aller(creer).catch(direErreur); }; });
    const vers = v => feuilleConnexionDp(suite, v, { email: mail ? o.email : val('#dpc-e'), de: v === o.de ? '' : mail ? '' : vue });
    $('#dpc-autre', f).onclick = () => vers(connexion ? 'creer' : 'connexion');
    if (connexion) $('#dpc-oubli', f).onclick = () => vers('oubli');
    f._retour = o.de ? () => vers(o.de) : null;
    const partir = async () => {
      if (ok.disabled) return;
      const e = mail ? o.email : val('#dpc-e'), m = mail || oubli ? '' : $('#dpc-m', f).value, p = val('#dpc-p');
      if (creer && p.length < 2) return faute('Indiquez votre prénom.');
      if (oubli && !/^\S+@\S+\.\S+$/.test(e)) return faute(ERREURS_DP.validation_failed);
      if (!mail && !oubli && !nouveau && (!/^\S+@\S+\.\S+$/.test(e) || !m)) return faute('Indiquez votre e-mail et votre mot de passe.');
      if ((creer || nouveau) && (m.length < 8 || !/[a-z]/i.test(m) || !/\d/.test(m))) return faute(ERREURS_DP.weak_password);
      if (creer && !accepte()) return faute('Cochez les deux cases pour créer un compte.');
      faute(''); ok.disabled = true;
      if (IN.avecCaptcha && !jetonC && !nouveau) {   /* vérification anti-robot, cachée : on l'attend sans rien demander, sauf si Cloudflare montre sa case */
        for (let i = 0; i < 60 && !jetonC && !caseVue && f.contains(ok); i++) await new Promise(r => setTimeout(r, 250));
        if (!f.contains(ok)) return;
        if (!jetonC) { ok.disabled = false; if (!caseVue) c.refaire(); return faute(caseVue ? 'Cochez la case de vérification, juste au-dessus.' : 'La vérification a échoué. Réessayez.'); }
      }
      try {
        if (oubli || envoye) { await IN.oubliMdp(e, jetonC || undefined, anglais()); if (oubli) return f.contains(ok) ? feuilleConnexionDp(suite, 'envoye', { email: e, de: 'connexion' }) : undefined; ok.disabled = false; c.refaire(); return dire('E-mail renvoyé'); }
        if (mail) { await IN.renvoyerMail(e, jetonC || undefined); ok.disabled = false; c.refaire(); return dire('E-mail renvoyé'); }
        if (creer) { if (!await IN.inscription(p, e, m, jetonC || undefined)) return feuilleConnexionDp(suite, 'mail', { email: e }); }
        else if (nouveau) await IN.nouveauMdp(m);
        else await IN.connexion(e, m, jetonC || undefined);
      } catch (x) {
        if (x.code === 'email_not_confirmed') return feuilleConnexionDp(suite, 'mail', { email: e });
        ok.disabled = false; c.refaire(); return faute(ERREURS_DP[x.code] || 'Une erreur est survenue. Réessayez.');
      }
      fermerFeuille(!suite); connecteDp(); if (suite) suite(); else dire(creer ? 'Votre compte est créé' : nouveau ? 'Votre nouveau mot de passe est enregistré' : 'Vous êtes connecté');
    };
    ok.onclick = partir; $('.dp-form', f).addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input:not([type=checkbox])')) partir(); });
  });
}
/* en anglais : la traduction des accords n'est pas encore validée ; c'est le texte français, montré dessous, qui fait foi */
const texteFr = t => anglais() ? `<details data-tel-quel class="accord-fr" style="font-size:13px;line-height:1.45;opacity:.75;margin:4px 0 12px"><summary>English translation for information. The French text applies.</summary><p lang="fr" style="margin-top:6px">${t}</p></details>` : '';
function feuilleAccordDp(suite) {
  feuille(popPhoto('Votre accord', 'foret', true) + `<div class="dp-form dp-accord">
    <p class="dp-intro">Prier ici peut révéler votre foi, et une demande peut parler de la santé de quelqu’un. La loi demande donc votre accord.</p>
    <ul><li>${popIco('oeil', 'bleu')}<b>Visible de tous</b><span>Le prénom, la confession et le texte d’une demande. Jamais votre compte ni votre e-mail.</span></li>
    ${IN.ia ? '<li>' + popIco('equipe', 'vert') + '<b>Relu par une IA</b><span>Le texte est vérifié par le service d’Anthropic (États-Unis), sans votre compte ni votre e-mail. Il y est effacé sous 30 jours, sauf abus ou obligation légale.</span></li>' : '<li>' + popIco('equipe', 'vert') + '<b>Relu par notre équipe</b><span>Chaque demande est lue par une personne de l’équipe avant de paraître.</span></li>'}
    <li>${popIco('temps', 'ambre')}<b>Effacé après 40 jours</b><span>Ou dès que vous le souhaitez, dans « Mes demandes ».</span></li></ul>
    <p>Pour un proche, demandez-lui son accord si vous le pouvez.</p>
    ${texteFr(`Prier ici peut révéler votre foi, et une demande peut parler de la santé de quelqu’un. La loi demande donc votre accord. Visible de tous : le prénom, la confession et le texte d’une demande ; jamais votre compte ni votre e-mail. ${IN.ia ? 'Relu par une IA : le texte est vérifié par le service d’Anthropic (États-Unis), sans votre compte ni votre e-mail ; il y est effacé sous 30 jours, sauf abus ou obligation légale.' : 'Relu par notre équipe : chaque demande est lue par une personne de l’équipe avant de paraître.'} Effacé après 40 jours, ou dès que vous le souhaitez, dans « Mes demandes ». Pour un proche, demandez-lui son accord si vous le pouvez.`)}
    <button class="dp-envoi" id="dpa-oui">J’accepte</button><button class="dp-lien" data-ferme>Non merci</button></div>`, f => {
    $('#dpa-oui', f).onclick = async e => { const b = e.currentTarget; b.disabled = true; try { await IN.accorder(); fermerFeuille(!suite); if (suite) suite(); } catch (x) { b.disabled = false; direErreur(x); } };
  });
}
/* compte, puis accord, puis l'action demandée */
async function avecAccord(suite, accordInutile) {
  if (!IN.connecte()) return feuilleConnexionDp(() => avecAccord(suite, accordInutile));
  if (accordInutile) return suite();
  try { return await IN.aAccord() ? suite() : feuilleAccordDp(suite); }
  catch (e) { if (e.code === 'non_connecte') return feuilleConnexionDp(() => avecAccord(suite)); direErreur(e); }
}
function feuilleDetresse(gardee) {
  feuille(popPhoto('Vous n’êtes pas seul(e)', 'consolation', true) + `<div class="dp-form dp-aide">
    <p class="dp-intro">${gardee === false ? 'Votre demande parle de suicide ou d’un danger. Elle n’a pas pu être enregistrée.' : 'Votre demande parle de suicide ou d’un danger. Notre équipe va la lire avant de la publier, mais ce n’est pas un service d’urgence.'}</p>
    <div class="pop-sos"><p>Si vous ou un proche pensez au suicide. Jour et nuit, gratuit.</p>
    <a class="pop-3114" href="tel:3114"><span>Appeler le 3114</span><i>${sv(ICO_POP.tel, 19)}</i></a>
    <div class="pop-num"><a href="tel:112"><b>112</b><span>Danger immédiat</span></a><a href="tel:3919"><b>3919</b><span>Violences conjugales</span></a><a href="tel:119"><b>119</b><span>Enfant en danger</span></a></div></div>
    <p>Ces numéros valent en France.</p></div>`);
}
/* fait défiler la feuille seule (scrollIntoView décalerait toute l'app) */
const voirCorr = z => { const f = z.closest('.feuille'); if (f) f.scrollTo({ top: f.scrollTop + z.getBoundingClientRect().top - f.getBoundingClientRect().top - f.clientHeight / 2, behavior: 'smooth' }); };
async function envoyerDemande(n) {
  const b = $('.dp-form [data-act="dp-deposer"]'), z = $('#dp-corr'); if (!b || b.disabled) return;
  z.hidden = true; b.disabled = true; b.textContent = 'Vérification…';
  const finir = () => { b.disabled = false; b.textContent = 'Déposer ma demande'; };
  try {
    const r = await IN.deposer({ type: n.type, nom: n.nom, conf: n.conf, cat: n.cat || null, deces: n.deces || null, de: n.de, avatar: n.de && imageSaint(etat.compte && etat.compte.patron) ? etat.compte.patron : '', texte: n.t });
    if (r.etat === 'corriger') { finir(); z.innerHTML = `<b>À corriger</b>${r.motifs.map(m => `<span>${CORRIGER_DP[m] || 'Reformulez votre demande.'}</span>`).join('')}`; z.hidden = false; return voirCorr(z); }
    dpFiltre = 'mes'; dp.mes = null; majDemandes(); chargerDemandes();
    if (r.etat === 'detresse') return feuilleDetresse(r.gardee);
    fermerFeuille(true); defile.scrollTo({ top: 0, behavior: 'smooth' });
    dire(r.etat === 'publiee' ? 'Votre demande est publiée' : 'Votre demande sera relue avant de paraître');
  } catch (e) { finir(); z.textContent = ERREURS_DP[e.code] || (e.code === 'accord' ? 'Votre accord est nécessaire : fermez, puis touchez « Demander ».' : 'Une erreur est survenue. Réessayez.'); z.hidden = false; voirCorr(z); }
}
const RAISONS_DP = { offensant: 'Propos offensants', vie_privee: 'Vie privée dévoilée', publicite: 'Publicité ou appel aux dons', autre: 'Autre raison' };
function feuilleSignalerDp(id) {
  const d = (Array.isArray(dp.toutes) ? dp.toutes : []).find(x => x.id === id); if (!d) return;
  if (d.signalee) return dire('Vous avez déjà signalé cette demande');
  feuille(popPhoto('Signaler cette demande', 'foret') + `<div class="dp-form dp-raisons"><p class="dp-intro">Pour quelle raison ? Votre nom n’est jamais montré.</p>${Object.entries(RAISONS_DP).map(([k, l]) => `<button data-raison="${k}">${popIco({ offensant: 'bulle', vie_privee: 'cadenas', publicite: 'porte', autre: 'points' }[k], 'neutre')}<span>${l}</span></button>`).join('')}</div>`, f => {
    f.addEventListener('click', async e => {
      const b = e.target.closest('[data-raison]'); if (!b || b.disabled) return; $$('[data-raison]', f).forEach(x => { x.disabled = true; });
      try { await IN.signaler(id, b.dataset.raison); d.signalee = true; fermerFeuille(true); dire('Merci. L’équipe est prévenue.'); chargerDemandes(); }
      catch (x) { $$('[data-raison]', f).forEach(y => { y.disabled = false; }); direErreur(x); }
    });
  });
}
function feuilleDonneesDp() {
  feuille(popRond('Mon accord et mes données', 'poubelle', 'rouge') + `<div class="dp-form"><p class="dp-intro">Retirer votre accord efface tout de suite vos demandes, vos prières et vos signalements. Cela ne peut pas être annulé.</p>
    <button class="dp-envoi dp-rouge" id="dpd-oui">Retirer mon accord et tout effacer</button><button class="dp-lien" data-ferme>Garder mon accord</button></div>`, f => {
    $('#dpd-oui', f).onclick = async e => { const b = e.currentTarget; b.disabled = true; try { await IN.retirerAccord(); dp.mes = null; dp.toutes = null; fermerFeuille(true); chargerDemandes(); dire('Tout est effacé'); } catch (x) { b.disabled = false; direErreur(x); } };
  });
}
function actionServeur(a) {
  if (a === 'dp-demander') { avecAccord(feuilleDemande); return true; }
  if (a === 'dp-connexion') { feuilleConnexionDp(); return true; }
  if (a === 'dp-recharger') { dp.toutes = dp.mes = dp.relire = null; majDemandes(); chargerDemandes(); return true; }
  if (a === 'dp-accord') { feuilleDonneesDp(); return true; }
  const [, quoi, id] = a.match(/^dp-(prier|signaler|retirer|publier|refuser|bloquer)-(.+)$/) || [];
  if (/publier|refuser|bloquer/.test(quoi || '')) { confirmerDecision(id, quoi); return true; }
  if (quoi === 'signaler') { avecAccord(() => feuilleSignalerDp(id), true); return true; }
  if (quoi === 'retirer') { IN.retirer(id).then(() => { dp.mes = (Array.isArray(dp.mes) ? dp.mes : []).filter(x => x.id !== id); dp.toutes = null; majDemandes(); dire('Demande retirée'); }, direErreur); return true; }
  if (quoi === 'prier') { avecAccord(() => prierServeur(id)); return true; }
  return false;
}
/* la réponse se voit tout de suite, puis le serveur donne le vrai nombre (ou l'on revient en arrière) */
async function prierServeur(id) {
  const d = (Array.isArray(dp.toutes) ? dp.toutes : []).find(x => x.id === id); if (!d || d.envoi) return;
  const redessiner = () => { const c = $(`#dp-liste [data-id="${id}"]`); if (!c) return; const y = c.contains(document.activeElement); c.outerHTML = carteDemande(d); if (y) $(`#dp-liste [data-id="${id}"] .dp-mains`)?.focus({ preventScroll: true }); };
  const n = d.n, oui = !d.priee; d.envoi = true; d.priee = oui; d.n = Math.max(0, n + (oui ? 1 : -1)); redessiner();
  try { d.n = await IN.prier(id, oui); } catch (e) { d.priee = !oui; d.n = n; direErreur(e); }
  d.envoi = false; redessiner();
}
if (IN.actif) IN.retourGoogle.then(ok => { if (ok == null) return; if (ok) { connecteDp(); dire('Vous êtes connecté'); } else dire('La connexion n’a pas abouti'); });
if (IN.actif && IN.retourMail) setTimeout(() => IN.retourMail === 'mdp' ? feuilleConnexionDp(null, 'nouveau', { note: 'Choisissez votre nouveau mot de passe.' }) : IN.retourMail === 'ok' ? feuilleConnexionDp(null, 'connexion', { note: 'Votre adresse est confirmée. Vous pouvez vous connecter.' }) : feuilleConnexionDp(null, 'connexion', { note: 'Ce lien a expiré ou a déjà servi. Connectez-vous : si besoin, un nouveau lien vous sera proposé.' }), 900);
function actionDemande(a) {
  if (enLigne() && actionServeur(a)) return;
  if (a === 'dp-demander') return feuilleDemande();
  if (a.startsWith('dp-filtre-')) { dpFiltre = a.slice(10); majDemandes(); animerContenu($('#dp-liste')); if (enLigne()) chargerDemandes(); return; }
  if (a === 'dp-deposer') {
    const c = k => $('#dp-' + k), v = k => c(k).value.trim(), form = $('.dp-form'); if (!form) return;
    const type = form.dataset.type, defunt = type === 'defunt';
    const manque = (k, msg) => { c(k).focus(); dire(msg); };
    if (!v('nom')) return manque('nom', 'Indiquez le prénom de la personne');
    if (!v('conf')) return manque('conf', 'Choisissez sa confession de foi');
    if (defunt && !v('deces')) return manque('deces', 'Indiquez la date du décès');
    if (defunt && v('deces') > ilYa(0)) return manque('deces', 'La date du décès est dans le futur');
    if (!defunt && !v('suj')) return manque('suj', 'Choisissez un sujet');
    if (!defunt && !v('t')) return manque('t', 'Écrivez d’abord votre intention');
    const n = { id: 'd' + Date.now(), type, nom: v('nom'), conf: v('conf'), de: c('anon').checked ? '' : v('de'), t: v('t'), d: Date.now() };
    if (defunt) n.deces = v('deces'); else n.cat = v('suj');
    if (enLigne()) return envoyerDemande(n);
    const l = [n, ...lire('demandes', [])];
    ecrire('demandes', l);
    if (!lire('demandes', []).some(x => x.id === l[0].id)) return dire('Impossible d’enregistrer sur ce téléphone');
    dpFiltre = 'mes'; fermerFeuille(true); majDemandes(); defile.scrollTo({ top: 0, behavior: 'smooth' }); return dire('Votre demande est déposée');
  }
  const [, quoi, id] = a.match(/^dp-(\w+)-(.+)$/) || [];
  if (quoi === 'prier') {
    const c = $(`#dp-liste [data-id="${id}"]`), d = DEMANDES_EX.find(x => x.id === id); if (!c || !d) return;
    const k = cleDemande(d), l = lire('demandesPriees', []); ecrire('demandesPriees', l.includes(k) ? l.filter(x => x !== k) : [...l, k]);
    c.outerHTML = carteDemande(d); const b = $(`#dp-liste [data-id="${id}"] .dp-b button`); if (b) b.focus({ preventScroll: true }); return;
  }
  if (quoi === 'retirer') { ecrire('demandes', lire('demandes', []).filter(x => x.id !== id)); majDemandes(); return dire('Demande retirée'); }
}

/* Paramètres */
/* Crédits des images : tous regroupés ici (une seule page, avec les remerciements) */
const CREDITS_IMAGES = [
  ['Vies des saints des Gaules', 'Thomas Nicolai / AAA (CC BY-SA 3.0), Thesupermat (CC BY-SA 3.0), Giogo, GO69, Wolfgang Sauber, Père Igor (CC BY-SA 4.0), via Wikimedia Commons'],
  ['Hymnographie : deux saints copistes', 'Enluminure du Ménologe de Basile II (vers l’an 1000), domaine public'],
  ['Nos vidéos', 'Miniatures de la chaîne YouTube Doxologie'],
  ['Saint David le Psalmiste', 'Icône peinte à la main, BlessedMart (Byzantine Art & Gifts)'],
  ['Saint Séraphim de Sarov', 'Icône, psdsale.com'],
  ['Icônes et images des saints, fêtes, prières et lieux', 'Sources à compléter']
];
/* Crédits des images (page à part, depuis les Réglages) */
PAGES.credits = { haut: 'retour', rendre() {
  return `<div class="rg mc">
    <h1 class="h1 pad mc-h1" style="font-size:34px;font-weight:600">Crédits des images</h1>
    <p class="mc-intro">Les images de l’application et leurs auteurs.</p>
    <div class="rg-g">${CREDITS_IMAGES.map(([t, d]) => `<div class="rg-l mc-l"><span class="rg-t">${t}<small>${d}</small></span></div>`).join('')}</div>
    <p class="mc-intro mc-note">Une image vous appartient et n’est pas créditée, ou mal ? Écrivez-nous : nous corrigerons au plus vite.</p>
  </div>`;
} };
/* Remerciements */
PAGES.merci = { haut: 'retour', rendre() {
  const ch = `<span class="rg-ch">${sv('<path d="M9 6l6 6-6 6"/>', 16)}</span>`;
  const src = [['Synaxaire du hiéromoine Macaire de Simonos-Pétra', 'Vies des saints'], ['Père Denis Guillaume', 'Ménées, Pentecostaire, Triode'], ['Protodiacre Alexandre Kedroff', 'Tropaires et kondakia des grandes fêtes'], ['Mgr Paul Guérin, Les Petits Bollandistes', 'Vies des saints d’Occident'], ['Orthodox Church in America (OCA)', 'Vies des saints'], ['OrthoCal.info · theotex.org', 'Calendrier et lectures']];
  return `<div class="rg mc">
    <h1 class="h1 pad mc-h1" style="font-size:34px;font-weight:600">Remerciements</h1>
    <p class="mc-intro">Ce projet existe grâce à la générosité et au dévouement de beaucoup.</p>
    <p class="rg-h">Développement</p>
    <div class="rg-g"><div class="rg-l mc-l"><span class="rg-t">Paco Arantes</span></div></div>
    <p class="rg-h">Design</p>
    <div class="rg-g"><div class="rg-l mc-l"><span class="rg-t">Séraphin</span></div></div>
    <p class="rg-h">Sources liturgiques</p>
    <div class="rg-g">${src.map(([t, s]) => `<div class="rg-l mc-l"><span class="rg-t">${t}<small>${s}</small></span></div>`).join('')}</div>
    <p class="rg-h">Bible audio</p>
    <div class="rg-g"><a class="rg-l mc-l" href="https://www.tresorsonore.com" target="_blank" rel="noopener"><span class="rg-t">Trésor Sonore<small>Lecture de la Bible · www.tresorsonore.com</small></span>${ch}</a></div>
    <p class="rg-h">Merci</p>
    <div class="rg-g mc-merci">
      <p>À <b>Monseigneur Jean de Doubna</b> et à <b>nos chers pères</b>, pour leurs bénédictions, sans lesquelles rien n’aurait été entrepris.</p>
      <p>À <b>nos donateurs</b> : ce projet n’aurait pas vu le jour sans leur générosité. C’est grâce à eux que l’application est, et demeurera, gratuite pour tous.</p>
      <p>À <b>David, Séraphin, Gabriel, Adrien, Daniel, Syméon, Sophrony, Mathieu, Christella, Vladimir et Marie</b>, pour leur soutien et leurs suggestions tout au long de ce travail.</p>
    </div>
    <p class="mc-gloire">Gloire à Dieu pour toutes choses.</p>
  </div>`;
} };
/* Mon profil (24 décembre 2026) : ouvert par la photo, en haut de toutes les pages. L'icône du saint patron en grand, ce que la personne garde dans l'app, puis son compte */
PAGES.profil = { haut: 'profil', rendre() {
  const c = etat.compte, patron = patronActuel(), im = patron && imageSaint(patron), iEgl = D.PAROISSES.findIndex(p => p.nom === etat.paroisse);
  const ch = sv('<path d="M9 6l6 6-6 6"/>', 16);
  /* sous l'en-tête : quatre raccourcis ronds, puis des lignes fines */
  const rac = (act, d, t) => `<button data-act="${act}"><i>${sv(d, 25)}</i>${t}</button>`;
  const ligne = (attr, t, v = '') => `<button ${attr}><b>${t}</b>${v ? `<span>${v}</span>` : ''}${ch}</button>`;
  const rond = im ? `<img src="${im}" alt="">` : c ? `<span>${esc(c.prenom[0].toUpperCase())}</span>` : sv('<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/>', 36);
  return `<div class="pf">
    <div class="pf-tete"><div class="pf-photo">${rond}</div>
      <div class="pf-nom"><h1>${c ? `<span class="dp-qui">${esc(c.prenom)}</span>` : 'Mon profil'}</h1>
      ${c ? `<button data-act="cpt-patron" aria-label="Changer mon saint patron">${patron ? `<span>${esc(patron)}</span>` : 'Choisir mon saint patron'}${sv('<path d="M9 6l6 6-6 6"/>', 14)}</button>` : ''}</div>
    </div>
    ${c ? '' : `<div class="pf-b"><button data-act="compte">Créer un compte</button><button data-act="compte-connexion">Se connecter</button></div>`}
    <div class="pf-rac">
      ${rac('mes-demandes', '<path d="M12 10v10.500M8.500 20.500h7M12 10c-1.700 0-2.700-1.200-2.700-2.700C9.300 5.600 12 3 12 3s2.700 2.600 2.700 4.300C14.700 8.800 13.700 10 12 10z"/>', 'Prières')}
      ${rac('sauv-toutes', '<path d="M12 6.400C9.900 5 7.200 4.500 3.800 4.800v13.500c3.400-.3 6.100.2 8.200 1.600zM12 6.400c2.100-1.400 4.800-1.900 8.200-1.600v13.500c-3.400-.3-6.100.2-8.200 1.600z"/>', 'Bible')}
      ${rac('mes-pels', '<path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0113 0c0 5-6.500 11-6.500 11z"/><path d="M12 7v6M9.800 9.200h4.400"/>', 'Pèlerinages')}
      ${rac('journal', '<circle cx="12" cy="9.500" r="6"/><path d="M8.500 14.500L7 21.500l5-2.500 5 2.500-1.500-7"/>', 'Badges')}
    </div>
    <div class="pf-liste">
      ${ligne(`data-go="${iEgl >= 0 ? 'eglise-' + iEgl : 'liste-paroisses'}"`, 'Mon église', iEgl >= 0 ? esc(etat.paroisse) : 'À choisir')}
      ${ligne('data-go="parametres"', 'Réglages')}
    </div>
    ${c ? `<div class="pf-pied"><p>${esc(c.email || '')}</p><button data-act="cpt-sortir">Se déconnecter</button><button data-act="${IN.actif ? 'cpt-suppr' : 'bientot'}">Supprimer le compte</button></div>` : ''}
  </div>`;
} };
PAGES.parametres = { haut: 'retour', rendre() {
  const n = etat.notifs;
  const ch = `<span class="rg-ch">${sv('<path d="M9 6l6 6-6 6"/>', 16)}</span>`;
  /* petite icône ronde devant chaque ligne */
  const ic = d => `<span class="rg-i">${sv(d, 17)}</span>`;
  const ICO = {
    cal: '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    livre: '<path d="M12 6.4C9.9 5 7.2 4.5 3.8 4.8v13.5c3.4-.3 6.1.2 8.2 1.6zM12 6.4c2.1-1.4 4.8-1.9 8.2-1.6v13.5c-3.4-.3-6.1.2-8.2 1.6z"/>',
    theme: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 000 16z" fill="currentColor"/>',
    soleil: '<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
    lecture: '<path d="M5 4.5h10.5L19 8v11.5H5z"/><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4"/>',
    lune: '<path d="M19 14.5A7.5 7.5 0 019.5 5a7.5 7.5 0 109.5 9.5z"/>',
    jeune: '<path d="M7 3.5v7a2.5 2.5 0 005 0v-7M9.5 3.5V21M16.5 21V3.5c-2 1-3 3.5-3 7h3"/>',
    fete: '<path d="M12 3.5v17M7 8h10M9 13.5h6"/>',
    patron: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/>',
    video: '<rect x="3.5" y="6" width="17" height="12" rx="3"/><path d="M10.5 9.5v5l4.2-2.5z" fill="currentColor"/>',
    eglise: '<path d="M12 2.5v4M10.3 4.3h3.4M6 21V11.5l6-4.5 6 4.5V21M3.5 21h17M10 21v-4.5a2 2 0 014 0V21"/>',
    langue: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z"/>',
    guide: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 014.8.9c0 1.8-2.4 2.2-2.4 3.9M12 17.2v.1"/>',
    signal: '<path d="M5 20.5V4.5M5 5h11l-2 4 2 4H5"/>',
    lettre: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7.5l8 5.5 8-5.5"/>',
    merci: '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
    credits: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M5 17.5l4.5-4.5 3 3 2.5-2.5 4 4"/>',
    poisson: '<path d="M21.5 12c-1.8-3.4-4.6-5.4-8-5.4S7.4 8.6 6.2 12c1.2 3.4 3.9 5.4 7.3 5.4s6.2-2 8-5.4z"/><path d="M6.2 12L2.5 8v8z"/><circle cx="16.8" cy="11" r="1" fill="currentColor" stroke="none"/>'
  };
  const menu = (i, t, act, opts, val) => `<label class="rg-l rg-sel">${ic(ICO[i])}<span class="rg-t">${t}</span><span class="rg-v"><select data-menu="${act}" aria-label="${t}">${opts.map(([v, l]) => `<option value="${v}"${val === v ? ' selected' : ''}>${l}</option>`).join('')}</select>${sv('<path d="M8 10l4-4 4 4M8 14l4 4 4-4"/>', 15)}</span></label>`;
  const choix = (act, opts, val) => `<div class="rg-seg">${opts.map(([v, l]) => `<button data-act="${act}-${v}" aria-pressed="${val === v}">${l}</button>`).join('')}</div>`;
  const inter = (k, i, t, s) => `<div class="rg-l">${ic(ICO[i])}<span class="rg-t">${t}${s ? `<small>${s}</small>` : ''}</span>${etat.heures[k] ? `<label class="rg-heure${n[k] ? '' : ' eteint'}" data-heure-de="${k}"><input type="time" value="${etat.heures[k]}" data-heure="${k}" aria-label="Heure : ${t}"><span>${etat.heures[k].replace(/^0/, '').replace(':', ' h ')}</span></label>` : ''}<button class="inter" role="switch" aria-checked="${n[k]}" data-act="notif-${k}" aria-label="${t}"></button></div>`;
  const lien = (attr, i, t, v = '') => `<button class="rg-l" ${attr}>${ic(ICO[i])}<span class="rg-t">${t}</span>${v ? `<span class="rg-v">${v}</span>` : ''}${ch}</button>`;
  const bloc = (i, t, contenu) => `<div class="rg-l rg-col"><span class="rg-lt">${ic(ICO[i])}<span class="rg-t">${t}</span></span>${contenu}</div>`;
  /* réseaux de Doxologie (pied de page) */
  const RS = [
    ['Site doxologie.fr', 'href="https://doxologie.fr" target="_blank" rel="noopener"', '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z"/>'],
    ['YouTube', 'data-go="videos"', '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9v6l5.2-3z" fill="currentColor" stroke="none"/>'],
    ['Instagram', 'data-act="bientot"', '<rect x="4" y="4" width="16" height="16" rx="4.8"/><circle cx="12" cy="12" r="3.8"/><circle cx="16.9" cy="7.1" r=".9" fill="currentColor" stroke="none"/>'],
    ['Discord', 'data-act="bientot"', '<path d="M8.3 6.2A15 15 0 0112 5.6c1.3 0 2.5.2 3.7.6l.6-1c1.5.3 2.8.8 4 1.5 1.8 2.8 2.6 5.8 2.4 9.4a14 14 0 01-4.4 2.2l-1-1.6m-10.6 0l-1 1.6A14 14 0 011.3 16.1C1.1 12.5 1.9 9.5 3.7 6.7c1.2-.7 2.5-1.2 4-1.5l.6 1"/><path d="M6.8 15.8c3.3 1.6 7.1 1.6 10.4 0"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/>']
  ];
  const reseau = ([t, attr, d]) => attr.startsWith('href') ? `<a class="rg-rs" ${attr} aria-label="${t}">${sv(d, 20)}</a>` : `<button class="rg-rs" ${attr} aria-label="${t}">${sv(d, 20)}</button>`;
  /* thème : quatre petits écrans à toucher */
  const mini = '<i></i><i></i><i></i>';
  const themes = [['auto', 'Auto'], ['clair', 'Clair'], ['sombre', 'Sombre'], ['profond', 'Noir']].map(([v, l]) => `<button data-act="theme-${v}" aria-pressed="${etat.theme === v}"><span class="rt-e rt-${v}">${v === 'auto' ? `<span>${mini}</span><span>${mini}</span>` : `<span>${mini}</span>`}</span>${l}</button>`).join('');
  return `<div class="rg rg-neuf">
    <h2 class="titre2 rg-titre2">Réglages</h2>

    <div class="rg-themes" role="group" aria-label="Thème">${themes}</div>

    <p class="rg-h">Général</p>
    <div class="rg-g">
      ${menu('langue', 'Langue', 'langue', [['fr', 'Français'], ['en', 'English']], etat.langue === 'en' ? 'en' : 'fr')}
      ${menu('cal', 'Calendrier', 'cal', [['revise', 'Révisé'], ['julien', 'Julien']], etat.calendrier)}
      ${menu('lune', 'Début du jour', 'debut', [['minuit', 'À minuit'], ['vepres', 'Aux vêpres (18 h)']], debutJour)}
      ${menu('cal', 'Début de semaine', 'semaine', [['lundi', 'Lundi'], ['dimanche', 'Dimanche']], etat.semaine)}
      ${menu('lecture', 'Usage des lectures', 'usage', [['grec', 'Grec'], ['slave', 'Slave']], etat.usage)}
      ${lien('data-act="reglages-bible"', 'livre', 'Réglages de la Bible')}
    </div>
    <p class="rg-note">Usage des lectures : dans le doute, demandez à votre paroisse.</p>

    <p class="rg-h">Notifications</p>
    <div class="rg-g">
      ${inter('matin', 'soleil', 'Le matin', 'Prière du matin, saint et lectures')}${inter('verset', 'livre', 'Verset du jour', '')}${inter('soir', 'lune', 'Le soir', 'Prière du soir')}${inter('fetes', 'poisson', 'Jeûnes et fêtes', '')}${inter('annonces', 'video', 'Nouvelles vidéos', '')}
    </div>

    <p class="rg-h">Aide</p>
    <div class="rg-g">
      <a class="rg-l" href="mailto:contact@doxologie.fr">${ic(ICO.lettre)}<span class="rg-t">Nous contacter<small>contact@doxologie.fr</small></span>${ch}</a>
      ${lien('data-act="signaler"', 'signal', 'Signaler un problème')}
      ${lien('data-act="tuto"', 'guide', 'Revoir la visite guidée')}${lien('data-act="onb-bienvenue"', 'fete', 'Revoir l’accueil')}${lien('data-act="onb-nouv"', 'soleil', 'Nouveautés de l’app')}
    </div>

    <p class="rg-h">À propos</p>
    <div class="rg-g">
      ${lien('data-act="merci"', 'merci', 'Remerciements')}
      ${lien('data-go="credits"', 'credits', 'Crédits des images')}
    </div>

    <div class="rg-g rg-g2"><button class="rg-l rg-rouge" data-act="raz"><span class="rg-t">Remettre à zéro la progression de lecture</span></button></div>

    <div class="rg-fin">
      <img class="rg-logo" src="v/logo-couleur.svg" alt="">
      <p class="rg-nom">Doxologie</p>
      <div class="rg-reseaux">${RS.map(reseau).join('')}</div>
      <p class="rg-pied">${etat.compte && !IN.actif ? 'Vos réglages sont enregistrés sur votre compte.' : 'Gratuite, avec ou sans compte. Sans compte, vos réglages restent sur cet appareil.'}</p>
    </div>
  </div>`;
} };

/* Listes de la carte */
const MODES = { paroisses: ['Églises', 319], saints: ['Saints', 2067], reliques: ['Reliques', 243] };
const ICO_MODE = { paroisses: sv('<path d="M12 2v3M10.5 3.5h3"/><path d="M12 5c3 2.4 4.6 4.5 4.6 6.6H7.4C7.4 9.5 9 7.4 12 5z"/><path d="M6 21v-9.4h12V21M3 21h18M10.5 21v-3.6a1.5 1.5 0 013 0V21"/>', 24), saints: sv('<ellipse cx="12" cy="4.4" rx="4.2" ry="1.7"/><circle cx="12" cy="10.6" r="3"/><path d="M5.5 21c0-3.8 2.8-6.1 6.5-6.1s6.5 2.3 6.5 6.1z"/>', 24), reliques: sv('<path d="M12 2.5l8 9.5-8 9.5-8-9.5z"/><path d="M12 7.6v8.8M9.2 10.6h5.6"/>', 24) };
const segCarte = (mode, sombreActif) => `<div class="seg seg-carte" style="border:0;${sombreActif ? 'background:var(--carte);box-shadow:var(--ombre)' : ''}">${Object.entries(MODES).map(([k, [l, n]]) => `<button data-act="mode-${k}" aria-pressed="${k === mode ? 'true' : 'false'}" style="${k === mode ? '' : 'color:var(--doux)'}"><span class="sc-i">${ICO_MODE[k]}</span><span>${l}</span> <em>${n.toLocaleString('fr-FR')}</em></button>`).join('')}</div>`;
/* ---------- Notifications (cloche du menu du compte) : les derniers rappels et annonces, groupés par jour ---------- */
const NOTIFS_DEMO = () => {
  const s = D.SAINTS[(D.JOURS[AUJ] || {}).une] || D.SAINTS.alypios, v = ((window.VIDEOS || {}).hero || [])[0];
  const vj = versetJour(AUJ);
  return [
    ['Aujourd’hui', [
      ...(etat.notifs.verset ? [{ id: 'verset-' + cleJour(dateVerset(AUJ)), ic: 'livre', t: 'Verset du jour', h: etat.heures.verset.replace(/^0/, ''), x: `${cite(vj.t)} ${vj.ref}`, go: vj.prologue ? 'prologue-' + vj.prologue : 'aujourdhui' }] : []),
      { id: 'saint', img: s.medaillon || s.image, t: 'Saint du jour', h: '7:30', x: s.nom, go: 'saint-' + ((D.JOURS[AUJ] || {}).une || 'alypios') },
      { id: 'lectures', ic: 'lecture', t: 'Lectures du jour', h: '7:30', x: 'L’Apôtre et l’Évangile de ce jeudi', go: 'lecture-apotre' }]],
    ['Hier', [
      { id: 'soir', ic: 'lune', t: 'Prière du soir', h: '21:00', x: 'Seigneur, accorde-nous de passer cette nuit sans péché.', go: 'prieres' },
      { id: 'jeune', ic: 'poisson', t: 'Jeûne de la Nativité', h: '7:30', x: 'Aujourd’hui, vin et huile sont permis.', go: 'calendrier' }]],
    ['Cette semaine', [
      ...(v ? [{ id: 'video', ic: 'video', t: 'Nouvelle vidéo', h: 'lun.', x: v.t, go: 'videos' }] : []),
      { id: 'annonce', logo: true, t: 'Doxologie', h: 'dim.', x: 'La nouvelle version de l’app est arrivée : Bible, carte des églises et prières en un clic.', go: 'aujourdhui' }]]
  ];
};
PAGES.notifications = { haut: 'fermer', rendre() {
  const ICO = {
    livre: '<path d="M12 6.4C9.9 5 7.2 4.5 3.8 4.8v13.5c3.4-.3 6.1.2 8.2 1.6zM12 6.4c2.1-1.4 4.8-1.9 8.2-1.6v13.5c-3.4-.3-6.1.2-8.2 1.6z"/>',
    lecture: '<path d="M5 4.5h10.5L19 8v11.5H5z"/><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4"/>',
    lune: '<path d="M19 14.5A7.5 7.5 0 019.5 5a7.5 7.5 0 109.5 9.5z"/>',
    poisson: '<path d="M21.5 12c-1.8-3.4-4.6-5.4-8-5.4S7.4 8.6 6.2 12c1.2 3.4 3.9 5.4 7.3 5.4s6.2-2 8-5.4z"/><path d="M6.2 12L2.5 8v8z"/><circle cx="16.8" cy="11" r="1" fill="currentColor" stroke="none"/>',
    video: '<rect x="3.5" y="6" width="17" height="12" rx="3"/><path d="M10.5 9.5v5l4.2-2.5z" fill="currentColor"/>'
  };
  const pastille = n => n.img ? `<span class="nf-i nf-img"><img src="${n.img}" alt=""></span>` : n.logo ? `<span class="nf-i nf-logo"><img src="v/logo-couleur.svg" alt=""></span>` : `<span class="nf-i">${sv(ICO[n.ic], 18)}</span>`;
  const ligne = (n, nouv) => { const lue = !nouv || etat.nfLues.includes(n.id);
    return `<button class="rg-l nf-l${lue ? '' : ' nf-nouv'}" data-go="${n.go}" data-nf="${n.id}">${pastille(n)}<span class="rg-t"><span class="nf-tt"><b>${esc(n.t)}</b><time>${n.h}</time></span><small>${esc(n.x)}</small></span>${lue ? '' : '<i class="nf-pt" aria-label="Non lue"></i>'}</button>`; };
  const groupes = etat.nfVidees ? [] : NOTIFS_DEMO();
  return `<div class="rg nf">
    <h2 class="titre2 rg-titre2"><span class="l1">Vos</span><span class="l2">notifications</span></h2>
    ${groupes.length ? `<div class="nf-outils"><button class="nf-prefs" data-act="nf-prefs">${sv(I_ROUAGE, 17)}Préférences</button><button class="nf-eff" data-act="nf-effacer">Tout effacer</button></div>` : ''}
    ${groupes.length ? `<div class="nf-liste">${groupes.map(([titre, l]) => `<p class="rg-h">${titre}</p><div class="rg-g">${l.map(n => ligne(n, titre === 'Aujourd’hui')).join('')}</div>`).join('')}
    <p class="rg-note">Choisissez les rappels et leurs heures dans les préférences.</p></div>`
    : `<div class="nf-vide"><span class="nf-vide-i">${I.cloche}</span><p class="nf-vide-t">Aucune notification</p><p class="nf-vide-s">Les rappels du verset et du saint du jour, des lectures et des prières, et les annonces de Doxologie apparaîtront ici.</p><button class="nf-prefs" data-act="nf-prefs">${sv(I_ROUAGE, 17)}Choisir mes rappels</button></div>`}
  </div>`;
} };
/* toucher une notification : elle passe en « lue » (le point disparaît), puis la page visée s'ouvre */
document.addEventListener('click', e => { const b = e.target.closest('[data-nf]'); if (!b) return; const id = b.dataset.nf;
  if (!etat.nfLues.includes(id)) { etat.nfLues.push(id); ecrire('nfLues', etat.nfLues); } }, true);
/* Liste : lieux triés par proximité, par ville ou de A à Z */
const LI_PIN = sv('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>', 14);
function listeElements(mode) {
  if (mode === 'paroisses') return D.PAROISSES.map((p, i) => {
    const d = km(MA_POS, p.pos), moi = etat.paroisse === p.nom;
    return { pos: p.pos, d, nom: p.nom, ville: villeDe(p.pos), cle: p.nom + ' ' + p.adresse + ' ' + p.juridiction,
      html: `<article class="li-eg fiche-ouvre" data-go="eglise-${i}" data-cherche="${esc(p.nom + ' ' + p.adresse + ' ' + p.juridiction)}">
        <div class="li-img"><img src="${p.image}" alt="" loading="lazy"><span class="li-jur">${esc(p.juridiction)}</span>${btnFav('p:' + i)}<span class="li-d">${LI_PIN}${fmtKm(d)}</span></div>
        <div class="li-c"><h3>${esc(nomParoisse(p.nom))}</h3><p>${esc(p.adresse.split(' · ')[0])}</p>
        <div class="li-tags"><span>${esc(p.langues)}</span><span>${esc(p.calendrier)} calendrier</span>${moi ? '<span class="li-moi">Mon église</span>' : ''}</div>
        <div class="li-act"><button class="li-choisir${moi ? ' on' : ''}" data-act="choisir-paroisse" data-nom="${esc(p.nom)}" aria-pressed="${moi}">${moi ? sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 15) + 'Mon église' : 'En faire mon église'}</button><a class="li-iti" href="https://maps.apple.com/?q=${encodeURIComponent(p.adresse.split(' · ')[0])}" target="_blank" rel="noopener">${I.nav}Itinéraire</a></div></div></article>` };
  });
  if (mode === 'saints') return D.SAINTS_GAULOIS.map(sa => {
    const idx = POS_SAINTS.findIndex(p => INFO_SAINTS[p[2]] && INFO_SAINTS[p[2]].g === sa.nom || p[2] === sa.nom);
    const pos = idx >= 0 ? [POS_SAINTS[idx][0], POS_SAINTS[idx][1]] : null;
    return { pos, d: pos ? km(MA_POS, pos) : 9999, nom: sa.nom, ville: pos ? villeDe(pos) : (sa.lieu || 'Autres lieux'), cle: sa.nom + ' ' + sa.lieu,
      html: `<div class="li-l li-saint" data-cherche="${esc(sa.nom + ' ' + sa.lieu)}"><button class="li-main" ${idx >= 0 ? `data-act="saint-vie-${idx}"` : 'data-act="bientot"'}><span class="li-med">${sa.image ? `<img src="${sa.image}" alt="" loading="lazy">` : `<b>${sa.nom.replace(/^(Saint|Sainte|Ste?|Saints) /, '')[0]}</b>`}</span><span class="li-t"><em>${sa.fete}</em><b>${esc(sa.nom)}</b><small>${sa.cat} · ${sa.siecle}</small><span class="li-lieu">${LI_PIN}${esc(sa.lieu)}</span></span></button>${idx >= 0 ? btnFav('s:' + idx) : ''}</div>` };
  });
  return D.RELIQUES.map((r, i) => {
    const pos = r.pos, ac = !!etat.badges[r.id];
    return { pos, d: pos ? km(MA_POS, pos) : 9999, nom: r.nom, ville: pos ? villeDe(pos) : 'Autres lieux', cle: r.nom + ' ' + r.objet + ' ' + r.lieu + ' ' + r.region,
      html: `<div class="li-l li-rel" data-cherche="${esc(r.nom + ' ' + r.objet + ' ' + r.lieu + ' ' + r.region)}"><button class="li-main" data-go="relique-${i}"><span class="li-med li-med-rel">${r.image ? `<img src="${r.image}" alt="" loading="lazy">` : ''}<span class="li-badge">${badgeSvg(r, ac, r.image ? 30 : 52)}</span></span><span class="li-t"><em>${ac ? 'Badge récolté' : 'À vénérer'}</em><b>${esc(r.objet)}</b><small>${esc(r.nom)}</small><span class="li-lieu">${LI_PIN}${esc(r.lieu)}</span></span></button>${btnFav('r:' + r.id)}</div>` };
  });
}
function listeCartes(mode) {
  const tri = etat.triListe || 'proche', l = listeElements(mode);
  if (tri === 'az') l.sort((x, y) => x.nom.localeCompare(y.nom, 'fr'));
  else l.sort((x, y) => x.d - y.d);
  if (tri !== 'ville') return `<div class="li-grp">${l.map(x => x.html).join('')}</div>`;
  const g = {}; l.forEach(x => (g[x.ville] = g[x.ville] || []).push(x));
  const vs = Object.keys(g).sort((x, y) => x === 'Autres lieux' ? 1 : y === 'Autres lieux' ? -1 : x.localeCompare(y, 'fr'));
  return vs.map(v => `<section class="li-ville"><h2 class="li-h"><span>${esc(v)}</span><i>${g[v].length}</i></h2><div class="li-grp">${g[v].map(x => x.html).join('')}</div></section>`).join('');
}
const TRIS = [['proche', 'Près de vous'], ['ville', 'Par ville'], ['az', 'A – Z']];
PAGES.liste = { onglet: 'carte', haut: 'retour', image: true, rendre(mode) {
  mode = MODES[mode] ? mode : 'paroisses';
  const t = { paroisses: ['Autour de vous', 'Les églises', '', 'Rechercher une ville, une église'],
    saints: ['En France', 'Saints', 'gaulois', 'Rechercher un saint, une ville'],
    reliques: ['En France', 'Reliques', 'à vénérer', 'Un saint, une relique, une ville'] }[mode];
  const n = { paroisses: D.PAROISSES.length, saints: D.SAINTS_GAULOIS.length, reliques: D.RELIQUES.length }[mode];
  const fond = { paroisses: D.PAROISSES[0] && D.PAROISSES[0].image, saints: (D.SAINTS_GAULOIS.find(x => x.image) || {}).image, reliques: (D.RELIQUES.find(x => x.image) || {}).image }[mode] || '';
  return `<div class="li-page">
    <header class="li-hero"><img src="${fond}" alt=""><div class="li-hero-t"><p class="liste-sur">${t[0]}</p><h1 class="li-titre">${t[1]}${t[2] ? `<br><span>${t[2]}</span>` : ''}</h1></div></header>
    <div class="li-corps">
    <div class="li-cover"></div><div class="li-stick"><div class="li-stick-in"><div class="li-seg">${segCarte(mode)}</div><label class="champ li-champ2">${I.loupe}<input id="cherche-liste2" type="search" placeholder="${t[3]}" aria-label="${t[3]}"></label><button class="li-loupe" data-act="li-loupe" aria-label="Rechercher">${I.loupe}${sv('<path d="M6 6l12 12M18 6L6 18"/>', 20)}</button></div></div>
    <div style="height:6px"></div>
    <div class="pad li-barre"><label class="champ">${I.loupe}<input id="cherche-liste" type="search" placeholder="${t[3]}" aria-label="${t[3]}"></label></div>
    <div class="li-tris">${TRIS.map(([k, l]) => `<button data-act="li-tri-${k}" aria-pressed="${(etat.triListe || 'proche') === k}">${l}</button>`).join('')}</div>
    <p class="pad li-compte" id="compte-liste">${n} lieu${n > 1 ? 'x' : ''} dans la démo</p>
    <div id="cartes-liste" class="pad li-liste">${listeCartes(mode)}</div>
    </div>
    <button class="flottant" data-fixe data-go="carte-${mode}">${I.carteLivre}Carte</button>
  </div>`;
} };

/* Carte */
const proj = (lat, lon) => [(lon - F.lon0) * F.k * F.c, (F.lat0 - lat) * F.k];
const POS_SAINTS = [[48.85, 2.35, 'Saint Denis de Paris'], [47.39, 0.69, 'Saint Martin de Tours'], [49.26, 4.03, 'Saint Rémi de Reims'], [43.51, 7.05, 'Saint Vincent de Lérins'], [48.846, 2.348, 'Sainte Geneviève de Paris'], [47.82, 6.38, 'Saint Colomban'], [47.80, 3.57, 'Saint Germain d’Auxerre'], [46.58, 0.34, 'Saint Hilaire de Poitiers'], [45.76, 4.83, 'Saints Martyrs de Lyon'], [43.29, 5.37, 'Saint Jean Cassien'], [45.04, 3.88, 'Saint Georges du Velay'], [44.60, 2.40, 'Sainte Foy de Conques'], [48.44, 1.49, 'Saint Lubin de Chartres'], [43.68, 4.63, 'Saint Césaire d’Arles'], [47.47, 3.75, 'Sainte Marie-Madeleine (Vézelay)'], [43.61, 1.44, 'Saint Saturnin de Toulouse'], [45.83, 1.26, 'Saint Martial de Limoges'], [46.81, 1.69, 'Saint Ursin de Bourges']];
const INFO_SAINTS = {
  'Saint Denis de Paris': { g: 'Saint Denis de Paris', t: 'Premier évêque de Paris, martyr', x: 'Envoyé évangéliser Lutèce, il est martyrisé vers 250 sur la colline de Montmartre.', v: 'Envoyé évangéliser Lutèce au IIIe siècle, Denis devient le premier évêque de Paris. Arrêté avec ses compagnons Rustique et Éleuthère, il est martyrisé vers 250 sur la colline qui prendra le nom de Montmartre. Une basilique s’élève ensuite sur son tombeau, à Saint-Denis.' },
  'Saint Martin de Tours': { g: 'Saint Martin de Tours', r: 'martin', t: 'Évêque de Tours, apôtre des Gaules', x: 'Ancien soldat romain, il partage son manteau avec un pauvre à Amiens puis devient évêque de Tours.', v: 'Soldat romain, Martin partage son manteau avec un pauvre aux portes d’Amiens. Baptisé, il fonde le monastère de Ligugé puis devient évêque de Tours en 371. Il évangélise les campagnes des Gaules et meurt en 397. Son tombeau est l’un des grands lieux de pèlerinage de l’Occident.' },
  'Saint Rémi de Reims': { g: 'Saint Rémi de Reims', t: 'Évêque de Reims', x: 'Il baptise le roi Clovis, vers 496, et fait entrer le peuple franc dans l’Église.', v: 'Évêque de Reims pendant plus de soixante ans, Rémi baptise le roi Clovis vers 496. Ce baptême ouvre au peuple franc le chemin de l’Église. Il meurt au début du VIe siècle.' },
  'Saint Vincent de Lérins': { t: 'Moine de Lérins', x: 'Moine de l’île de Lérins, il laisse la célèbre règle de la foi : ce qui a été cru partout, toujours et par tous.', v: 'Moine de l’abbaye de Lérins, Vincent écrit vers 434 le Commonitorium. Il y donne une règle pour reconnaître la foi de l’Église : ce qui a été cru partout, toujours et par tous. Il meurt avant le milieu du Ve siècle.' },
  'Sainte Geneviève de Paris': { g: 'Sainte Geneviève de Paris', r: 'genevieve', t: 'Patronne de Paris', x: 'Par sa prière et son courage, elle rassure les Parisiens lorsque Attila approche, en 451.', v: 'Consacrée à Dieu dès l’enfance, Geneviève vit à Paris par la prière et le jeûne. En 451, alors que les Parisiens veulent fuir devant Attila, elle les exhorte à prier : la ville est épargnée. Elle meurt vers 502 et devient la patronne de Paris.' },
  'Saint Colomban': { g: 'Saint Colomban le Jeune', t: 'Moine missionnaire venu d’Irlande', x: 'Moine irlandais, il fonde les monastères d’Annegray, de Luxeuil puis de Bobbio.', v: 'Moine irlandais, Colomban arrive en Gaule vers 590. Il fonde les monastères d’Annegray et de Luxeuil, puis, exilé, celui de Bobbio en Italie, où il meurt en 615. Sa règle exigeante marque le monachisme occidental.' },
  'Saint Germain d’Auxerre': { r: 'germain', t: 'Évêque d’Auxerre', x: 'Ancien gouverneur devenu évêque, il se rend en Bretagne pour défendre la foi contre l’hérésie pélagienne.', v: 'Haut fonctionnaire devenu évêque d’Auxerre en 418, Germain se rend deux fois en Bretagne pour défendre la foi contre le pélagianisme. Il est l’un des évêques les plus écoutés des Gaules du Ve siècle.' },
  'Saint Hilaire de Poitiers': { r: 'hilaire', t: 'Évêque de Poitiers, docteur de l’Église', x: 'Exilé en Orient pour avoir défendu la foi de Nicée, on l’appelle l’Athanase de l’Occident.', v: 'Évêque de Poitiers, Hilaire défend la foi de Nicée contre les ariens. Exilé en Orient, il y découvre les hymnes et la théologie grecques. De retour en Gaule, il écrit son traité sur la Trinité. Il meurt en 367 ; Martin avait fondé Ligugé près de lui.' },
  'Saints Martyrs de Lyon': { t: 'Martyrs de 177', x: 'Pothin, Blandine et leurs compagnons meurent à Lyon en 177, parmi les premiers martyrs des Gaules.', v: 'En 177, la communauté chrétienne de Lugdunum subit une persécution. L’évêque Pothin, déjà très âgé, et la jeune esclave Blandine comptent parmi les martyrs. Leur témoignage nous est conservé dans une lettre des Églises de Lyon et de Vienne.' },
  'Saint Jean Cassien': { r: 'cassien', t: 'Moine, fondateur de Saint-Victor', x: 'Il apporte aux Gaules l’enseignement des Pères du désert et fonde l’abbaye Saint-Victor, à Marseille.', v: 'Formé auprès des moines d’Égypte, Jean Cassien s’installe à Marseille vers 415 et y fonde les monastères Saint-Victor. Ses Institutions et ses Conférences font connaître à l’Occident la vie des Pères du désert. Il meurt vers 435.' },
  'Saint Georges du Velay': { t: 'Évêque du Velay', x: 'Selon la tradition, évêque et évangélisateur du Velay.', v: 'Selon la tradition locale, Georges est l’évêque qui a évangélisé le Velay. Sa mémoire est gardée au Puy et dans les villages alentour.' },
  'Sainte Foy de Conques': { r: 'foy', t: 'Jeune martyre d’Agen', x: 'Jeune fille martyrisée à Agen vers 303, elle repose à Conques, étape du chemin de Compostelle.', v: 'Foy est une jeune chrétienne d’Agen, martyrisée vers 303 sous Dioclétien. Ses reliques sont conservées à Conques, dans une statue-reliquaire d’or, et attirent depuis des siècles les pèlerins en route vers Compostelle.' },
  'Saint Lubin de Chartres': { t: 'Évêque de Chartres', x: 'Ancien berger devenu moine puis évêque de Chartres au VIe siècle.', v: 'Lubin est d’abord berger puis moine. Il devient évêque de Chartres au VIe siècle et meurt vers 556. La crypte de la cathédrale garde son souvenir.' },
  'Saint Césaire d’Arles': { t: 'Évêque d’Arles', x: 'Grand prédicateur, il dirige l’Église d’Arles de 502 à 542 et fonde un monastère de femmes.', v: 'Moine de Lérins, Césaire devient évêque d’Arles en 502. Il préside plusieurs conciles, prêche avec simplicité et fonde un monastère de femmes pour sa sœur Césarie. Il meurt en 542.' },
  'Sainte Marie-Madeleine (Vézelay)': { r: 'vezelay', t: 'Myrophore, égale aux apôtres', x: 'Première témoin de la Résurrection. À Vézelay, on vénère ses reliques depuis le Moyen Âge.', v: 'Marie-Madeleine est la première à voir le Christ ressuscité et à l’annoncer aux apôtres. Une tradition médiévale place ses reliques à Vézelay, dont la basilique devient un grand lieu de pèlerinage.' },
  'Saint Saturnin de Toulouse': { r: 'saturnin', t: 'Premier évêque de Toulouse, martyr', x: 'Envoyé à Toulouse au IIIe siècle, il est martyrisé, attaché à un taureau, vers 250.', v: 'Premier évêque de Toulouse, Saturnin est arrêté vers 250 et martyrisé, attaché à un taureau. Sur son tombeau s’élève la basilique Saint-Sernin, l’une des grandes églises romanes d’Occident.' },
  'Saint Martial de Limoges': { t: 'Premier évêque de Limoges', x: 'Évangélisateur du Limousin, selon la tradition envoyé en Gaule au IIIe siècle.', v: 'Selon Grégoire de Tours, Martial est l’un des sept évêques envoyés évangéliser les Gaules au IIIe siècle. Il devient le premier évêque de Limoges.' },
  'Saint Ursin de Bourges': { t: 'Premier évêque de Bourges', x: 'Évangélisateur du Berry, selon la tradition envoyé en Gaule au IIIe siècle.', v: 'Selon Grégoire de Tours, Ursin est l’un des évêques envoyés évangéliser les Gaules. Il devient le premier évêque de Bourges.' }
};
const POS_RELIQUES = D.RELIQUES.map(r => r.pos);
PAGES.carte = { onglet: 'carte', plein: true, rendre(mode) {
  mode = MODES[mode] ? mode : 'paroisses';
  const filtres = { paroisses: ['Juridiction', 'Langue', 'Calendrier'], saints: ['Siècle', 'Catégorie'], reliques: ['Nature', 'Région'] }[mode];
  return `<div class="carte-fond" id="carte"></div>
  <div class="carte-tiroir${etat.tiroir ? ' ouvert' : ''}${etat.tiroirPlie ? ' plie' : ''}">
    <button class="ti-poignee" data-act="tiroir" aria-label="Plier ou déplier"><i></i></button>
    <button class="ti-plier" data-act="tiroir-plier" aria-label="Déplier le panneau">${sv('<path d="M6 9l6 6 6-6"/>', 20)}</button>
    <div class="carrousel ti-rang"><button class="ti-cherche" data-act="carte-cherche" aria-label="Rechercher">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 21)}<span>${{ paroisses: 'Rechercher une église', saints: 'Rechercher un saint', reliques: 'Rechercher une relique' }[mode]}</span></button><button class="ti-reglages" data-act="tiroir" aria-label="Filtres">${sv('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', 22)}</button></div>
    <div class="ti-corps"><div class="ti-corps-in"><div class="ti-onglets" style="--to:${Object.keys(MODES).indexOf(mode)};--from:${window._ti == null ? Object.keys(MODES).indexOf(mode) : window._ti}"><span class="ti-ind ti-ind-${mode}"></span>${Object.entries(MODES).map(([k, [l]]) => `<button data-act="mode-${k}" aria-pressed="${k === mode ? 'true' : 'false'}"><span class="ti-i">${ICO_MODE[k]}</span><span class="ti-l">${l}</span></button>`).join('')}</div><div class="ti-outils"><button class="ti-o" data-act="journal" aria-label="Journal de voyage">${sv(ICO_JOURNAL, 21)}<span>Journal</span></button><button class="ti-o" data-act="favoris" aria-label="Favoris">${sv(ICO_COEUR, 21)}<span>Favoris</span></button><button class="ti-o" data-go="liste-${mode}" aria-label="Liste">${I.liste}<span>Liste</span></button><button class="ti-o" data-act="ma-position" aria-label="Ma position">${I.position}<span>Position</span></button></div>${(window._ti = Object.keys(MODES).indexOf(mode), '')}
    <div class="ti-fw">    <div class="ti-filtres">${filtres.map(f => `<button class="ti-f" data-act="${f === 'Juridiction' ? 'juridiction' : 'filtre-liste'}">${f === 'Juridiction' && etat.filtreJur ? esc(etat.filtreJur) : f}${I.bas}</button>`).join('')}</div></div>
  </div></div></div>
  <div id="fiche-epingle"></div>`;
}, apres(mode) { dessinerCarte(MODES[mode] ? mode : 'paroisses'); } };

/* icônes des épingles, style iOS : glyphes pleins et arrondis (croix orthodoxe, saint auréolé, flamme de lampade) */
const icoEglise = () => `<image href="v/icones/paroisse-blanc.webp" x="-7.5" y="-7.5" width="15" height="15"/>`;
const icoSaint = `<g fill="#fff"><path d="M0-9.4a4.9 4.9 0 0 1 4.9 4.9H3.3a3.3 3.3 0 0 0-6.6 0H-4.9A4.9 4.9 0 0 1 0-9.4z" opacity=".85"/><circle cy="-3.3" r="2.6"/><path d="M-5.4 7.8c0-3.4 2.4-5.6 5.4-5.6s5.4 2.2 5.4 5.6c0 .6-.4.9-.9.9H-4.5c-.5 0-.9-.3-.9-.9z"/></g>`;
const icoRelique = () => `<g fill="#fff"><path d="M.4-9.2c.3 2.3 1.8 3.4 3.1 5 1.2 1.5 1.9 3.1 1.9 4.9C5.4 3.9 3 6.6 0 6.6S-5.4 3.9-5.4.7c0-2 1-3.8 2.5-5-.1 1.4.4 2.6 1.4 3.2-.3-3 .4-6.2 1.9-8.1z"/></g>`;
function dessinerCarte(mode) {
  const el = $('#carte'); if (!el) return;
  const sombre = document.documentElement.dataset.dx === 'sombre';
  const sat = etat.fondCarte === 'satellite';
  if (LM.carte) { LM.carte.remove(); LM.carte = null; LM.marq = []; }
  if (window.L) { document.body.classList.remove('carte-dessin', 'carte-sat'); return carteLeaflet(el, sombre, mode, sat); }
  document.body.classList.toggle('carte-sat', sat);
  const dessin = mode === 'reliques' && !sat;
  document.body.classList.toggle('carte-dessin', dessin);
  const terre = sat ? '#55663f' : dessin ? (sombre ? '#2f4a3a' : '#cdeaa9') : sombre ? '#2a2f2a' : '#eef1e6', voisins = sat ? '#48573a' : dessin ? (sombre ? '#3a3d34' : '#f1e8cf') : sombre ? '#252825' : '#e7e9df', bord = sat ? 'rgba(255,255,255,.45)' : dessin ? (sombre ? '#4d5a52' : '#ffffff') : sombre ? '#55595a' : '#c9b6c9';
  let pins = '', nPin = 0;
  const pin = (lat, lon, coul, icone, data) => { const [x, y] = proj(lat, lon); nPin++; return `<g class="epingle" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})" ${data}><g class="ep-in" style="animation-delay:${Math.min(600, (nPin * 9) % 620)}ms"><circle r="13" fill="#fff"/><circle r="11.6" fill="${coul}"/><circle r="11.6" fill="url(#ep-lum)"/>${icone}</g></g>`; };
  if (mode === 'paroisses') {
    let k = 0;
    D.VILLES.forEach(([la, lo, nb]) => { for (let i = 0; i < nb; i++) { k++; const j = D.JURIDICTIONS[(k * 7 + i * 3) % D.JURIDICTIONS.length]; if (etat.filtreJur && j[0] !== etat.filtreJur) continue; const dx = ((k * 37) % 11 - 5) * .06, dy = ((k * 53) % 9 - 4) * .05; pins += pin(la + dy, lo + dx, j[1], icoEglise(j[1]), `data-act="epingle-anon-${(la + dy).toFixed(4)}_${(lo + dx).toFixed(4)}_${encodeURIComponent(j[0])}"`); } });
    D.PAROISSES.forEach((p, i) => { if (!etat.filtreJur || p.juridiction.includes(etat.filtreJur.split(' ').pop())) pins += pin(p.pos[0], p.pos[1], p.couleur, icoEglise(p.couleur), `data-act="epingle-par-${i}"`); });
  } else if (mode === 'saints') {
    POS_SAINTS.forEach(([la, lo, n], i) => { pins += pin(la, lo, '#b8902a', icoSaint, `data-act="epingle-saint-${i}"`); });
  } else {
    D.RELIQUES.forEach((r, i) => { pins += pinBadge(r, i); });
  }
  const [ux, uy] = proj(48.86, 2.33);
  const etiquettes = [['BELGIQUE', 50.6, 4.4], ['LUXEMBOURG', 49.75, 6.1], ['SUISSE', 46.8, 7.6], ['ITALIE', 45.2, 8.6], ['ESPAGNE', 42.0, -3.0], ['ANDORRE', 42.5, 1.5], ['ROYAUME-UNI', 51.3, -1.5], ['ALLEMAGNE', 50.3, 8.0], ['Manche', 50.0, -2.2], ['Golfe de Gascogne', 45.3, -3.8], ['Méditerranée', 42.6, 5.6]];
  el.innerHTML = `<svg id="svg-carte" viewBox="${etat.carte || '40 -420 1060 2200'}" preserveAspectRatio="xMidYMid slice">
    <defs><radialGradient id="ep-lum" cx="50%" cy="18%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    ${sat ? `<defs><filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .18  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in2="SourceGraphic" mode="multiply"/></filter></defs>` : ''}
    <rect x="-2000" y="-2000" width="6000" height="6000" fill="${sat ? '#14324a' : dessin ? (sombre ? '#17303f' : '#a4dbf3') : sombre ? '#1b2a36' : '#cfe6f3'}"/>
    ${dessin ? `<g stroke-linejoin="round" fill="none"><path d="${F.voisins}" stroke="${sombre ? '#21465c' : '#c4ebfa'}" stroke-width="26"/><path d="${F.france}" stroke="${sombre ? '#21465c' : '#c4ebfa'}" stroke-width="26"/></g>` : ''}
    <path d="${F.voisins}" fill="${voisins}" stroke="${bord}" stroke-width="${dessin ? 3.5 : 1}" stroke-linejoin="round"${sat ? ' filter="url(#grain)"' : ''}/>
    <path d="${F.france}" fill="${terre}" stroke="${sat ? 'rgba(255,255,255,.6)' : dessin ? (sombre ? '#6f8f7b' : '#ffffff') : sombre ? '#6b6f70' : '#b9a6bd'}" stroke-width="${dessin ? 5 : 1.4}" stroke-linejoin="round"${sat ? ' filter="url(#grain)"' : ''}/>
    <path d="${F.fleuves}" fill="none" stroke="${sat ? '#1f4a66' : dessin ? (sombre ? '#3b7599' : '#82cdf0') : sombre ? '#2d4a5e' : '#b6d6ea'}" stroke-width="${dessin ? 2.8 : 1.2}" stroke-linecap="round" class="fleuves"/>
    ${dessin ? decorDessin(sombre) : ''}
    ${etiquettes.map(([t, la, lo]) => { const [x, y] = proj(la, lo); const mer = /^[A-Z][a-z]/.test(t); return `<text x="${x}" y="${y}" font-family="Inter,sans-serif" font-size="${mer ? 16 : 18}" ${mer ? 'font-style="italic" fill="#6c97b3"' : `font-weight="700" letter-spacing="2" fill="${sat ? 'rgba(255,255,255,.75)' : sombre ? '#7c6a7c' : '#b77c98'}"`} text-anchor="middle">${t}</text>`; }).join('')}
    ${dessin ? `<path id="rel-chemin" d="${cheminBadges()}" fill="none" stroke="${sombre ? '#ffd98a' : '#e8863a'}" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 12"/>` : ''}
    ${pins}
    <circle id="moi" cx="${ux}" cy="${uy}" r="24" fill="#1d6ff2" stroke="#fff" stroke-width="6"/>
  </svg>`;
  activerGlisse($('#svg-carte'));
  $('#svg-carte').addEventListener('click', e => { if (!e.target.closest('.epingle') && $('#fiche-epingle .ep-fiche')) { epingleRelacher(); ficheEpingle(''); } });
  echellePins();
}
function echellePins() {
  const svg = $('#svg-carte'); if (!svg) return;
  const vb = svg.viewBox.baseVal, k = Math.max(.35, Math.min(2.6, 2.4 * vb.width / 1060));
  $$('.epingle', svg).forEach(g => g.setAttribute('transform', `translate(${g.dataset.x},${g.dataset.y}) scale(${k.toFixed(3)})`));
  const u = $('#moi'); if (u) u.setAttribute('r', (11 * k / 2.4 * 2.2).toFixed(1));
}
function activerGlisse(svg) {
  let vb = svg.viewBox.baseVal, pts = new Map(), dep = null, dist0 = 0, vb0 = null, bouge = false;
  const ech = () => 1 / Math.max(svg.clientWidth / vb.width, svg.clientHeight / vb.height);
  const garder = () => { etat.carte = [vb.x, vb.y, vb.width, vb.height].map(n => n.toFixed(1)).join(' '); };
  svg.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); svg.setPointerCapture(e.pointerId); bouge = false; dep = [e.clientX, e.clientY, vb.x, vb.y]; if (pts.size === 2) { const [a, b] = [...pts.values()]; dist0 = Math.hypot(a[0] - b[0], a[1] - b[1]); vb0 = [vb.x, vb.y, vb.width, vb.height]; } });
  svg.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoomer(dist0 / d, vb0); bouge = true; return; }
    const k = ech(), dx = (e.clientX - dep[0]) * k, dy = (e.clientY - dep[1]) * k;
    if (Math.abs(dx) + Math.abs(dy) > 3) bouge = true;
    vb.x = dep[2] - dx; vb.y = dep[3] - dy;
  });
  const fin = e => { pts.delete(e.pointerId); garder(); if (pts.size === 1) { const [p] = [...pts.values()]; dep = [p[0], p[1], vb.x, vb.y]; } };
  svg.addEventListener('pointerup', fin); svg.addEventListener('pointercancel', fin);
  svg.addEventListener('click', e => { if (bouge) { e.stopPropagation(); e.preventDefault(); } }, true);
  svg.addEventListener('wheel', e => { e.preventDefault(); zoomer(e.deltaY > 0 ? 1.12 : 1 / 1.12); garder(); }, { passive: false });
  function zoomer(f, base) {
    const [x, y, w, h] = base || [vb.x, vb.y, vb.width, vb.height];
    const nw = Math.min(2400, Math.max(160, w * f)), nh = nw * h / w;
    vb.x = x + (w - nw) / 2; vb.y = y + (h - nh) / 2; vb.width = nw; vb.height = nh;
    echellePins();
  }
  window.dxZoomParis = () => { const [px, py] = proj(48.86, 2.33); vb.width = 300; vb.height = 650; vb.x = px - 150; vb.y = py - 325; garder(); };
}
/* ---------- Vraie carte (Leaflet + fond OpenStreetMap) pour les reliques : on zoome jusqu'à la rue, on touche les badges ---------- */
const LM = { carte: null, marq: [], chemin: null, sel: -1 };
function carteLeaflet(el, sombre, mode, sat) {
  el.innerHTML = ''; el.classList.toggle('lm-sat', !!sat);
  const m = L.map(el, { zoomControl: false, attributionControl: true, minZoom: 4, maxZoom: 18, zoomSnap: .25, worldCopyJump: false });
  LM.carte = m; LM.marq = [];
  /* un zoom fait par la personne (molette, pincement, double toucher) replie le bloc du bas */
  const plierBloc = () => { if (etat.tiroirPlie) return; etat.tiroirPlie = true; const t = $('.carte-tiroir'); if (t) { t.classList.add('plie'); } };
  el.addEventListener('wheel', plierBloc, { passive: true });
  el.addEventListener('dblclick', plierBloc);
  el.addEventListener('touchstart', e => { if (e.touches.length > 1) plierBloc(); }, { passive: true });
  if (sat) L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: '© Esri' }).addTo(m);
  else L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(m);
  m.attributionControl.setPrefix(false);
  const pts = mode === 'reliques' ? D.RELIQUES.map(r => r.pos) : [[42.4, -4.6], [51.0, 8.1]];
  const sauve = etat.carteL ? etat.carteL.split(',').map(Number) : null;
  if (sauve) m.setView([sauve[0], sauve[1]], sauve[2]); else m.fitBounds(pts, { paddingTopLeft: [20, 190], paddingBottomRight: [20, 200], maxZoom: 7 });
  m.on('moveend', () => { const c = m.getCenter(); etat.carteL = c.lat.toFixed(4) + ',' + c.lng.toFixed(4) + ',' + m.getZoom(); });
  const pin = (pos, coul, inner, clic, titre) => { const mk = L.marker(pos, { icon: L.divIcon({ className: 'lm-pinw', html: `<span class="lm-pin" style="background:${coul}">${inner}</span>`, iconSize: [36, 36], iconAnchor: [18, 18] }), title: titre || '', keyboard: true }).addTo(m); mk.on('click', e => { L.DomEvent.stopPropagation(e); clic(); }); return mk; };
  /* une église = un petit point de la couleur de sa juridiction, sans icône ; la zone à toucher reste large (36 px) */
  LM.points = {};
  const point = (pos, coul, cle, titre) => { const mk = L.marker(pos, { icon: L.divIcon({ className: 'lm-ptw', html: `<span class="lm-pt" style="--c:${coul}"></span>`, iconSize: [36, 36], iconAnchor: [18, 18] }), title: titre, riseOnHover: true, keyboard: true }).addTo(m); mk.on('click', e => { L.DomEvent.stopPropagation(e); action(cle); }); LM.points[cle] = mk; return mk; };
  const taillePoints = () => el.classList.toggle('lm-loin', m.getZoom() < 8); m.on('zoomend', taillePoints); taillePoints();
  if (mode === 'reliques') {
    LM.chemin = L.polyline([], { color: sombre ? '#ffd98a' : '#e8863a', weight: 4, dashArray: '1 9', lineCap: 'round', opacity: .95 }).addTo(m);
    D.RELIQUES.forEach((r, i) => {
      const mk = L.marker(r.pos, { icon: iconeBadge(r, i), riseOnHover: true, keyboard: true, title: r.objet }).addTo(m);
      mk.on('click', e => { L.DomEvent.stopPropagation(e); action('epingle-rel-' + i); });
      LM.marq.push(mk);
    });
  } else if (mode === 'saints') {
    POS_SAINTS.forEach(([la, lo, n], i) => pin([la, lo], '#b8902a', `<svg viewBox="-12 -12 24 24" width="22" height="22">${icoSaint}</svg>`, () => action('epingle-saint-' + i), n));
  } else {
    let k = 0;
    D.VILLES.forEach(([la, lo, nb]) => { for (let i = 0; i < nb; i++) { k++; const j = D.JURIDICTIONS[(k * 7 + i * 3) % D.JURIDICTIONS.length]; if (etat.filtreJur && j[0] !== etat.filtreJur) continue; const dx = ((k * 37) % 11 - 5) * .06, dy = ((k * 53) % 9 - 4) * .05; point([la + dy, lo + dx], j[1], 'epingle-anon-' + (la + dy).toFixed(4) + '_' + (lo + dx).toFixed(4) + '_' + encodeURIComponent(j[0]), 'Église orthodoxe'); } });
    D.PAROISSES.forEach((p, i) => { if (!etat.filtreJur || p.juridiction.includes(etat.filtreJur.split(' ').pop())) point(p.pos, p.couleur, 'epingle-par-' + i, p.nom).setZIndexOffset(500); });
  }
  const moi = L.circleMarker([48.86, 2.33], { radius: 9, color: '#fff', weight: 3, fillColor: '#1d6ff2', fillOpacity: 1 }).addTo(m);
  m.on('click', () => { if ($('#fiche-epingle .ep-fiche')) { effacerItineraire(); selLeaflet(-1); ficheEpingle(''); } });
  window.dxZoomParis = () => m.flyTo([48.86, 2.33], 13, { duration: .8 });
  majCheminLeaflet();
  setTimeout(() => m.invalidateSize(), 60);
  m.on('click', () => epingleRelacher());
}
const iconeBadge = (r, i) => L.divIcon({ className: 'lm-badge' + (etat.badges[r.id] ? ' ac' : '') + (LM.sel === i ? ' sel' : ''), html: `<span class="lm-in">${badgeSvg(r, !!etat.badges[r.id], 52)}</span>`, iconSize: [52, 52], iconAnchor: [26, 46] });
function majCheminLeaflet() {
  if (!LM.chemin) return;
  const l = D.RELIQUES.filter(r => etat.badges[r.id]).sort((a, b) => etat.badges[a.id] < etat.badges[b.id] ? -1 : 1);
  LM.chemin.setLatLngs(l.map(r => r.pos));
}
function selLeaflet(i) { LM.sel = i; LM.marq.forEach((mk, k) => mk.setIcon(iconeBadge(D.RELIQUES[k], k))); if (i >= 0) LM.marq[i].setZIndexOffset(1000); }

/* panneau de la carte : on le fait glisser du doigt (poignée ou tout le bloc, sauf les boutons) */
document.addEventListener('pointerdown', e => { const t = e.target.closest && e.target.closest('.carte-tiroir'); if (!t) return; const p = e.target.closest('.ti-poignee'); if (!p && e.target.closest('button,input,select,textarea,a')) return; const y0 = e.clientY; const fin = ev => { removeEventListener('pointerup', fin); const dy = ev.clientY - y0; if (Math.abs(dy) > 24) { if (etat.tiroirPlie) { if (dy < 0) { etat.tiroirPlie = false; t.classList.remove('plie'); } } else { etat.tiroir = dy < 0; t.classList.toggle('ouvert', etat.tiroir); } if (p) { p.dataset.glisse = '1'; setTimeout(() => delete p.dataset.glisse, 50); } } }; addEventListener('pointerup', fin); });
document.addEventListener('click', e => { const p = e.target.closest && e.target.closest('.ti-poignee'); if (p && p.dataset.glisse) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
/* ---------- Reliques : badges à collectionner, fiche en bas de la carte, page complète ---------- */
const BLOB = (() => { let d = ''; for (let k = 0; k < 90; k++) { const t = k / 90 * Math.PI * 2, r = 39 + 2.1 * Math.sin(t * 9); d += (k ? 'L' : 'M') + (50 + r * Math.cos(t)).toFixed(1) + ' ' + (50 + r * Math.sin(t)).toFixed(1); } return d + 'Z'; })();
const GLYPHES = {
  couronne: '<ellipse cx="50" cy="55" rx="22" ry="9" fill="none" stroke-width="5"/><path d="M30 50l-5-9M39 46l-3-10M50 44v-11M61 46l3-10M70 50l5-9" fill="none" stroke-width="3.6" stroke-linecap="round"/>',
  tunique: '<path d="M34 30l9-4c1.5 4 12 4 14 0l9 4 12 12-9 6-4-4v32H35V44l-4 4-9-6z" stroke-width="3" stroke-linejoin="round"/>',
  chasse: '<path d="M22 50L50 27l28 23v4H22z" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="54" width="48" height="21" rx="3.5"/><path d="M50 58v13M44 63h12" stroke="rgba(0,0,0,.3)" stroke-width="3.6" stroke-linecap="round" fill="none"/>',
  chef: '<circle cx="50" cy="42" r="10.5"/><path d="M28 77c0-12 9-19 22-19s22 7 22 19z" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="42" r="17.5" fill="none" stroke-width="3"/>',
  croix: '<path d="M50 24v52M40 36h20M33 50h34M42 66l16 6" fill="none" stroke-width="6" stroke-linecap="round"/>',
  voile: '<path d="M26 32c8-6 16-6 24 0s16 6 24 0v38c-8 6-16 6-24 0s-16-6-24 0z" stroke-width="3" stroke-linejoin="round"/><path d="M40 36v32M58 38v32" stroke="rgba(0,0,0,.22)" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
};
/* un badge = un autocollant : bord blanc, fond ondulé, couture en pointillés, reflet ; gris tant qu'on n'est pas passé sur place */
function badgeG(r, ac) {
  const g = GLYPHES[r.glyphe] || GLYPHES.chasse;
  return `<path d="${BLOB}" fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round"/>
    <path class="rb-f" d="${BLOB}" fill="${ac ? r.couleur : '#d3d7de'}"/>
    <path d="${BLOB}" fill="none" stroke="rgba(255,255,255,${ac ? .6 : .7})" stroke-width="1.7" stroke-dasharray="3 3.4" transform="translate(50 50) scale(.84) translate(-50 -50)"/>
    <path d="M17 40c3-12 11-19 21-23" fill="none" stroke="#fff" stroke-opacity="${ac ? .55 : .8}" stroke-width="4.5" stroke-linecap="round"/>
    <g transform="translate(50 50) scale(.82) translate(-50 -50)">
      <g transform="translate(0 3)" fill="${ac ? 'rgba(0,0,0,.2)' : 'rgba(255,255,255,.7)'}" stroke="${ac ? 'rgba(0,0,0,.2)' : 'rgba(255,255,255,.7)'}">${g}</g>
      <g fill="${ac ? '#fff' : '#9097a6'}" stroke="${ac ? '#fff' : '#9097a6'}">${g}</g>
    </g>`;
}
const badgeSvg = (r, ac, px) => `<svg class="rb ${ac ? 'on' : 'off'}" viewBox="0 0 100 100" width="${px}" height="${px}" aria-hidden="true">${badgeG(r, ac)}</svg>`;
const nbBadges = () => D.RELIQUES.filter(r => etat.badges[r.id]).length;
const ROMAIN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const siecleTxt = n => n === 1 ? 'I<sup>er</sup> siècle' : ROMAIN[n] + '<sup>e</sup> siècle';
const dateBadge = iso => { const d = new Date(iso); return d.getDate() + ' ' + MOIS[d.getMonth()]; };
const urlItineraire = r => 'https://maps.apple.com/?q=' + encodeURIComponent(r.adresse);
const I_PIN = sv('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>', 16);
const I_ITI = sv('<path d="M4 11.5l16-7-7 16-2.2-6.8z"/>', 18);
const I_GRAND = sv('<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>', 18);
const I_OK = sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16);
const RANGS = [[0, 'Pèlerin en route'], [3, 'Marcheur'], [7, 'Pèlerin confirmé'], [D.RELIQUES.length, 'Grand pèlerin']];
const rang = n => RANGS.filter(x => n >= x[0]).pop()[1];

function pinBadge(r, i) {
  const [x, y] = proj(r.pos[0], r.pos[1]), ac = !!etat.badges[r.id];
  return `<g class="epingle epingle-badge${ac ? ' ac' : ''}" data-rel="${r.id}" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})" data-act="epingle-rel-${i}"><g class="ep-in" style="animation-delay:${(i * 55) % 600}ms"><ellipse cx="0" cy="17" rx="12" ry="3.4" fill="rgba(0,0,0,.2)"/><g class="pb-g" transform="translate(-20 -22) scale(.4)">${badgeG(r, ac)}</g></g></g>`;
}
function cheminBadges() {
  const l = D.RELIQUES.filter(r => etat.badges[r.id]).sort((a, b) => etat.badges[a.id] < etat.badges[b.id] ? -1 : 1);
  return l.map((r, k) => { const [x, y] = proj(r.pos[0], r.pos[1]); return (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }).join('');
}
function decorDessin(sombre) {
  const nuage = (la, lo, k, t) => { const [x, y] = proj(la, lo); return `<g class="nuage" style="animation-duration:${t}s" transform="translate(${x.toFixed(0)},${y.toFixed(0)}) scale(${k})"><g fill="${sombre ? '#b8cde0' : '#fff'}" opacity="${sombre ? .22 : .92}"><circle cx="-20" cy="4" r="14"/><circle cx="0" cy="-5" r="19"/><circle cx="22" cy="4" r="13"/><rect x="-34" y="4" width="68" height="14" rx="7"/></g></g>`; };
  return nuage(47.2, -5.6, 1.4, 16) + nuage(50.6, -3.0, 1, 12) + nuage(42.6, 4.6, 1.2, 14) + nuage(44.4, 9.4, .9, 18) + nuage(49.6, 7.6, .8, 15);
}


/* ---------- Suggestions de pèlerinage ---------- */
const ICO_PELE = '<circle cx="12" cy="12" r="9"/><path d="M15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4z"/>';
const PEL = () => (window.PELERINAGES || { familles: [], liste: [] });
const MODE_PEL = { pied: 'À pied', voiture: 'En voiture', velo: 'À vélo' };
function pastillePelerinages() { return `<button class="par-moi" data-act="pelerinages"><span class="pm-i" style="background:#e8863a">${sv(ICO_PELE, 22)}</span><span class="pm-t"><b>Idées de pèlerinage</b><small>Compostelle, Chartres, Tours…</small></span></button>`; }
function feuillePelerinages() {
  const P = PEL();
  feuille(teteFeuille('Partir en chemin', 'Suggestions', 'de pèlerinage') + `<p class="pel-intro">Des chemins de saint en saint, à parcourir à pied ou en voiture.</p>`
    + P.familles.map(f => { const l = P.liste.filter(x => x.famille === f.id); return l.length ? `<h3 class="fv-h pel-fam">${esc(f.nom)}<span>${l.length}</span></h3><p class="pel-ft">${esc(f.texte)}</p><div class="pel-rang">${l.map(x => `<button class="pel-c" data-act="pel-${x.id}"><span class="pel-img">${x.photo ? `<img src="${x.photo}" alt="" loading="lazy">` : ''}<i>${x.etapes.length} étapes</i></span><b>${esc(x.nom)}</b><small>${esc(x.sous)}</small></button>`).join('')}</div>` : ''; }).join(''));
}
function feuillePelerinage(id) {
  const x = PEL().liste.find(p => p.id === id); if (!x) return;
  feuille(`<div class="pel-heros">${x.photo ? `<img src="${x.photo}" alt="">` : ''}</div><div class="pel-corps"><p class="pel-eb">${esc((PEL().familles.find(f => f.id === x.famille) || {}).nom || '')}</p><h2 class="pel-nom">${esc(x.nom)}</h2><p class="pel-sous">${esc(x.sous)}</p>
    <div class="pel-chips">${x.km ? `<span>${x.km} km</span>` : ''}<span>${MODE_PEL[x.mode] || x.mode}</span><span>${x.etapes.length} étapes</span>${x.balisage ? `<span>${esc(x.balisage)}</span>` : ''}</div>
    <p class="pel-txt">${esc(x.presentation)}</p>
    <p class="pel-quote">${esc(x.spirituel)}</p>
    <p class="pel-sai"><b>Quand partir :</b> ${esc(x.saison)}</p>
    <button class="pel-go" data-ferme data-act="pel-carte-${x.id}">${sv(ICO_PELE, 20)}Voir le parcours sur la carte</button><button class="pel-aj" data-act="pg-prendre-${x.id}">${sv(ICO_PG.plus, 18)}Ajouter à mes pèlerinages</button>
    <h3 class="fv-h">Les étapes</h3>
    <ol class="pel-et">${x.etapes.map((e, i) => `<li><span class="pel-n">${i + 1}</span><span class="pel-ph">${e.photo ? `<img src="${e.photo}" alt="" loading="lazy">` : sv('<path d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>', 22)}</span><span class="pel-et-t"><b>${esc(e.nom)}</b><small>${esc(e.ville || e.note || '')}</small></span></li>`).join('')}</ol></div>`);
}
function tracerParcours(id) {
  /* demandé depuis une autre page (accueil) : ouvrir d'abord la carte */
  if (route.nom !== 'carte') { aller('carte-reliques'); return setTimeout(() => { if (route.nom === 'carte') tracerParcours(id); }, 1800); }
  const mien = id.startsWith('mien-') && pelDe(id.slice(5)), x = mien ? { ...mien, etapes: mien.etapes.filter(e => e.lat && e.lon) } : PEL().liste.find(p => p.id === id); if (!x || !LM.carte || !window.L) return dire('La carte n’est pas disponible');
  const m = LM.carte; effacerItineraire();
  const pts = x.etapes.filter(e => !e.ajout).map(e => [e.lat, e.lon]);
  /* un lieu ajouté se glisse là où il allonge le moins la route */
  x.etapes.filter(e => e.ajout).forEach(e => { const q = [e.lat, e.lon]; let ou = pts.length, mieux = 1e9; for (let i = 0; i <= pts.length; i++) { const a = pts[i - 1], b = pts[i], d = (a ? km(a, q) : 0) + (b ? km(q, b) : 0) - (a && b ? km(a, b) : 0); if (d < mieux) { mieux = d; ou = i; } } pts.splice(ou, 0, q); });
  LM.route = L.layerGroup().addTo(m);
  L.polyline(pts, { color: '#e8863a', weight: 5, opacity: .95, dashArray: '2 11', lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(LM.route);
  pts.forEach((p, i) => L.marker(p, { icon: L.divIcon({ className: '', html: `<span class="pel-pt">${i + 1}</span>`, iconSize: [28, 28], iconAnchor: [14, 14] }), interactive: false }).addTo(LM.route));
  m.fitBounds(L.latLngBounds(pts), { paddingTopLeft: [30, 110], paddingBottomRight: [60, Math.min(505, m.getSize().y * .6)] });
  setTimeout(() => m.invalidateSize(), 50);
  poserFiche(ficheLieu({ img: x.photo, icone: sv(ICO_PELE, 64), teinte: '#e8863a', nom: x.nom, sous: x.etapes.length + ' étapes' + (x.km ? ' · ' + x.km + ' km' : ''), act: mien ? 'pg-voir-' + mien.p.id : 'pel-' + x.id, lib: 'Voir les étapes' }));
}
/* ---------- Favoris et journal de voyage ---------- */
const ICO_COEUR = '<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.6a4.3 4.3 0 017.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/>';
const ICO_JOURNAL = '<path d="M5 4.5h11a3 3 0 013 3v12H8a3 3 0 01-3-3z"/><path d="M5 16.5a3 3 0 013-3h11"/><path d="M10 8h5"/>';
function lieuDe(k) {
  const [t, id] = [k[0], k.slice(2)];
  if (t === 'r') { const r = D.RELIQUES.find(x => x.id === id); return r && { nom: r.objet, sous: r.lieu.split(' · ')[0], img: r.image || '', go: `relique-${D.RELIQUES.indexOf(r)}`, type: 'Reliques', pos: POS_RELIQUES[D.RELIQUES.indexOf(r)] }; }
  if (t === 'l') { const l = LS().lieux[id]; return l && { nom: l.nom, sous: l.ville, img: l.photo, type: 'Églises', pos: l.pos }; }
  if (t === 's') { const p = POS_SAINTS[+id]; if (!p) return null; const inf = INFO_SAINTS[p[2]] || {}, g = inf.g && D.SAINTS_GAULOIS.find(y => y.nom === inf.g); return { nom: p[2], sous: inf.t || 'Saint des Gaules', img: g ? g.image : '', act: `saint-proche-${id}`, type: 'Saints', pos: [p[0], p[1]] }; }
  const p = D.PAROISSES[+id]; return p && { nom: nomParoisse(p.nom), sous: p.juridiction, img: p.image, go: `eglise-${id}`, type: 'Églises', pos: p.pos };
}
const VILLES = [['Paris', 48.857, 2.352], ['Tours', 47.394, 0.684], ['Reims', 49.258, 4.032], ['Lyon', 45.764, 4.836], ['Marseille', 43.297, 5.381], ['Auxerre', 47.798, 3.567], ['Poitiers', 46.58, 0.34], ['Chartres', 48.447, 1.488], ['Rouen', 49.443, 1.099], ['Nantes', 47.218, -1.554], ['Bordeaux', 44.838, -0.579], ['Toulouse', 43.605, 1.444], ['Nice', 43.71, 7.262], ['Cannes · Lérins', 43.55, 7.02], ['Strasbourg', 48.573, 7.752], ['Lille', 50.629, 3.057], ['Orléans', 47.902, 1.909], ['Le Mans', 48.006, 0.2], ['Angers', 47.478, -0.563], ['Limoges', 45.833, 1.261], ['Clermont-Ferrand', 45.777, 3.087], ['Amiens', 49.894, 2.296], ['Besançon', 47.238, 6.024], ['Dijon', 47.322, 5.041], ['Arles', 43.677, 4.628], ['Montpellier', 43.611, 3.877], ['Rennes', 48.117, -1.678], ['Vézelay', 47.466, 3.748], ['Nîmes', 43.837, 4.36], ['Grenoble', 45.188, 5.724], ['Metz', 49.119, 6.176], ['Lourdes', 43.094, -0.046]];
function villeDe(pos) { if (!pos) return 'Autres lieux'; let m = null, d0 = 1e9; VILLES.forEach(v => { const d = km(pos, [v[1], v[2]]); if (d < d0) { d0 = d; m = v[0]; } }); return d0 <= 60 ? m : 'Autres lieux'; }
const btnFav = k => `<button class="fav-btn" data-act="lfav-${k}" aria-pressed="${!!etat.favs[k]}" aria-label="Ajouter aux favoris">${sv(ICO_COEUR, 22)}</button>`;
const TOUS_LIEUX = () => [...D.RELIQUES.map(r => 'r:' + r.id), ...POS_SAINTS.map((_, i) => 's:' + i), ...D.PAROISSES.map((_, i) => 'p:' + i)];
const dateJr = d => { try { return new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } };
let jrCat = 'Églises';
function htmlFavoris() {
  const ks = Object.keys(etat.favs).filter(k => etat.favs[k] && lieuDe(k));
  const CATS = ['Églises', 'Saints', 'Reliques'], n = t => ks.filter(k => lieuDe(k).type === t).length;
  const parVille = {}; ks.filter(k => lieuDe(k).type === jrCat).forEach(k => { (parVille[villeDe(lieuDe(k).pos)] = parVille[villeDe(lieuDe(k).pos)] || []).push(k); });
  const villes = Object.keys(parVille).sort((a, b) => a === 'Autres lieux' ? 1 : b === 'Autres lieux' ? -1 : a.localeCompare(b, 'fr'));
  const lignes = villes.map(v => `<h3 class="fv-h">${esc(v)}<span>${parVille[v].length}</span></h3>` + parVille[v].map(k => { const x = lieuDe(k); return `<div class="fv-l"><button class="param-ligne" data-ferme ${x.go ? `data-go="${x.go}"` : `data-act="${x.act}"`} style="border-radius:16px;gap:12px;flex:1"><span class="fv-i">${x.img ? `<img src="${x.img}" alt="">` : sv(ICO_COEUR, 22)}</span><span style="flex:1;min-width:0;text-align:left"><b style="display:block">${esc(x.nom)}</b><small style="color:var(--doux)">${esc(x.sous)}</small></span></button><button class="fav-btn fv-x" data-act="lfav-${k}" data-retire aria-pressed="true" aria-label="Retirer des favoris">${sv(ICO_COEUR, 20)}</button></div>`; }).join('')).join('');
  const vide = { 'Églises': 'Touche le cœur sur la fiche d’une église pour la retrouver ici.', 'Saints': 'Touche le cœur sur la fiche d’un saint pour le retrouver ici.', 'Reliques': 'Touche le cœur sur la fiche d’une relique pour la retrouver ici.' }[jrCat];
  return `<div class="fv-cats">${CATS.map(t => `<button data-act="fv-cat-${t}" aria-pressed="${t === jrCat}">${t}<i>${n(t)}</i></button>`).join('')}</div><div class="fv-corps">${lignes || `<p class="fv-vide fv-vide-p">${sv(ICO_COEUR, 28)}${vide}</p>`}</div>`;
}
function feuilleFavoris() { feuilleSurPlace(teteFeuille('Mes lieux', 'Favoris', '') + `<div class="fv-zone">${htmlFavoris()}</div>`); }
/* « Mes églises » : la mienne, puis celles où je suis passé (badge récolté, étape tamponnée, lieu noté dans le journal), une seule fois chacune, avec ma photo si j'en ai pris une */
function eglisesVues() {
  const m = new Map(), mettre = (cle, x) => { const a = m.get(cle); if (!a) m.set(cle, x); else { if (x.mien && !a.mien) { a.photo = x.photo; a.mien = true; } if (x.date > a.date) a.date = x.date; } };
  D.RELIQUES.forEach((r, i) => { const d = etat.badges[r.id], j = etat.journal['r:' + r.id]; if (!d && !j) return;
    const l = lieuDecrit('r:' + r.id), lieu = LS().lieux[l] || {}, ph = etat.badgesPhoto[r.id] || (j && (j.photos || [])[0]);
    mettre(l || 'r:' + r.id, { nom: r.lieu.split(' · ')[0], ville: r.ville, photo: ph || lieu.photo || r.image, mien: !!ph, date: (d || '').slice(0, 10) || j.date || '', act: j ? `data-act="jr-edit-r:${r.id}"` : `data-ferme data-go="relique-${i}"` }); });
  Object.keys(etat.journal).filter(k => k[0] !== 'r' && lieuDe(k)).forEach(k => { const j = etat.journal[k], x = lieuDe(k), ph = (j.photos || [])[0]; mettre((k[0] === 'p' && lieuDecrit(k)) || k, { nom: x.nom, ville: villeDe(x.pos), photo: ph || x.img, mien: !!ph, date: j.date || '', act: `data-act="jr-edit-${k}"` }); });
  PELS().filter(p => !p.exemple).map(p => pelDe(p.id)).forEach(v => v.etapes.forEach((e, i) => { const d = v.p.faits[i]; if (!d) return; const l = LS().lieux[e.lieu]; mettre(e.lieu || e.nom, { nom: l ? l.nom : e.nom, ville: l ? l.ville : (e.ville || '').split(' · ').pop(), photo: (l && l.photo) || e.photo, mien: false, date: d, act: `data-act="pg-voir-${v.p.id}"` }); }));
  return [...m.values()].sort((a, b) => b.date.localeCompare(a.date));
}
function htmlEglises() {
  const l = eglisesVues(), i = D.PAROISSES.findIndex(p => p.nom === etat.paroisse), moi = D.PAROISSES[i];
  return `<button class="pg-new" data-act="jr-nouveau"><i>${sv('<path d="M12 5v14M5 12h14"/>', 20)}</i><span>Ajouter une église</span></button>
    ${moi ? `<h3 class="pg-h">Mon église</h3><button class="pg-c eg-moi" data-ferme data-go="eglise-${i}">${moi.image ? `<img src="${moi.image}" alt="">` : ''}<b>${esc(nomParoisse(moi.nom))}</b><small>${esc(moi.juridiction)}</small></button>` : ''}
    <h3 class="pg-h">Églises visitées</h3>${l.length ? `<div class="pg-grille">${l.map(x => `<button class="pg-c" ${x.act}>${x.photo ? `<img src="${x.photo}" alt="" loading="lazy">` : `<span class="eg-vide">${sv(ICO_PG.lieu, 30)}</span>`}<b>${esc(x.nom)}</b><small>${esc(x.ville)}</small></button>`).join('')}</div>` : '<p class="pg-rien">Récolte un badge ou valide une étape : l’église apparaîtra ici.</p>'}`;
}
let jr = null, jrEgl = false, jrPel = false;
const teteJournal = () => teteFeuille('Mes souvenirs', 'Journal de voyage', '');
const ongletsJournal = () => `<div class="jr-onglets jr-trois"><button data-act="jr-onglet-voyage" aria-pressed="${!jrEgl && !jrPel}">Mes badges</button><button data-act="jr-onglet-eglises" aria-pressed="${jrEgl && !jrPel}">Églises</button><button data-act="jr-onglet-pelerinages" aria-pressed="${jrPel}">Mes pèlerinages</button></div>`;
/* ---------- Mes pèlerinages : le chemin en cours, les collections, les carnets et la page de chaque pèlerinage ---------- */
const isoJr = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
/* première visite : deux exemples, signalés comme tels, que l'on efface d'un geste */
function pelsExemples() {
  const f = (id, l) => { const x = PEL().liste.find(p => p.id === id); return x ? l.map(i => x.etapes[i] && x.etapes[i].photo).filter(Boolean) : []; };
  return [
    { id: 'ex1', ref: 'martin', debut: isoJr(-3), fin: isoJr(3), faits: { 0: isoJr(-3), 1: isoJr(-2), 2: isoJr(-1) }, photos: f('martin', [2, 1, 0]), note: '', marque: true, exemple: true },
    { id: 'ex2', ref: 'paris', debut: isoJr(-80), fin: isoJr(-80), faits: { 0: isoJr(-80), 1: isoJr(-80), 2: isoJr(-80), 3: isoJr(-80), 4: isoJr(-80) }, photos: f('paris', [0, 1, 2, 3, 4]), note: '', marque: true, exemple: true },
  ];
}
const PELS = () => etat.pels || (etat.pels = pelsExemples());
function garderPels() { try { localStorage.setItem('dx2-pels', JSON.stringify(PELS())); return true; } catch (e) { dire('Espace plein : retire quelques photos'); return false; } }
const COLLECTIONS = [['orthodoxes', 'Monastères', 'rose'], ['reliques', 'Reliques', 'sable'], ['mariaux', 'Marie', 'bleu'], ['abbayes', 'Abbayes', 'lilas'], ['gaules', 'Saints des Gaules', 'peche'], ['jacques', 'Compostelle', 'vert']];
/* un pèlerinage complet : ce que la personne a noté + le parcours proposé (ou ses propres lieux) */
const LS = () => window.LIEUX_SAINTS || { lieux: {}, saints: {}, liens: [], reliques: [], etapes: {} };
/* le lieu décrit (histoire, saint, reliques) qui correspond à un lieu choisi par la personne */
function lieuDecrit(k) {
  if (k[0] === 'l') return k.slice(2);
  const l = lieuDe(k), max = k[0] === 'p' ? .15 : 3; if (!l || !l.pos) return '';
  const o = Object.entries(LS().lieux).map(([id, x]) => [id, km(l.pos, x.pos)]).filter(x => x[1] <= max).sort((a, b) => a[1] - b[1])[0];
  return o ? o[0] : '';
}
/* les étapes retenues d'un chemin proposé (numéros dans le chemin) : toutes, sauf si la personne n'en a choisi que certaines */
const choixPel = p => { const x = p.ref && PEL().liste.find(y => y.id === p.ref); return x ? p.choix || x.etapes.slice(0, x.base).map((_, i) => i) : []; }; /* base : nombre d'étapes avant les derniers ajouts, pour les pèlerinages déjà commencés */
/* les photos de la personne pour une relique : celle du badge, celles de son journal, celles des pèlerinages qui passent par ce lieu */
function photosRelique(r) {
  const k = 'r:' + r.id, l = lieuDecrit(k), jr = etat.journal[k] || (l && etat.journal['l:' + l]) || {};
  const pels = PELS().filter(p => !p.exemple && p.photos.length && ((p.lieux || []).includes(k) || (l && pelDe(p.id).etapes.some(e => e.lieu === l)))).flatMap(p => p.photos);
  return [...new Set([etat.badgesPhoto[r.id], ...(jr.photos || []), ...pels].filter(Boolean))];
}
/* et sur la page d'un pèlerinage : les photos prises pour les badges de ses étapes */
const photosBadges = v => D.RELIQUES.filter(r => etat.badgesPhoto[r.id] && v.etapes.some(e => e.lieu && e.lieu === lieuDecrit('r:' + r.id))).map(r => etat.badgesPhoto[r.id]);
/* supprimer une de ses photos (deux touchers : le premier demande confirmation) : elle disparaît du badge, du journal et des pèlerinages ; le badge et les notes restent */
const BTN_PHOTO = `<button class="ph-oter" data-act="ph-oter" aria-label="Supprimer cette photo">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 14)}</button>`;
function oterPhoto(b) {
  if (!b.dataset.sur) { const avant = b.innerHTML; b.dataset.sur = '1'; b.textContent = 'Supprimer ?'; b.parentNode.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); setTimeout(() => { if (b.isConnected) { delete b.dataset.sur; b.innerHTML = avant; } }, 4000); return; }
  const c = b.parentNode, src = $('img', c).getAttribute('src'), sans = l => l.filter(s => s !== src), zone = c.parentNode, page = $('#fe .pg-page #pg-note');
  Object.keys(etat.badgesPhoto).forEach(k => { if (etat.badgesPhoto[k] === src) delete etat.badgesPhoto[k]; }); ecrire('badgesPhoto', etat.badgesPhoto);
  Object.values(etat.journal).forEach(j => { if (j.photos) j.photos = sans(j.photos); }); ecrire('journal', etat.journal);
  if (etat.pels) { etat.pels.forEach(p => { if (!p.exemple) p.photos = sans(p.photos); }); garderPels(); }
  dire('Photo supprimée');
  if (page && zone.classList.contains('pg-photos')) return majPel(page.dataset.id);
  c.remove(); const n = zone.children.length; zone.classList.toggle('une', n === 1); if (!n) { zone.previousElementSibling.remove(); zone.remove(); }
}
function pelDe(id) {
  const p = typeof id === 'object' ? id : PELS().find(x => x.id === id); if (!p) return null; /* un numéro, ou un pèlerinage pas encore enregistré */
  const x = p.ref && PEL().liste.find(y => y.id === p.ref);
  const choisis = (p.lieux || []).map(k => { const l = lieuDe(k); return l && { nom: l.nom, ville: l.sous, photo: l.img, lat: l.pos && l.pos[0], lon: l.pos && l.pos[1], lieu: lieuDecrit(k), ajout: k[0] === 'l' }; }).filter(Boolean);
  const etapes = x ? [...choixPel(p).map(i => ({ ...x.etapes[i], lieu: (LS().etapes[p.ref] || [])[i] || '' })), ...choisis] : choisis; /* les lieux ajoutés viennent après le chemin proposé */
  const n = etapes.length, f = etapes.filter((_, i) => p.faits[i]).length;
  const villes = p.choix && p.choix.length < 3 && etapes.length ? etapes.slice(0, p.choix.length).map(e => (e.ville || e.nom).split(' · ').pop()) : null;
  const statut = n && (f === n || (f && p.fin && p.fin < isoJr())) ? 'fini' : f || (p.debut && p.debut <= isoJr()) ? 'cours' : 'projet';
  return { p, x, etapes, n, f, statut, nom: (p.nom || '').trim() || (villes ? [...new Set(villes)].join(' et ') : x ? x.nom : 'Mon pèlerinage'), sous: x ? x.sous : n ? n + ' lieu' + (n > 1 ? 'x' : '') + ' choisi' + (n > 1 ? 's' : '') : 'Sans lieu pour l’instant', famille: x ? x.famille : 'perso', photo: p.photos[0] && !p.exemple ? p.photos[0] : (x && !p.choix && x.photo) || (etapes.find(e => e.photo) || {}).photo || 'v/priere-route.webp' };
}
const STATUTS = { cours: 'En chemin', fini: 'Accompli', projet: 'En projet' };
const datesPel = p => { if (!p.debut) return 'Dates à choisir'; const c = (d, an) => new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', ...(an ? { year: 'numeric' } : {}) }); const an = p.debut.slice(0, 4) !== isoJr().slice(0, 4); return !p.fin || p.fin === p.debut ? c(p.debut, 1) : c(p.debut) + ' – ' + c(p.fin, an); };
const nbPhotos = n => n ? n + ' photo' + (n > 1 ? 's' : '') : 'Aucune photo';
const ICO_PG = { cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>', photo: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M4 16l4.5-4.5 4 4 2.5-2.5 5 5"/>', lieu: '<path d="M12 21s-6.5-5.4-6.5-10.4a6.5 6.5 0 1113 0C18.5 15.600 12 21 12 21z"/><circle cx="12" cy="10.500" r="2.300"/>', fl: '<path d="M5 12h14M13 6l6 6-6 6"/>', points: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3.2"/>', plus: '<path d="M12 5v14M5 12h14"/>', retour: '<path d="M15 5l-7 7 7 7"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>' };
const dossier = (t, ph) => `<span class="pg-dos" aria-hidden="true">${ph[1] ? `<img class="d2" src="${ph[1]}" alt="">` : ''}${ph[0] ? `<img src="${ph[0]}" alt="">` : ''}<svg viewBox="0 0 76 52"><path d="M0 9a7 7 0 017-7h17c3 0 4.500 1.200 6 3.200l2 2.600c1.300 1.700 2.800 2.200 5 2.200h32a7 7 0 017 7v28a7 7 0 01-7 7H7a7 7 0 01-7-7z"/></svg></span>`;
/* une carte : la photo, le nom, une seule ligne */
const cartePel = v => `<button class="pg-c" data-act="pg-voir-${v.p.id}"><img src="${v.photo}" alt="" loading="lazy"><b>${esc(v.nom)}</b><small>${v.p.exemple ? 'Exemple · ' : ''}${v.statut === 'projet' && !v.p.debut ? 'En projet' : datesPel(v.p)}</small></button>`;
const cartePelCours = v => `<div class="pg-une-z"><button class="pg-une" data-act="pg-voir-${v.p.id}"><span class="pg-une-i"><img src="${v.photo}" alt="" loading="lazy"></span><span class="pg-une-t"><b>${esc(v.nom)}</b><small>${v.p.exemple ? 'Exemple · ' : ''}${v.f} étape${v.f > 1 ? 's' : ''} sur ${v.n}</small><span class="pg-une-v">Voir mon pèlerinage${sv(ICO_PG.fl, 18)}</span></span></button><button class="pg-oter" data-act="pg-oter-${v.p.id}" aria-label="Supprimer ce pèlerinage">${sv('<path d="M5 7h14M10 4h4M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5"/>', 20)}</button></div>`;
function htmlPels() {
  const tous = PELS().map(p => pelDe(p.id)).sort((a, b) => (b.p.debut || '').localeCompare(a.p.debut || '')), de = s => tous.filter(v => v.statut === s), faits = de('fini'), cours = de('cours'), projets = de('projet');
  return `<button class="pg-new" data-act="pg-nouveau"><i>${sv(ICO_PG.plus, 20)}</i><span>Créer mon pèlerinage</span></button>
    <h3 class="pg-h">Mes pèlerinages</h3>${faits.length ? `<div class="pg-grille">${faits.map(cartePel).join('')}</div>` : '<p class="pg-rien">Tes pèlerinages accomplis apparaîtront ici.</p>'}
    ${cours.length ? `<h3 class="pg-h">En cours</h3><div class="pg-cours">${cours.map(cartePelCours).join('')}</div>` : ''}
    ${projets.length ? `<h3 class="pg-h">En projet</h3><div class="pg-grille">${projets.map(cartePel).join('')}</div>` : ''}
    ${tous.some(v => v.p.exemple) ? '<button class="pg-ex" data-act="pg-exemples">Effacer les exemples</button>' : ''}`;
}
const majPels = () => { const z = $('#fe .pg-zone'); if (z) z.innerHTML = htmlPels(); };
/* page d'un pèlerinage : les blocs (saint, reliques, église, parcours, intentions) */
const pgLigne = (img, nom, sous, texte, seul, pied = '') => `<details class="pgb-l" name="pgb"${seul ? ' open' : ''}><summary>${img ? `<img src="${img}" alt="" loading="lazy">` : `<i class="pgb-v">${esc(nom.replace(/^(Saint|Sainte|Reliques? d[eu]|Tombeau d[eu]|Crypte d[eu])\s+(sainte?s?\s+)?/i, '')[0])}</i>`}<span><b>${esc(nom)}</b><small>${esc(sous)}</small></span>${sv('<path d="M7 10l5 5 5-5"/>', 20)}</summary><div class="pgb-x"><p>${esc(texte)}</p>${pied}</div></details>`;
/* un bloc que l'on déplie en touchant son titre */
const pgDepli = (cle, ton, titre, compte, dedans) => `<details class="pgb pgb-g ${ton}" data-b="${cle}"><summary><h3>${titre}</h3><small>${compte}</small>${sv('<path d="M7 10l5 5 5-5"/>', 22)}</summary><div class="pgb-d">${dedans}</div></details>`;
const pgBloc = (cle, ton, titre, lignes) => lignes.length ? pgDepli(cle, ton, titre, lignes.length, lignes.join('')) : '';
/* autres lieux où vénérer des reliques : ceux des mêmes saints d'abord, puis les plus proches du chemin */
function pgProposes(v) {
  const B = LS(), base = v.etapes.filter(e => !e.ajout), deja = new Set(base.map(e => e.lieu).filter(Boolean)), saints = new Set(B.liens.filter(l => deja.has(l[1])).map(l => l[0])), pos = base.filter(e => e.lat && e.lon).map(e => [e.lat, e.lon]);
  return B.reliques.filter(r => !deja.has(r.lieu)).map(r => ({ r, l: B.lieux[r.lieu], meme: !!r.saint && saints.has(r.saint), d: pos.length ? Math.min(...pos.map(q => km(q, B.lieux[r.lieu].pos))) : 1e9 }))
    .filter((x, i, t) => (x.meme || x.d <= 110) && t.findIndex(y => y.r.lieu === x.r.lieu) === i).sort((a, b) => b.meme - a.meme || a.d - b.d).slice(0, 4);
}
function htmlIntentions(p) {
  const l = p.intentions || [];
  return `<h3>Mes intentions de prière</h3>${l.map((x, i) => `<div class="pgb-i${x.f ? ' on' : ''}"><button data-act="pg-ic-${p.id}-${i}" aria-pressed="${!!x.f}"><u>${x.f ? sv(ICO_PG.ok, 16) : ''}</u><span>${esc(x.t)}</span></button><button class="pgb-r" data-act="pg-ix-${p.id}-${i}" aria-label="Retirer cette intention">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 16)}</button></div>`).join('')}
    <div class="pgb-n"><input id="pg-int" data-id="${p.id}" type="text" maxlength="140" enterkeyhint="done" autocomplete="off" placeholder="Pour qui, pour quoi prier ?" aria-label="Nouvelle intention de prière"><button data-act="pg-int-${p.id}" aria-label="Ajouter l’intention">${sv(ICO_PG.plus, 22)}</button></div>`;
}
const majIntentions = p => { const z = $('#fe .pgb-int'); if (z) z.innerHTML = htmlIntentions(p); };
function ajouterIntention(id) {
  const p = PELS().find(x => x.id === id), z = $('#pg-int'), t = z && z.value.trim(); if (!p || !z) return;
  if (!t) return z.focus();
  (p.intentions = p.intentions || []).push({ t }); garderPels(); majIntentions(p); const n = $('#pg-int'); if (n) n.focus();
}
function htmlBlocsPel(v) {
  const B = LS(), ids = [...new Set(v.etapes.map(e => e.lieu).filter(Boolean))], lieux = ids.map(i => B.lieux[i]).filter(Boolean);
  const saints = [...new Set(ids.flatMap(i => B.liens.filter(l => l[1] === i).map(l => l[0])))].map(i => B.saints[i]), rel = ids.flatMap(i => B.reliques.filter(r => r.lieu === i));
  const s1 = saints.length === 1, r1 = rel.length === 1, l1 = lieux.length === 1, mon = lieux.filter(l => l.monastere).length;
  const titreL = mon === lieux.length ? (l1 ? 'Histoire du monastère' : 'Histoire des monastères') : mon ? 'Histoire des lieux' : l1 ? 'Histoire de l’église' : 'Histoire des églises';
  const prop = pgProposes(v), pris = v.p.lieux || [];
  return pgBloc('saints', 'peche', s1 ? 'Vie du saint' : 'Vie des saints', saints.map(s => pgLigne(s.image, s.nom, 'Fête le ' + s.fete, s.bio, s1, s.go ? `<button class="pgb-go" data-ferme data-go="${s.go}">Lire sa vie en entier</button>` : '')))
    + pgBloc('reliques', 'rose', r1 ? 'Histoire de la relique' : 'Histoire des reliques', rel.map(r => pgLigne(r.photo || (B.saints[r.saint] || {}).image || B.lieux[r.lieu].photo, r.nom, B.lieux[r.lieu].ville, r.histoire, r1, r.venerations ? `<p class="pgb-q">${esc(r.venerations)}</p>` : '')))
    + pgBloc('lieux', 'bleu', titreL, lieux.map(l => pgLigne(l.photo, l.nom, l.ville + ' · ' + l.siecle, l.histoire, l1)))
    + (prop.length ? `<section class="pgb vert"><h3>Ajouter un parcours</h3><p class="pgb-a">D’autres reliques à vénérer, à ajouter à ton chemin.</p>${prop.map((x, i) => { const on = pris.includes('l:' + x.r.lieu); return `<button class="pgb-p" data-act="pg-aj-${v.p.id}-${i}" aria-pressed="${on}">${x.l.photo ? `<img src="${x.l.photo}" alt="" loading="lazy">` : ''}<span><b>${esc(x.r.nom)}</b><small>${esc(x.l.ville)} · ${x.d < 1.5 ? 'tout près' : 'à ' + Math.round(x.d) + ' km'}</small></span><u>${sv(on ? ICO_PG.ok : ICO_PG.plus, 20)}</u></button>`; }).join('')}</section>` : '')
    + `<section class="pgb lilas pgb-int">${htmlIntentions(v.p)}</section>`;
}
const heroPel = v => `<div class="pg-hero"><img src="${v.photo}" alt=""><button class="pg-rond" data-act="pg-retour" aria-label="Retour à mes pèlerinages">${sv(ICO_PG.retour, 22)}</button><button class="pg-rond d" data-ferme aria-label="Fermer">${I.croix}</button><i class="pg-st ${v.statut}"><u></u>${STATUTS[v.statut]}</i></div>`;
const photosPel = v => { const p = v.p, id = p.id; return `<div class="pg-photos">${p.exemple ? '' : photosBadges(v).map(s => `<span><img src="${s}" alt="Ma photo de l’église">${BTN_PHOTO}</span>`).join('')}${p.photos.map((s, i) => `<span><img src="${s}" alt=""><button data-act="pg-px-${id}-${i}" aria-label="Retirer la photo">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 14)}</button></span>`).join('')}<button class="pg-ajout" data-act="pg-photo">${sv(ICO_PG.plus, 24)}<small>Ajouter</small></button></div><input id="pg-file" data-id="${id}" type="file" accept="image/*" multiple hidden>`; };
const notePel = p => { const id = p.id; return `<textarea id="pg-note" data-id="${id}" rows="4" placeholder="Ce que j’ai vu, prié, reçu…">${esc(p.note)}</textarea>`; };
/* pèlerinage terminé : le récapitulatif de ce qui a été vécu (photos, parcours parcouru, reliques vénérées, saints), sans rien à préparer ;
   « Modifier les étapes » rouvre la page complète, le temps d'une correction */
let pelOuvert = '';
function htmlPelFini(v) {
  const p = v.p, id = p.id, B = LS(), faites = v.etapes.map((e, i) => [e, p.faits[i]]).filter(x => x[1]), ids = [...new Set(faites.map(x => x[0].lieu).filter(Boolean))];
  const rel = ids.flatMap(i => B.reliques.filter(r => r.lieu === i)), saints = [...new Set(ids.flatMap(i => B.liens.filter(l => l[1] === i).map(l => l[0])))].map(i => B.saints[i]).filter(Boolean);
  /* badges des reliques du chemin : ceux récoltés d'abord, en couleur ; les autres en gris (l'exemple les montre en couleur) */
  const bad = D.RELIQUES.map((r, i) => ({ r, i, on: !!(p.exemple || etat.badges[r.id]) })).filter(x => ids.includes(lieuDecrit('r:' + x.r.id))).sort((a, b) => b.on - a.on);
  const vue = (s, nom) => s ? `<img src="${s}" alt="" loading="lazy">` : `<i class="pgb-v">${esc(nom.replace(/^(Saint|Sainte)\s+/i, '')[0])}</i>`;
  const ligne = (s, nom, sous, droite = '') => `<div class="pgb-p">${vue(s, nom)}<span><b>${esc(nom)}</b><small>${esc(sous)}</small></span>${droite}</div>`;
  const bloc = (ton, titre, n, dedans) => n ? `<section class="pgb ${ton}"><div class="pgr-t"><h3>${titre}</h3><small>${n}</small></div>${dedans}</section>` : '';
  return `${heroPel(v)}
    <div class="pg-corps pgr"><h2 class="pg-nom">${esc(v.nom)}</h2>
      <div class="pg-infos"><button data-act="pg-regler-${id}">${sv(ICO_PG.cal, 18)}${datesPel(p)}</button>${v.n > 1 ? `<button data-ferme data-act="pg-carte-${id}">${sv(ICO_PG.lieu, 18)}Carte</button>` : ''}</div>
      ${bad.length ? `<div class="pgr-b${bad.length > 3 ? ' suite' : ''}">${bad.map(x => `<button data-ferme data-go="relique-${x.i}">${badgeSvg(x.r, x.on, 104)}<b>${esc(x.on ? x.r.badge : 'À récolter')}</b>${x.on ? '' : `<small>${esc(x.r.ville)}</small>`}</button>`).join('')}</div>` : ''}
      <h3 class="pg-h">Mes photos</h3>${photosPel(v)}
      ${bloc('sable', 'Parcours parcouru', faites.length, faites.map(([e, d]) => ligne(e.photo, e.nom, e.ville || '', `<em class="pgr-d">${new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</em>`)).join(''))}
      ${bloc('rose', rel.length > 1 ? 'Reliques vénérées' : 'Relique vénérée', rel.length, rel.map(r => ligne(r.photo || (B.saints[r.saint] || {}).image || B.lieux[r.lieu].photo, r.nom, B.lieux[r.lieu].ville)).join(''))}
      ${bloc('peche', saints.length > 1 ? 'Saints rencontrés' : 'Saint rencontré', saints.length, `<div class="pgr-s">${saints.map(s => { const c = vue(s.image, s.nom) + `<b>${esc(s.nom)}</b>`; return s.go ? `<button data-ferme data-go="${s.go}">${c}</button>` : `<div>${c}</div>`; }).join('')}</div>`)}
      <h3 class="pg-h">Mes notes</h3>${notePel(p)}<button class="pgr-m" data-act="pg-rouvrir-${id}">Modifier les étapes</button><button class="jr-del" data-act="pg-oter-${id}">Supprimer ce pèlerinage</button></div>`;
}
function htmlPel(v) {
  if (v.statut === 'fini' && pelOuvert !== v.p.id) return htmlPelFini(v);
  const p = v.p, id = p.id;
  return `${heroPel(v)}
    <div class="pg-corps"><h2 class="pg-nom">${esc(v.nom)}</h2>
      <div class="pg-infos"><button data-act="pg-regler-${id}">${sv(ICO_PG.cal, 18)}${datesPel(p)}</button>${v.n > 1 ? `<button data-ferme data-act="pg-carte-${id}">${sv(ICO_PG.lieu, 18)}Carte</button>` : ''}</div>
      ${v.n ? pgDepli('parcours', 'sable', 'Parcours', `${v.f} / ${v.n}`, `<p class="pg-aide">${v.statut === 'fini' ? 'Chemin accompli. Gloire à Dieu pour tout.' : 'Touche une étape quand tu y as prié.'}</p>
      <ol class="pg-cred">${v.etapes.map((e, i) => { const d = p.faits[i]; return `<li><button data-act="pg-et-${id}-${i}" aria-pressed="${!!d}"><span class="pg-et-i">${e.photo ? `<img src="${e.photo}" alt="" loading="lazy">` : sv(ICO_PG.lieu, 24)}</span><span class="pg-et-t"><b>${esc(e.nom)}</b><small>${esc(e.ville || '')}</small></span><span class="pg-tampon${d ? ' on' : ''}" style="--r:${[-11, 8, -5, 12, -8][i % 5]}deg">${d ? `<svg viewBox="-12 -12 24 24" width="15" height="15"><path d="M0-9V9M-5-4H5" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg><em>${new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</em>` : i + 1}</span></button></li>`; }).join('')}</ol>`) : ''}
      ${htmlBlocsPel(v)}
      <h3 class="pg-h">Mes souvenirs</h3>${photosPel(v)}${notePel(p)}<button class="jr-del" data-act="pg-oter-${id}">Supprimer ce pèlerinage</button></div>`;
}
function feuillePel(id) { const v = pelDe(id); if (!v) return feuilleJournal(); jrPel = true; feuilleSurPlace(`<div class="pg-page">${htmlPel(v)}</div>`); }
const majPel = id => { const z = $('#fe .pg-page'), v = pelDe(id); if (!z || !v) return; const blocs = $$('.pgb-g[open]', z).map(b => b.dataset.b), ouv = $$('.pgb-l[open] summary b', z).map(b => b.textContent), int = ($('#pg-int') || {}).value; z.innerHTML = htmlPel(v); $$('.pgb-g', z).forEach(d => { d.open = blocs.includes(d.dataset.b); }); $$('.pgb-l', z).forEach(d => { if (ouv.includes($('summary b', d).textContent)) d.open = true; }); if (int) $('#pg-int').value = int; };
/* choisir un chemin : cinq dossiers ; on en ouvre un, on touche un chemin */
function feuilleChemins(fam) {
  const c = COLLECTIONS.find(x => x[0] === fam), dans = f => PEL().liste.filter(x => x.famille === f);
  const tete = `<button class="pg-ret" data-act="${fam ? 'pg-nouveau' : 'pg-retour'}">${sv(ICO_PG.retour, 18)}${fam ? 'Toutes les catégories' : 'Mes pèlerinages'}</button>` + teteFeuille('Créer mon pèlerinage', c ? c[1] : 'Que veux-tu découvrir ?', '');
  feuilleSurPlace(tete + (c ? `<div class="pg-liste">${dans(fam).map(x => `<button data-act="pg-prendre-${x.id}"><img src="${x.photo}" alt="" loading="lazy"><span><b>${esc(x.nom)}</b><small>${x.etapes.length} étapes · ${MODE_PEL[x.mode] || ''}</small></span></button>`).join('')}</div>`
    : `<div class="pg-cols">${COLLECTIONS.map(([id, nom, t]) => `<button class="pg-col ${t}" data-act="pg-col-${id}">${dossier(t, (dans(id).length > 1 ? dans(id) : dans(id)[0].etapes).map(x => x.photo).filter(Boolean))}<b>${nom}</b><small>${dans(id).length > 1 ? dans(id).length + ' chemins' : dans(id)[0].etapes.length + ' lieux'}</small></button>`).join('')}<button class="pg-col libre" data-act="pg-perso"><i>${sv(ICO_PG.plus, 22)}</i><b>Mon chemin</b><small>À composer</small></button></div>`));
}
/* dates, nom et lieux */
let pg = null;
function feuilleReglerPel(id, ref, lieu, etape, reprise) {
  const p = id && PELS().find(x => x.id === id);
  if (!reprise) pg = p ? { ...p, lieux: [...(p.lieux || [])], neuf: false } : { id: 'x' + Date.now().toString(36), ref: ref || null, nom: '', debut: '', fin: '', faits: {}, photos: [], note: '', lieux: lieu ? [lieu] : [], neuf: true };
  const x = pg.ref && PEL().liste.find(y => y.id === pg.ref);
  if (x && !reprise) pg.choix = p ? [...choixPel(p)] : etape >= 0 ? [etape] : [];
  const opts = ['Églises|p', 'Saints|s', 'Reliques|r'].map(g => { const [t, c] = g.split('|'); return `<optgroup label="${t}">${TOUS_LIEUX().filter(k => k[0] === c).map(k => `<option value="${k}">${esc(lieuDe(k).nom)}</option>`).join('')}</optgroup>`; }).join('');
  feuilleSurPlace(`<button class="pg-ret" data-act="${pg.neuf ? 'pg-nouveau' : 'pg-retour'}">${sv(ICO_PG.retour, 18)}${pg.neuf ? 'Toutes les catégories' : 'Mes pèlerinages'}</button>` + teteFeuille(pg.neuf ? 'Étape 1 sur 2' : 'Modifier', x ? esc(x.nom) : pg.neuf ? 'Mon chemin' : esc(pg.nom), '')
    + `<div class="jr-f"><label>Nom du pèlerinage${x ? ' (facultatif)' : ''}<input id="pg-nom" type="text" maxlength="60" placeholder="Ex. : Chartres en famille" value="${esc(pg.nom || '')}"></label>${x ? `<div class="pg-apercu">${x.photo ? `<img src="${x.photo}" alt="">` : ''}<p>${esc(x.presentation)}</p></div><section class="pgb vert pg-choix">${htmlChoix()}</section>` : `<label>Lieux<select id="pg-lieu"><option value="">Ajouter un lieu…</option>${opts}</select></label><div id="pg-lieux" class="pg-lieux"></div>`}
      ${pg.neuf ? '' : `<section class="pgb bleu pg-cal">${htmlCal()}</section>`}
      <button class="jr-save${x && !pg.choix.length ? ' pg-vide' : ''}" data-act="pg-save">${libCreer()}</button>${pg.neuf ? '' : '<button class="jr-del" data-act="pg-suppr">Supprimer ce pèlerinage</button>'}</div>`);
  majLieuxPel();
  if (p) { const c = $('#fe .pg-cal'); if (c) setTimeout(() => c.isConnected && c.scrollIntoView({ block: 'center', behavior: 'smooth' }), 450); }
}
/* calendrier de l'app (le champ de date du navigateur ne s'ouvrait pas partout) : on touche le départ, puis le retour */
function htmlCal() {
  if (!pg.mois) pg.mois = (pg.debut || isoJr()).slice(0, 7);
  const [a, m] = pg.mois.split('-').map(Number), vide = (new Date(a, m - 1, 1).getDay() + 6) % 7, nb = new Date(a, m, 0).getDate(), fin = pg.fin || pg.debut, auj = isoJr();
  const jours = Array.from({ length: nb }, (_, i) => { const d = `${pg.mois}-${String(i + 1).padStart(2, '0')}`, bout = d === pg.debut || d === fin, dans = pg.debut && d >= pg.debut && d <= fin;
    return `<button data-act="pg-cj-${d.replace(/-/g, '')}" class="${dans ? 'dans' : ''}${bout ? ' bout' : ''}${d === pg.debut ? ' un' : ''}${d === fin ? ' der' : ''}${d === auj ? ' auj' : ''}" aria-pressed="${!!dans}" aria-label="${new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}"><span>${i + 1}</span></button>`; }).join('');
  return `<div class="pg-ch-t"><h3>Quand pars-tu ?</h3>${pg.debut ? '<button data-act="pg-cx">Effacer</button>' : ''}</div><p class="pg-cal-d">${!pg.debut ? 'Touche le jour du départ.' : pg.fin ? esc(datesPel(pg)) : esc(datesPel(pg)) + ' · touche le jour du retour'}</p>
    <div class="pg-cal-m"><button data-act="pg-cm-0" aria-label="Mois précédent">${sv(ICO_PG.retour, 20)}</button><b>${new Date(a, m - 1, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</b><button data-act="pg-cm-1" aria-label="Mois suivant">${sv('<path d="M9 5l7 7-7 7"/>', 20)}</button></div>
    <div class="pg-cal-g">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(j => `<i>${j}</i>`).join('')}${'<em></em>'.repeat(vide)}${jours}</div>`;
}
const majCal = () => { const z = $('#fe .pg-cal'); if (z && pg) z.innerHTML = htmlCal(); const b = $('#fe [data-act="pg-confirmer"]'); if (b) b.textContent = libConfirmer(); };
/* choisir où aller sur un chemin proposé : un lieu, plusieurs, ou tous */
function htmlChoix() {
  const x = PEL().liste.find(y => y.id === pg.ref), n = pg.choix.length, tout = n === x.etapes.length, cats = [...new Set(x.etapes.map(e => e.cat))];
  return `<div class="pg-ch-t"><h3>Où veux-tu aller ?</h3><button data-act="pg-chtout">${tout ? 'Tout retirer' : 'Tout choisir'}</button></div>${x.etapes.map((e, i) => [e, i]).sort((a, b) => cats.indexOf(a[0].cat) - cats.indexOf(b[0].cat) || a[1] - b[1]).map(([e, i], j, l) => { const on = pg.choix.includes(i); return `${e.cat && (!j || l[j - 1][0].cat !== e.cat) ? `<h4 class="pg-cat">${esc(e.cat)}</h4>` : ''}<button class="pgb-p" data-act="pg-ch-${i}" aria-pressed="${on}">${e.photo ? `<img src="${e.photo}" alt="">` : `<i class="pgb-v">${sv(ICO_PG.lieu, 22)}</i>`}<span><b>${esc(e.nom)}</b><small>${esc(e.ville || e.note || '')}</small></span><u>${on ? sv(ICO_PG.ok, 20) : ''}</u></button>`; }).join('')}`;
}
const libCreer = () => { const n = pg.ref ? pg.choix.length : 0; return !pg.neuf ? 'Enregistrer' : pg.ref ? n ? `Continuer · ${n} lieu${n > 1 ? 'x' : ''}` : 'Choisis au moins un lieu' : 'Continuer'; };
/* deuxième étape d'une création (la première : le nom, puis les lieux) : les dates, le parcours à relire, puis confirmer ; rien n'est enregistré avant */
const libConfirmer = () => pg.debut ? 'Confirmer mon pèlerinage' : 'Confirmer sans date';
function feuilleConfirmerPel() {
  const v = pelDe(pg);
  feuilleSurPlace(`<button class="pg-ret" data-act="pg-reprendre">${sv(ICO_PG.retour, 18)}Modifier</button>` + teteFeuille('Étape 2 sur 2', esc(v.nom), '')
    + `<div class="jr-f pg-recap"><section class="pgb bleu pg-cal">${htmlCal()}</section>
      <section class="pgb vert"><h3>Parcours${v.n ? ` · ${v.n} lieu${v.n > 1 ? 'x' : ''}` : ''}</h3>${v.n ? v.etapes.map(e => `<div class="pgb-p">${e.photo ? `<img src="${e.photo}" alt="">` : `<i class="pgb-v">${sv(ICO_PG.lieu, 22)}</i>`}<span><b>${esc(e.nom)}</b><small>${esc(e.ville || '')}</small></span></div>`).join('') : '<p class="pg-cal-d">Sans lieu pour l’instant. Tu pourras en ajouter plus tard.</p>'}</section>
      <button class="jr-save" data-act="pg-confirmer">${libConfirmer()}</button></div>`);
}
function majChoix() { const z = $('#fe .pg-choix'), b = $('#fe .jr-save'); if (z) z.innerHTML = htmlChoix(); if (b) { b.textContent = libCreer(); b.classList.toggle('pg-vide', !pg.choix.length); } }
/* après un changement de lieux, chaque tampon reste sur son étape */
function garderTampons(avant, v) {
  const L = LS().etapes[v.ref] || [], cles = p => [...choixPel(p).map(i => L[i] ? 'l:' + L[i] : 'e' + i), ...(p.lieux || [])], a = cles(avant), pris = new Set(cles({ ...v, lieux: [] }));
  v.lieux = (v.lieux || []).filter(k => !pris.has(k));
  const f = {}; cles(v).forEach((k, j) => { const i = a.indexOf(k); if (i >= 0 && avant.faits[i]) f[j] = avant.faits[i]; }); v.faits = f;
}
function majLieuxPel() { const z = $('#pg-lieux'); if (z && pg) z.innerHTML = pg.lieux.map((k, i) => `<span><b>${i + 1}</b>${esc(lieuDe(k).nom)}<button data-act="pg-lx-${i}" aria-label="Retirer ce lieu">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 14)}</button></span>`).join(''); }
/* ajoute un lieu à un pèlerinage, ou le retire (les tampons des autres étapes restent en place) */
function basculerLieu(p, k) {
  const l = p.lieux = p.lieux || [], i = l.indexOf(k), b0 = choixPel(p).length;
  if (i < 0) l.push(k); else { l.splice(i, 1); const f = {}; Object.keys(p.faits).forEach(j => { if (+j !== b0 + i) f[+j > b0 + i ? j - 1 : j] = p.faits[j]; }); p.faits = f; }
  garderPels(); dire(i < 0 ? 'Ajouté à ton chemin' : 'Retiré de ton chemin');
}
/* depuis la carte des reliques : ajouter la relique à l'un de mes pèlerinages, prendre un chemin qui y passe, ou en commencer un */
const cleRelique = i => { const k = 'r:' + D.RELIQUES[i].id, l = lieuDecrit(k); return l ? 'l:' + l : k; };
function htmlRelPel(i) {
  const k = cleRelique(i), lieu = k.slice(2), miens = PELS().filter(p => !p.exemple).map(p => pelDe(p.id));
  const chemins = PEL().liste.filter(x => x.famille !== 'reliques' && (LS().etapes[x.id] || []).includes(lieu) && !miens.some(v => v.p.ref === x.id));
  const ligne = (act, img, nom, sous, on, ico, fige) => `<button class="pgb-p" ${fige ? 'disabled' : `data-act="${act}"`}${on === null ? '' : ` aria-pressed="${on}"`}><img src="${img}" alt="" loading="lazy"><span><b>${esc(nom)}</b><small>${esc(sous)}</small></span><u>${sv(ico, 20)}</u></button>`;
  return (miens.length ? `<section class="pgb vert"><h3>Ajouter à mes pèlerinages</h3>${miens.map(v => { const mis = (v.p.lieux || []).includes(k), deja = !mis && v.etapes.some(e => e.lieu && e.lieu === lieu); return ligne(`pg-rl-${v.p.id}-${i}`, v.photo, v.nom, deja ? 'Déjà sur ce chemin' : mis ? 'Ajouté' : v.n + ' étape' + (v.n > 1 ? 's' : ''), mis || deja, mis || deja ? ICO_PG.ok : ICO_PG.plus, deja); }).join('')}</section>` : '')
    + (chemins.length ? `<section class="pgb peche"><h3>Chemins qui passent ici</h3>${chemins.map(x => ligne(`pg-prendre-${x.id}-${i}`, x.photo, x.nom, x.etapes.length + ' étapes · ' + (MODE_PEL[x.mode] || ''), null, ICO_PG.fl)).join('')}</section>` : '')
    + `<button class="pg-new" data-act="pg-rn-${i}"><i>${sv(ICO_PG.plus, 20)}</i><span>Nouveau pèlerinage</span></button>`;
}
function feuilleRelPel(i) { const r = D.RELIQUES[i]; feuilleSurPlace(teteFeuille('Pèlerinage', esc(r.objet), '') + `<div class="pg-relpel">${htmlRelPel(i)}</div>`); }
function actionPel(a) {
  const [, quoi, id, n] = a.match(/^pg-([a-z]+)-?([a-z0-9]*)-?(\d*)$/) || [], p = id && PELS().find(x => x.id === id);
  if (quoi === 'voir') { pelOuvert = ''; return feuillePel(id); }
  if (quoi === 'rouvrir') { pelOuvert = id; feuillePel(id); const d = $('#fe .pgb-g[data-b="parcours"]'); if (d) d.open = true; return; }
  if (quoi === 'retour') { window._sens = 'retour'; jrPel = true; jrEgl = false; return feuilleJournal(); }
  if (quoi === 'col') { const l = PEL().liste.filter(x => x.famille === id); return l.length === 1 ? actionPel('pg-prendre-' + l[0].id) : feuilleChemins(id); }
  if (quoi === 'nouveau') return feuilleChemins();
  if (quoi === 'perso') return feuilleReglerPel(null, null);
  if (quoi === 'prendre') { return feuilleReglerPel(null, id, null, n === '' ? -1 : (LS().etapes[id] || []).indexOf(cleRelique(+n).slice(2))); }
  if (quoi === 'regler') return feuilleReglerPel(id);
  if (quoi === 'photo') return $('#pg-file') && $('#pg-file').click();
  if (quoi === 'exemples') { etat.pels = PELS().filter(x => !x.exemple); garderPels(); dire('Exemples effacés'); return majPels(); }
  if (quoi === 'lx') { const i = +id; pg.lieux.splice(i, 1); const f = {}; Object.keys(pg.faits).forEach(k => { if (+k !== i) f[+k > i ? k - 1 : k] = pg.faits[k]; }); pg.faits = f; return majLieuxPel(); }
  if (quoi === 'et' && p) { if (p.faits[n]) delete p.faits[n]; else p.faits[n] = isoJr(); if (!p.debut) p.debut = isoJr(); garderPels(); const w = pelDe(id), fini = p.faits[n] && w.f === w.n; if (fini) pelOuvert = ''; majPel(id); if (fini) $('#fe').scrollTop = 0; const b = $(`#fe [data-act="${a}"]`); if (b && p.faits[n]) b.classList.add('neuf'); if (fini) dire('Chemin accompli. Gloire à Dieu !'); return; }
  if (quoi === 'px' && p) { p.photos.splice(+n, 1); garderPels(); return majPel(id); }
  if (quoi === 'carte' && p) return tracerParcours(p.ref && choixPel(p).length === PEL().liste.find(y => y.id === p.ref).etapes.length && !(p.lieux || []).length ? p.ref : 'mien-' + id);
  if (quoi === 'int' && p) return ajouterIntention(id);
  if (quoi === 'ch') { const i = +id; pg.choix = pg.choix.includes(i) ? pg.choix.filter(j => j !== i) : [...pg.choix, i].sort((a, b) => a - b); return majChoix(); }
  if (quoi === 'chtout') { const e = PEL().liste.find(y => y.id === pg.ref).etapes; pg.choix = pg.choix.length === e.length ? [] : e.map((_, i) => i); return majChoix(); }
  if (quoi === 'rel') return feuilleRelPel(+id);
  if (quoi === 'rl' && p) { basculerLieu(p, cleRelique(+n)); const z = $('#fe .pg-relpel'); if (z) z.innerHTML = htmlRelPel(+n); return; }
  if (quoi === 'rn') return feuilleReglerPel(null, null, cleRelique(+id));
  if (quoi === 'ic' && p) { const x = p.intentions[+n]; if (x) { if (x.f) delete x.f; else x.f = isoJr(); garderPels(); majIntentions(p); } return; }
  if (quoi === 'ix' && p) { p.intentions.splice(+n, 1); garderPels(); return majIntentions(p); }
  if (quoi === 'aj' && p) {
    const x = pgProposes(pelDe(id))[+n]; if (x) { basculerLieu(p, 'l:' + x.r.lieu); majPel(id); } return;
  }
  if (quoi === 'cm' && pg) { const [y, m] = pg.mois.split('-').map(Number), d = new Date(y, m - 1 + (id === '1' ? 1 : -1), 1); pg.mois = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; return majCal(); }
  if (quoi === 'cx' && pg) { pg.debut = pg.fin = ''; return majCal(); }
  if (quoi === 'cj' && pg) { const d = id.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3'); if (!pg.debut || pg.fin || d < pg.debut) { pg.debut = d; pg.fin = ''; } else pg.fin = d; return majCal(); }
  if (quoi === 'oter') { /* deux touchers : le premier demande confirmation, pendant quatre secondes */
    const b = $(`#fe [data-act="${a}"]`); if (!b || !p) return;
    if (!b.dataset.sur) { const avant = b.innerHTML; b.dataset.sur = '1'; b.textContent = b.classList.contains('pg-oter') ? 'Supprimer ?' : 'Toucher encore pour supprimer'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sur; b.innerHTML = avant; } }, 4000); return; }
    etat.pels = PELS().filter(x => x.id !== id); garderPels(); dire('Pèlerinage supprimé'); return $('#fe .pg-zone') ? majPels() : actionPel('pg-retour');
  }
  if (quoi === 'suppr') { const b = $('#fe .jr-del'); if (b && !b.dataset.sur) { b.dataset.sur = '1'; b.textContent = 'Toucher encore pour supprimer'; return; } etat.pels = PELS().filter(x => x.id !== pg.id); garderPels(); dire('Pèlerinage supprimé'); return actionPel('pg-retour'); }
  if (quoi === 'reprendre' && pg) { window._sens = 'retour'; return feuilleReglerPel(null, null, null, null, true); }
  if (quoi === 'save' || (quoi === 'confirmer' && pg)) {
    if (pg.ref && !pg.choix.length) return dire('Choisis au moins un lieu');
    if (!pg.ref && !pg.nom.trim()) return dire('Donne un nom à ton pèlerinage');
    if (pg.debut && pg.fin && pg.fin < pg.debut) return dire('Le retour est avant le départ');
    if (pg.neuf && quoi === 'save') return feuilleConfirmerPel();
    const { neuf, mois, ...v } = pg, l = PELS(), i = l.findIndex(x => x.id === v.id); v.nom = (v.nom || '').trim();
    if (v.ref) { if (i >= 0) garderTampons(l[i], v); }
    if (i < 0) l.unshift(v); else l[i] = v;
    garderPels(); dire(neuf ? 'Bon chemin !' : 'Enregistré'); return feuillePel(v.id);
  }
}
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'pg-file') { const p = PELS().find(x => x.id === t.dataset.id); if (!p) return; const av = [...p.photos]; for (const f of [...t.files]) { const d = await reduirePhoto(f); if (d) p.photos.push(d); } if (!garderPels()) p.photos = av; majPel(p.id); }
  if (t.id === 'pg-lieu' && pg && t.value) { if (!pg.lieux.includes(t.value)) pg.lieux.push(t.value); t.value = ''; majLieuxPel(); }
  if (t.id === 'pg-note') garderPels();
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'pg-int') { e.preventDefault(); ajouterIntention(e.target.dataset.id); } });
document.addEventListener('input', e => { const t = e.target;
  if (t.id === 'pg-note') { const p = PELS().find(x => x.id === t.dataset.id); if (p) { p.note = t.value; clearTimeout(window._pgn); window._pgn = setTimeout(garderPels, 500); } }
  if (pg && t.id === 'pg-nom') pg.nom = t.value; });
document.addEventListener('scroll', e => { const f = e.target; if (f.classList && f.classList.contains('feuille')) f.classList.toggle('descendue', f.scrollTop > 6); }, { passive: true, capture: true });
/* feuille du journal : remplacée sur place (pas de nouvelle montée), contenu qui arrive en cascade */
function animerContenu(f) { let i = 0; f.querySelectorAll('.jr-onglets,.jr-new,.jr-e,.fv-h,.fv-l,.fv-vide,.rb-case,.jr-f > *,.param-ligne,.pel-c,.pg-une-z,.pg-h,.pg-col,.pg-c,.pg-new,.pg-liste button,.pg-rien,.rbp > *,.pg-hero,.pg-nom,.pg-infos,.pg-cred li,.pgb').forEach(e => { e.style.setProperty('--i', Math.min(i++, 14)); e.classList.add('anim-in'); }); }
function feuilleSurPlace(html, sens) {
  const f = $('#fe.jr-sheet');
  if (!f) { feuille(html); const g = $('#fe'); if (g) { g.classList.add('jr-sheet'); animerContenu(g); } return; }
  f.innerHTML = `<div class="poignee"></div>${html}`; f.scrollTop = 0;
  f.classList.remove('swap-g', 'swap-d'); void f.offsetWidth; f.classList.add((sens || window._sens) === 'retour' ? 'swap-g' : 'swap-d'); window._sens = ''; animerContenu(f);
}
function feuilleJournal() {
  if (jrPel) return feuilleSurPlace(teteJournal() + ongletsJournal() + `<div class="pg-zone">${htmlPels()}</div>`);
  const att = D.RELIQUES.filter(r => etat.badges[r.id] && !etat.journal['r:' + r.id]);
  const nb = nbBadges(), cases = D.RELIQUES.map((r, i) => { const ac = etat.badges[r.id]; return `<button class="rb-case${ac ? ' on' : ''}" data-go="relique-${i}" data-ferme style="--k:${i}">${badgeSvg(r, !!ac, 100)}<b>${ac ? esc(r.badge) : 'À découvrir'}</b><small>${ac ? dateBadge(ac) : esc(r.ville)}</small></button>`; }).join('');
  const bloc = `<h3 class="fv-h">Badges collectionnés<span>${nb} / ${D.RELIQUES.length}</span></h3><div class="rb-grille">${cases}</div>`;
  feuilleSurPlace(teteJournal() + ongletsJournal() + (jrEgl ? `<div class="pg-zone">${htmlEglises()}</div>` : ''
    + (att.length ? `<h3 class="fv-h">À raconter<span>${att.length}</span></h3>` + att.map(r => `<button class="param-ligne" data-act="jr-edit-r:${r.id}" style="border-radius:16px;gap:12px"><span style="flex:none;line-height:0">${badgeSvg(r, true, 44)}</span><span style="flex:1;text-align:left"><b style="display:block">${esc(r.objet)}</b><small style="color:var(--doux)">Badge récolté · pas encore de notes</small></span></button>`).join('') : '') + bloc));
}
/* haut d'un souvenir : la photo du lieu (celle de la personne si elle en a une), le badge et la date ; toucher la date ouvre le calendrier de l'app */
function htmlHautJr() {
  const l = jr.k && lieuDe(jr.k), r = jr.k[0] === 'r' && D.RELIQUES.find(x => 'r:' + x.id === jr.k), img = l && ((r && etat.badgesPhoto[r.id]) || (LS().lieux[lieuDecrit(jr.k)] || {}).photo || l.img);
  const jour = new Date(jr.date + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }), date = `<button class="jre-d" data-act="jr-cal" aria-expanded="${!!jr.cal}">${sv(ICO_PG.cal, 18)}${jour}</button>`;
  return `<div class="jre-h${img ? '' : ' nu'}">${img ? `<img src="${img}" alt="">` : ''}${date}${r && etat.badges[r.id] ? badgeSvg(r, true, 92) : ''}</div>${jr.cal ? htmlCalJr() : ''}`;
}
function htmlCalJr() {
  const mois = jr.mois || jr.date.slice(0, 7), [a, m] = mois.split('-').map(Number), vide = (new Date(a, m - 1, 1).getDay() + 6) % 7, nb = new Date(a, m, 0).getDate(), auj = isoJr();
  return `<section class="pgb bleu pg-cal"><div class="pg-cal-m"><button data-act="jr-mois-moins" aria-label="Mois précédent">${sv(ICO_PG.retour, 20)}</button><b>${new Date(a, m - 1, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</b><button data-act="jr-mois-plus" aria-label="Mois suivant">${sv('<path d="M9 5l7 7-7 7"/>', 20)}</button></div>
    <div class="pg-cal-g">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(j => `<i>${j}</i>`).join('')}${'<em></em>'.repeat(vide)}${Array.from({ length: nb }, (_, i) => { const d = `${mois}-${String(i + 1).padStart(2, '0')}`; return `<button data-act="jr-jour-${d}" class="${d === jr.date ? 'bout' : ''}${d === auj ? ' auj' : ''}" aria-pressed="${d === jr.date}" aria-label="${new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}"><span>${i + 1}</span></button>`; }).join('')}</div></section>`;
}
const majHautJr = () => { const z = $('#jr-haut'); if (z && jr) z.innerHTML = htmlHautJr(); };
function feuilleEntree(k) {
  const ex = k && etat.journal[k]; jr = { k: k || '', date: (ex && ex.date) || (k && k[0] === 'r' && etat.badges[k.slice(2)] || '').slice(0, 10) || isoJr(), note: ex ? ex.note : '', photos: ex ? [...(ex.photos || [])] : [], neuf: !ex };
  const opts = ['Églises|p', 'Reliques|r'].map(g => { const [t, c] = g.split('|'); return `<optgroup label="${t}">${TOUS_LIEUX().filter(x => x[0] === c).map(x => `<option value="${x}">${esc(lieuDe(x).nom)}</option>`).join('')}</optgroup>`; }).join('');
  feuilleSurPlace(teteFeuille('Souvenir', k ? lieuDe(k).nom : 'Ajouter une église', '') + `<div class="jr-f jre">${k ? '' : `<label>Lieu visité<select id="jr-lieu"><option value="">Choisir un lieu…</option>${opts}</select></label>`}
    <div id="jr-haut">${htmlHautJr()}</div>
    <section class="pgb peche"><h3>Raconte ta visite</h3><textarea id="jr-note" rows="4" placeholder="Ce que j’ai vu, prié, ressenti…" aria-label="Mes notes">${esc(jr.note)}</textarea><div class="pg-photos" id="jr-ph"></div></section>
    <input id="jr-file" type="file" accept="image/*" multiple hidden>
    <button class="jr-save" data-act="jr-save">Enregistrer</button>${ex ? '<button class="jr-del" data-act="jr-suppr">Supprimer ce souvenir</button>' : ''}</div>`);
  majPhotosJr();
}
function majPhotosJr() { const z = $('#jr-ph'); if (!z || !jr) return; z.innerHTML = jr.photos.map((p, i) => `<span><img src="${p}" alt=""><button data-act="jr-retire-${i}" aria-label="Retirer la photo">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 14)}</button></span>`).join('') + `<button class="pg-ajout" data-act="jr-photo">${sv(ICO_PG.photo, 24)}<small>Photos</small></button>`; }
const reduirePhoto = (f, m = 900) => new Promise(res => { const im = new Image(), u = URL.createObjectURL(f); im.onload = () => { const k = Math.min(1, m / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg', .72)); }; im.onerror = () => res(''); im.src = u; });
document.addEventListener('change', async e => {
  if (e.target.id === 'jr-file' && jr) { for (const f of e.target.files) { const d = await reduirePhoto(f); if (d) jr.photos.push(d); } e.target.value = ''; majPhotosJr(); }
  if (e.target.id === 'jr-lieu' && jr) { jr.k = e.target.value; majHautJr(); }
});
document.addEventListener('input', e => { if (e.target.id === 'jr-note' && jr) jr.note = e.target.value; });
const km = (a, b) => { const r = x => x * Math.PI / 180, d = Math.acos(Math.min(1, Math.sin(r(a[0])) * Math.sin(r(b[0])) + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.cos(r(a[1] - b[1]))));  return d * 6371; };
const saintsProches = () => POS_SAINTS.map(([la, lo, n], i) => ({ i, n, la, lo, d: km([48.86, 2.33], [la, lo]) })).sort((x, y) => x.d - y.d);
const fmtKm = d => d < 1 ? 'moins d’1 km' : d < 10 ? d.toFixed(1).replace('.', ',') + ' km' : Math.round(d).toLocaleString('fr-FR') + ' km';
function pastilleSaints() {
  const p = saintsProches(), n = p.filter(x => x.d < 150).length;
  return `<button class="par-moi" data-act="saints-proches" aria-label="Saints locaux à proximité"><span class="pm-pile">${p.slice(0, 3).map(x => { const g = D.SAINTS_GAULOIS.find(y => y.nom === x.n); return `<span class="pm-av">${g && g.image ? `<img src="${g.image}" alt="">` : `<svg viewBox="-12 -12 24 24" width="22" height="22">${icoSaint}</svg>`}</span>`; }).join('')}</span><span class="pm-t"><b>Saints à proximité</b><small>${n ? n + ' à moins de 150 km' : 'Le plus proche : ' + fmtKm(p[0].d)}</small></span>${sv('<path d="M9 5l7 7-7 7"/>', 16)}</button>`;
}
const PAR_PROCHES = () => D.PAROISSES.map((p, i) => ({ i, p, d: km([48.86, 2.33], p.pos) })).sort((x, y) => x.d - y.d);
const REL_PROCHES = () => D.RELIQUES.map((r, i) => ({ i, r, d: km([48.86, 2.33], r.pos) })).sort((x, y) => x.d - y.d);
function pastilleProches(mode) {
  if (mode === 'reliques') { const l = REL_PROCHES(); return `<button class="par-moi" data-act="proches-reliques"><span class="pm-i" style="background:#8b6fe0"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l8 9.5-8 9.5-8-9.5z"/><path d="M12 7.6v8.8M9.2 10.6h5.6"/></svg></span><span class="pm-t"><b>Reliques à vénérer</b><small>Les plus proches · ${fmtKm(l[0].d)}</small></span></button>`; }
  const l = PAR_PROCHES(); return `<button class="par-moi" data-act="proches-paroisses"><span class="pm-pile">${l.slice(0, 3).map(x => `<span class="pm-av pm-eg">${x.p.image ? `<img src="${x.p.image}" alt="">` : sv('<path d="M6 21v-9.4h12V21M3 21h18"/>', 20)}</span>`).join('')}</span><span class="pm-t"><b>Églises à proximité</b><small>La plus proche · ${fmtKm(l[0].d)}</small></span></button>`;
}
function pastillePatron() {
  const f = feteUtilisateur(), im = f && (imageSaint(f.patron) || (f.id && D.SAINTS[f.id] && (D.SAINTS[f.id].medaillon || D.SAINTS[f.id].image)) || '');
  const ic = im ? `<img src="${im}" alt="">` : `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/></svg>`;
  return f ? `<button class="par-moi" ${f.id ? `data-go="saint-${f.id}"` : 'data-act="compte"'}><span class="pm-i pm-img" style="background:#b8902a">${ic}</span><span class="pm-t"><small>Mon saint patron</small><b>${esc(f.patron)}</b></span></button>`
    : `<button class="par-moi vide" data-act="compte"><span class="pm-i">${sv('<path d="M12 5v14M5 12h14"/>', 22)}</span><span class="pm-t"><b>Saint patron</b><small>Choisir le mien</small></span></button>`;
}
function pastilleParoisse() {
  const i = D.PAROISSES.findIndex(p => p.nom === etat.paroisse), egl = sv('<path d="M12 2v3M10.5 3.5h3"/><path d="M12 5c3 2.4 4.6 4.5 4.6 6.6H7.4C7.4 9.5 9 7.4 12 5z"/><path d="M6 21v-9.4h12V21M3 21h18M10.5 21v-3.6a1.5 1.5 0 013 0V21"/>', 24);
  return i >= 0 ? `<button class="par-moi" data-go="eglise-${i}" aria-label="Ma paroisse"><span class="pm-i pm-img pm-eg">${D.PAROISSES[i].image ? `<img src="${D.PAROISSES[i].image}" alt="">` : egl}</span><span class="pm-t"><small>Ma paroisse</small><b>${esc(nomParoisse(etat.paroisse))}</b></span>${sv('<path d="M9 5l7 7-7 7"/>', 16)}</button>`
    : `<button class="par-moi vide" data-act="ajouter-paroisse"><span class="pm-i">${sv('<path d="M12 5v14M5 12h14"/>', 22)}</span><span class="pm-t"><b>Ajouter ma paroisse</b><small>Choisir dans la liste</small></span></button>`;
}
function pastilleBadges() {
  const n = nbBadges(), t = D.RELIQUES.length, pile = D.RELIQUES.slice(0, 3).map((r, k) => `<span style="--k:${k}">${badgeSvg(r, !!etat.badges[r.id], 30)}</span>`).join('');
  return `<button class="rel-prog" data-act="rel-collection" aria-label="Ma collection de badges"><span class="rp-pile">${pile}</span><span class="rp-t"><b><em id="rp-n">${n}</em> / ${t}</b><small>badges récoltés</small></span>${sv('<path d="M9 5l7 7-7 7"/>', 16)}</button>`;
}
function majBadgesCarte() {
  D.RELIQUES.forEach((r, i) => { const g = $(`.epingle[data-rel="${r.id}"]`); if (!g) return; const ac = !!etat.badges[r.id]; g.classList.toggle('ac', ac); const b = $('.pb-g', g); if (b) b.innerHTML = badgeG(r, ac); });
  const c = $('#rel-chemin'); if (c) c.setAttribute('d', cheminBadges());
  if (LM.carte) { selLeaflet(LM.sel); majCheminLeaflet(); }
  const p = $('.rel-prog'); if (p) p.outerHTML = pastilleBadges();
}
function centrerSur(pos, vite) {
  if (LM.carte) { const m = LM.carte, z = Math.max(m.getZoom(), 8), h = m.getSize().y, p = m.project(pos, z).add([0, h * .09]); m.flyTo(m.unproject(p, z), z, { duration: vite ? 0 : .6 }); return; }
  const svg = $('#svg-carte'); if (!svg) return;
  const vb = svg.viewBox.baseVal, [px, py] = proj(pos[0], pos[1]), x1 = px - vb.width / 2, y1 = py - vb.height * .3;
  const x0 = vb.x, y0 = vb.y, t0 = performance.now(), D_ = vite ? 1 : 380;
  const pas = t => { const u = Math.min(1, (t - t0) / D_), e = 1 - Math.pow(1 - u, 3); vb.x = x0 + (x1 - x0) * e; vb.y = y0 + (y1 - y0) * e; if (u < 1) requestAnimationFrame(pas); else etat.carte = [vb.x, vb.y, vb.width, vb.height].map(n => n.toFixed(1)).join(' '); };
  requestAnimationFrame(pas);
}
/* bloc d'un lieu sur la carte : le même dessin pour une église, un saint, une relique ou un parcours.
   photo (ou portrait sur fond flou) en haut, puis le nom, une ligne, et deux boutons */
function ficheLieu(o) {
  const haut = o.img ? `<img class="fc-ph" src="${o.img}" alt="">` : o.portrait ? `<img class="fc-flou" src="${o.portrait}" alt=""><img class="fc-po" src="${o.portrait}" alt="">` : `<span class="fc-ic">${o.icone || ''}</span>`;
  const vers = o.go ? `data-go="${o.go}"` : `data-act="${o.act}"`;
  const croix = `<button class="fc-x" data-act="fiche-fermer" aria-label="Fermer">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 18)}</button>`;
  const grand = o.lib ? `<button class="fc-x fc-g" ${vers} aria-label="${esc(o.lib)}">${I_GRAND}</button>` : '';
  /* l'image est posée dans le verre, avec le nom dessus ; « agrandir » (ou toucher l'image) ouvre la page, l'itinéraire est dessous */
  return `<div class="fc-v${o.fav ? ' a-fav' : ''}"><${o.lib ? `button ${vers} aria-label="${esc(o.lib + ' : ' + o.nom)}"` : 'div'} class="fc-i"${o.teinte ? ` style="--t:${o.teinte}"` : ''}>${haut}<span class="fc-n"><b>${esc(o.nom)}</b><small>${esc(o.sous)}${o.lieu ? `<br>📍 ${esc(o.lieu)}` : ''}</small></span></${o.lib ? 'button' : 'div'}>${grand}${croix}${o.fav ? btnFav(o.fav) : ''}</div>
    ${o.texte || o.lib || o.plus ? `<div class="fc-c">${o.texte ? `<p>${esc(o.texte)}</p>` : ''}${o.lib ? `<div class="fc-b">${o.iti || `<button ${vers}>${o.lib}</button>`}</div>` : ''}${o.plus || ''}</div>` : ''}`;
}
/* ville d'une paroisse, sinon tirée de son adresse */
const villeParoisse = p => p.ville || (v => v[0] + v.slice(1).toLowerCase())((p.adresse.match(/\d{5}\s+([^·]+)/) || [0, 'France'])[1].trim());
const itiFiche = a => `<button data-act="${a}">${I_ITI}Itinéraire</button>`;
function poserFiche(html, cl) { const f = $('#fiche-epingle'); if (f) f.innerHTML = `<div class="ep-fiche fc${cl || ''}">${html}</div>`; }
function contenuFiche(i) {
  const r = D.RELIQUES[i], ac = etat.badges[r.id];
  return ficheLieu({ img: r.image, icone: badgeSvg(r, true, 104), teinte: r.couleur, nom: r.objet, sous: r.lieu.split(' · ')[0] + ' · ' + r.ville, fav: 'r:' + r.id, go: 'relique-' + i, lib: 'Voir la relique', iti: `${itiFiche('iti-rel-' + i)}<button class="fc-pel" data-act="pg-rel-${i}">${sv(ICO_PELE, 20)}Pèlerinage</button>`,
    plus: ac ? `<p class="fc-ok">${badgeSvg(r, true, 30)}Badge récolté le ${dateBadge(ac)}</p>` : `<button class="fc-badge" data-act="rel-prendre-${i}">${badgeSvg(r, true, 30)}Je suis sur place : récolter le badge</button>` });
}
const MA_POS = [48.86, 2.33];
function effacerItineraire() { if (LM.route) { LM.route.remove(); LM.route = null; } LM.routeN = (LM.routeN || 0) + 1; }
function tracerItineraire(pos) {
  if (!LM.carte || !window.L || !pos) return;
  if (maVraiePos) { effacerItineraire(); return centrerSur(pos); } /* le tracé d'aperçu part de Paris : inutile une fois la vraie position connue */
  effacerItineraire(); const n = LM.routeN, m = LM.carte;
  const style = { color: '#000', weight: 5, opacity: .95, dashArray: '2 11', lineCap: 'round', lineJoin: 'round', interactive: false, className: 'itin-pt' };
  const poser = pts => { if (n !== LM.routeN) return; if (LM.route) LM.route.remove(); LM.route = L.polyline(pts, style).addTo(m); const r = m.getRenderer(LM.route); if (r && r._update) r._update(); LM.route.redraw(); m.once('moveend', () => { if (LM.route && n === LM.routeN) { const rr = m.getRenderer(LM.route); if (rr && rr._update) rr._update(); LM.route.redraw(); } }); };
  poser([MA_POS, pos]);
  try { m.fitBounds(L.latLngBounds([MA_POS, pos]), { paddingTopLeft: [40, 110], paddingBottomRight: [70, Math.min(505, m.getSize().y * .6)], maxZoom: 13 }); } catch (e) {}
  fetch(`https://router.project-osrm.org/route/v1/driving/${MA_POS[1]},${MA_POS[0]};${pos[1]},${pos[0]}?overview=simplified&geometries=geojson`).then(r => r.json()).then(j => { const c = j.routes && j.routes[0] && j.routes[0].geometry.coordinates; if (c && c.length > 1) poser(c.map(([lo, la]) => [la, lo])); }).catch(() => {});
}
/* ---------- Itinéraire : les principaux chemins en voiture (jusqu'à trois), tracés sur la carte ; celui que l'on choisit s'ouvre dans Maps.
   Chemins proposés par Valhalla (données OpenStreetMap) ; ce sont les plus rapides, pas une mesure de fréquentation.
   Départ : la position du téléphone, demandée au moment où l'on touche « Itinéraire » ; jamais enregistrée, envoyée à Valhalla arrondie à une centaine de mètres.
   Position refusée ou introuvable : départ de démonstration, à Paris. */
let maVraiePos = null; /* gardée en mémoire tant que l'app est ouverte */
const trouverPosition = () => new Promise(ok => {
  if (!navigator.geolocation) return ok(null);
  const fin = setTimeout(() => ok(null), 25000); /* la personne peut mettre un moment à répondre à la question du téléphone */
  navigator.geolocation.getCurrentPosition(({ coords: c }) => { clearTimeout(fin); ok([+c.latitude.toFixed(3), +c.longitude.toFixed(3)]); }, () => { clearTimeout(fin); ok(null); }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
});
let itin = null; /* { de : départ (null = Paris), pos, nom, avant : fiche d'où l'on vient, l : chemins, i : chemin choisi } */
function decoderTrace(s) {
  const pts = []; let i = 0, la = 0, lo = 0;
  const lireN = () => { let r = 0, d = 0, b; do { b = s.charCodeAt(i++) - 63; r |= (b & 31) << d; d += 5; } while (b >= 32); return r & 1 ? ~(r >> 1) : r >> 1; };
  while (i < s.length) { la += lireN(); lo += lireN(); pts.push([la / 1e6, lo / 1e6]); }
  return pts;
}
/* les deux routes les plus longues du trajet : autoroutes et nationales d'abord, sans les numéros européens (E 15) */
function routesDe(etapes) {
  const h = {}; etapes.forEach(m => (m.street_names || []).forEach(n => { if (!/^E ?\d/.test(n)) h[n] = (h[n] || 0) + m.length; }));
  const t = Object.entries(h).sort((a, b) => b[1] - a[1]).map(x => x[0]), num = t.filter(n => /^[AN] ?\d/.test(n)), tot = etapes.reduce((s, m) => s + m.length, 0);
  return (num.length && h[num[0]] > tot * .2 ? num.filter(n => h[n] > tot * .1) : t.filter(n => !/^[A-Z] ?\d/.test(n))).slice(0, 2).join(', ');
}
const dureeIti = s => { const m = Math.max(1, Math.round(s / 60)); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); };
async function chercherChemins(de, pos) {
  const abandon = new AbortController(), minuteur = setTimeout(() => abandon.abort(), 12000);
  try {
    const q = { locations: [{ lat: de[0], lon: de[1] }, { lat: pos[0], lon: pos[1] }], costing: 'auto', alternates: 2, units: 'kilometers', directions_options: { language: 'fr-FR' } };
    const j = await (await fetch('https://valhalla1.openstreetmap.de/route?json=' + encodeURIComponent(JSON.stringify(q)), { signal: abandon.signal })).json();
    return [j.trip, ...(j.alternates || []).map(a => a.trip)].map(t => ({ pts: decoderTrace(t.legs[0].shape), s: t.summary.time, km: t.summary.length, peage: t.summary.has_toll, par: routesDe(t.legs[0].maneuvers) })).sort((a, b) => a.s - b.s);
  } finally { clearTimeout(minuteur); }
}
/* Maps calcule lui-même le trajet : pour un chemin autre que le plus rapide, on lui donne un point de passage, là où ce chemin s'écarte le plus du premier */
function passageIti() {
  if (!itin.i) return null;
  const court = l => { const p = Math.max(1, Math.floor(l.length / 250)); return l.filter((_, k) => k % p === 0); }, ref = court(itin.l[0].pts);
  let mieux = null, max = 0; court(itin.l[itin.i].pts).forEach(p => { const d = Math.min(...ref.map(q => km(p, q))); if (d > max) { max = d; mieux = p; } });
  return mieux;
}
/* sans départ indiqué, Maps part de la position exacte du téléphone */
function lienMaps() {
  const c = p => p[0].toFixed(5) + ',' + p[1].toFixed(5), w = itin.l && itin.l.length ? passageIti() : null;
  return /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? `https://maps.apple.com/directions?${itin.de ? '' : `source=${c(MA_POS)}&`}destination=${c(itin.pos)}${w ? '&waypoint=' + c(w) : ''}&mode=driving`
    : `https://www.google.com/maps/dir/?api=1${itin.de ? '' : `&origin=${c(MA_POS)}`}&destination=${c(itin.pos)}${w ? '&waypoints=' + c(w) : ''}&travelmode=driving`;
}
function htmlChemins() {
  const l = itin.l, tete = `<div class="it-t"><button data-act="iti-retour" aria-label="Retour">${sv(ICO_PG.retour, 20)}</button><span><b>${esc(itin.nom)}</b><small>${!itin.vu ? 'En voiture' : itin.de ? 'En voiture, depuis votre position' : 'Position non trouvée : départ de Paris'}</small></span></div>`;
  if (!l) return tete + `<p class="it-m" role="status">${itin.vu ? 'Recherche des chemins…' : 'Recherche de votre position…'}</p>`;
  const lien = `<div class="fc-b"><a href="${esc(lienMaps())}" target="_blank" rel="noopener">${I_ITI}Ouvrir dans Maps</a></div>`;
  if (!l.length) return tete + '<p class="it-m" role="status">Les chemins ne répondent pas pour le moment.</p>' + lien;
  return tete + `<div class="it-l" role="group" aria-label="Choisir un chemin">${l.map((x, i) => `<button data-act="iti-ch-${i}" aria-pressed="${i === itin.i}"><span><b>${dureeIti(x.s)}</b><small>${x.par ? 'Par ' + esc(x.par) : 'Autre chemin'}</small></span><em>${Math.round(x.km) || 1} km<small>${i ? '' : 'Le plus rapide'}${!i && x.peage ? ' · ' : ''}${x.peage ? 'Péage' : ''}</small></em></button>`).join('')}</div>` + lien;
}
function majChemins(cadrer) {
  const f = $('#fiche-epingle .it-fiche'), m = LM.carte; if (!f || !itin || !m) return;
  f.innerHTML = htmlChemins(); if (!itin.l || !itin.l.length) return;
  effacerItineraire(); LM.route = L.layerGroup().addTo(m);
  itin.l.map((x, i) => [x, i]).sort((a, b) => (a[1] === itin.i) - (b[1] === itin.i)).forEach(([x, i]) => {
    const on = i === itin.i, choisir = e => { L.DomEvent.stopPropagation(e); action('iti-ch-' + i); };
    if (on) L.polyline(x.pts, { weight: 10, className: 'iti-bord', interactive: false, lineJoin: 'round' }).addTo(LM.route);
    L.polyline(x.pts, { weight: on ? 6 : 5, className: on ? 'iti-on' : 'iti-alt', interactive: false, lineJoin: 'round' }).addTo(LM.route);
    if (!on) L.polyline(x.pts, { weight: 26, opacity: 0, bubblingMouseEvents: false }).on('click', choisir).addTo(LM.route); /* large zone à toucher */
  });
  if (itin.de) L.circleMarker(itin.de, { radius: 9, color: '#fff', weight: 3, fillColor: '#1d6ff2', fillOpacity: 1, interactive: false }).addTo(LM.route);
  if (cadrer) m.fitBounds(L.latLngBounds(itin.l.flatMap(x => x.pts)), { paddingTopLeft: [30, 120], paddingBottomRight: [60, m.getSize().y - f.getBoundingClientRect().top + m.getContainer().getBoundingClientRect().top + 20], maxZoom: 15 });
}
function ouvrirChemins(pos, nom) {
  const f = $('#fiche-epingle'), cette = itin = { pos, nom, avant: f ? f.innerHTML : '', l: null, i: 0, de: null, vu: false };
  if (!LM.carte || !f) return window.open(lienMaps(), '_blank');
  f.innerHTML = `<div class="ep-fiche fc it-fiche">${htmlChemins()}</div>`;
  const poser = l => { if (itin !== cette || !$('#fiche-epingle .it-fiche')) return; itin.l = l; majChemins(true); };
  trouverPosition().then(p => {
    if (itin !== cette || !$('#fiche-epingle .it-fiche')) return;
    if (p) maVraiePos = p; itin.de = p; itin.vu = true; $('#fiche-epingle .it-fiche').innerHTML = htmlChemins();
    return chercherChemins(p || MA_POS, pos).then(poser, () => poser([]));
  });
}
function actionIti(a) {
  if (a === 'iti-retour') { const f = $('#fiche-epingle'), av = itin; itin = null; if (f && av) { f.innerHTML = av.avant; tracerItineraire(av.pos); } return; }
  if (a.startsWith('iti-ch-') && itin && itin.l) { itin.i = +a.slice(7); majChemins(); const b = $(`#fiche-epingle [data-act="${a}"]`); if (b) b.focus({ preventScroll: true }); return; }
  if (a.startsWith('iti-rel-')) { const r = D.RELIQUES[+a.slice(8)]; return ouvrirChemins(r.pos, r.lieu.split(' · ')[0]); }
}
function ficheRelique(i) {
  const r = D.RELIQUES[i], f = $('#fiche-epingle'); if (!r || !f) return;
  if (LM.carte) selLeaflet(i);
  if (LM.carte) tracerItineraire(r.pos); else centrerSur(r.pos);
  const ex = f.firstElementChild;
  if (ex && ex.classList.contains('rel-fiche') && !ex.classList.contains('sort')) { ex.innerHTML = contenuFiche(i); ex.classList.remove('change'); void ex.offsetWidth; ex.classList.add('change'); return; }
  f.innerHTML = `<div class="ep-fiche rel-fiche fc">${contenuFiche(i)}</div>`;
}
/* pour récolter un badge : être sur place (position du téléphone, à 300 m près, ni gardée ni envoyée), puis prendre l'église en photo, de l'extérieur (la photo reste sur le téléphone) */
let rbPhoto = '', rbIci = -1, rbMot = '';
const RAYON_BADGE = .3;
function verifierPosition(i) {
  const r = D.RELIQUES[i], b = $('#fe .rbp-ok'); if (!r || !b || b.disabled) return;
  const finir = mot => { rbMot = mot; const z = $('#fe .rbp'); if (z && +z.dataset.i === i) z.innerHTML = htmlBadgePhoto(i); };
  if (!navigator.geolocation) return finir('Ce téléphone ne donne pas sa position.');
  b.disabled = true; b.textContent = 'Je cherche ta position…';
  navigator.geolocation.getCurrentPosition(({ coords: c }) => {
    const lieu = LS().lieux[lieuDecrit('r:' + r.id)], d = km([c.latitude, c.longitude], (lieu || r).pos), marge = c.accuracy / 1000;
    if (d <= RAYON_BADGE + Math.min(marge, .2)) { rbIci = i; return finir(''); }
    if (marge > .5 && d <= RAYON_BADGE + marge) return finir('Ta position n’est pas assez précise. Active « Position exacte » dans les réglages du téléphone, puis réessaie.');
    finir(`Tu es encore à ${d < 1 ? Math.round(d * 20) * 50 + ' m' : fmtKm(d)} de l’église. Reviens ici quand tu seras sur place.`);
  }, e => finir(e.code === 1 ? 'L’app n’a pas le droit de voir ta position. Autorise-la dans les réglages du téléphone, puis réessaie.' : 'Position introuvable pour le moment. Mets-toi à l’extérieur, puis réessaie.'), { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
}
function feuilleBadge(i) {
  const r = D.RELIQUES[i]; if (!r || etat.badges[r.id]) return; rbPhoto = rbMot = ''; rbIci = -1;
  feuille(teteFeuille('Récolter le badge', esc(r.badge), '') + `<div class="rbp" data-i="${i}">${htmlBadgePhoto(i)}</div>`);
}
function htmlBadgePhoto(i) {
  const r = D.RELIQUES[i], choisir = (t, c) => `<label class="${c}">${sv('<path d="M4 8.500h3.200L9 6h6l1.800 2.500H20V19H4z"/><circle cx="12" cy="13.300" r="3.400"/>', 22)}${t}<input id="rb-file" type="file" accept="image/*" capture="environment"></label>`;
  if (rbIci !== i) return `<div class="rbp-b">${badgeSvg(r, false, 170)}</div><p aria-live="polite">${rbMot ? `<b>${esc(rbMot)}</b>` : `<b>Es-tu sur place ?</b><br>${esc(r.lieu)}`}</p><button class="rbp-ok" data-act="rel-position-${i}">${sv(ICO_PG.lieu, 22)}${rbMot ? 'Réessayer' : 'Vérifier ma position'}</button>${rbMot ? `<a class="rbp-re" href="${urlItineraire(r)}" target="_blank" rel="noopener">${I.nav}Itinéraire</a>` : ''}`;
  return rbPhoto ? `<div class="rbp-vue"><img src="${rbPhoto}" alt="Ta photo de l’église"><span>${badgeSvg(r, true, 92)}</span></div><p>On reconnaît bien l’église, vue de l’extérieur ?</p><button class="rbp-ok" data-act="rel-valider-${i}">Récolter mon badge</button>${choisir('Reprendre la photo', 'rbp-re')}`
    : `<div class="rbp-b">${badgeSvg(r, false, 170)}</div><p><b>Tu es bien sur place !</b><br>Prends l’église en photo, de l’extérieur.</p>${choisir('Prendre la photo', 'rbp-ok')}`;
}
document.addEventListener('change', async e => {
  if (e.target.id !== 'rb-file' || !e.target.files[0]) return;
  const z = e.target.closest('.rbp'), d = await reduirePhoto(e.target.files[0], 640); if (!d) return dire('Cette photo n’a pas pu être lue'); rbPhoto = d; if (z) z.innerHTML = htmlBadgePhoto(+z.dataset.i);
});
function recolterBadge(i) {
  const r = D.RELIQUES[i]; if (!r || etat.badges[r.id] || !rbPhoto || rbIci !== i) return;
  etat.badgesPhoto[r.id] = rbPhoto; rbPhoto = '';
  try { localStorage.setItem('dx2-badgesPhoto', JSON.stringify(etat.badgesPhoto)); } catch (e) { delete etat.badgesPhoto[r.id]; dire('Badge gardé, mais plus de place pour la photo'); }
  etat.badges[r.id] = new Date().toISOString(); ecrire('badgesRel', etat.badges);
  majBadgesCarte();
  const ex = $('#fiche-epingle .rel-fiche'); if (ex) ex.innerHTML = contenuFiche(i);
  if (route.nom === 'relique') rendre(true);
  feteBadge(i);
}
function feteBadge(i) {
  const r = D.RELIQUES[i], n = nbBadges(), t = D.RELIQUES.length, fin = n === t;
  const cols = ['#e5484d', '#f5b530', '#3fb37f', '#3b82f6', '#8b6fe0', '#ec6aa5'];
  const conf = Array.from({ length: 30 }, (_, k) => `<i style="--x:${(k * 37 + 11) % 100}%;--dl:${((k * 13) % 9) / 10}s;--du:${1.6 + (k % 5) * .35}s;--c:${cols[k % 6]};--r:${(k * 47) % 360}deg;--w:${6 + k % 4 * 2}px"></i>`).join('');
  const o = document.createElement('div'); o.className = 'rel-fete';
  o.innerHTML = `<div class="rf-conf">${conf}</div><div class="rf-c" role="dialog" aria-modal="true"><div class="rf-halo"></div><div class="rf-b">${badgeSvg(r, true, 270)}</div>
    <p class="rf-sur">${fin ? 'Collection complète !' : 'Nouveau badge'}</p><h3 class="rf-nom">${esc(r.badge)}</h3><p class="rf-lieu">${esc(r.objet)}<br>${esc(r.lieu)}</p>
    <p class="rf-n"><b>${n}</b> sur ${t} · ${rang(n)}</p>
    <button class="rf-ok" data-f="ok">Continuer</button><button class="rf-col" data-f="col">Voir ma collection</button></div>`;
  o.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b && e.target !== o) return; o.classList.add('sort'); setTimeout(() => o.remove(), 240); if (b && b.dataset.f === 'col') setTimeout(feuilleBadges, 260); });
  app.appendChild(o);
}
function feuilleBadges() {
  const n = nbBadges(), t = D.RELIQUES.length, suiv = RANGS.find(x => x[0] > n);
  const cases = D.RELIQUES.map((r, i) => { const ac = etat.badges[r.id];
    return `<button class="rb-case${ac ? ' on' : ''}" data-go="relique-${i}" data-ferme style="--k:${i}">${badgeSvg(r, !!ac, 100)}<b>${ac ? esc(r.badge) : 'À découvrir'}</b><small>${ac ? dateBadge(ac) : esc(r.ville)}</small></button>`; }).join('');
  feuille(teteFeuille('Ma collection', 'Badges', 'des reliques') + `<div class="rb-prog"><div class="rb-ligne"><b>${rang(n)}</b><span>${n} sur ${t}</span></div><div class="rb-barre"><i style="width:${n / t * 100}%"></i></div><p>${suiv ? `Encore ${suiv[0] - n} lieu${suiv[0] - n > 1 ? 'x' : ''} pour devenir « ${suiv[1]} ».` : 'Vous avez visité tous les lieux. Merci pour ce pèlerinage !'}</p></div><div class="rb-grille">${cases}</div>`);
}
PAGES.relique = { onglet: 'carte', haut: 'retour', sansLogo: true, image: true, rendre(p) {
  const i = Math.max(0, Math.min(D.RELIQUES.length - 1, parseInt(String(p), 10) || 0)), r = D.RELIQUES[i], ac = etat.badges[r.id];
  const autres = D.RELIQUES.map((x, k) => [x, k]).filter(([x, k]) => k !== i && x.region === r.region).slice(0, 3);
  const lieu = LS().lieux[lieuDecrit('r:' + r.id)] || {}, vraie = r.image && !r.image.startsWith('v/p/') ? r.image : '', haut = lieu.photo || r.image, miennes = photosRelique(r); /* en haut l'église, plus bas la relique */
  return `<div class="rp">
    <div class="rp-heros" style="--c:${r.couleur}">${haut ? `<img src="${haut}" alt="">` : `<span class="rp-pois"></span><span class="rp-gros">${badgeSvg(r, true, 170)}</span>`}</div>
    <div class="rp-tete pad">
      ${haut ? `<span class="rp-badge${ac ? ' on' : ''}">${badgeSvg(r, !!ac, 104)}</span>` : ''}
      <p class="rp-sur">${esc(r.region)} · ${siecleTxt(r.siecle)}</p>
      <h1 class="rp-nom">${esc(r.objet)}</h1>
      <p class="rp-saint">${esc(r.nom)}</p>
      <p class="rp-lieu">${I_PIN}<span>${esc(r.lieu)}</span></p>
      ${ac ? `<p class="rel-ok rp-ok">${I_OK}Badge « ${esc(r.badge)} » récolté le ${dateBadge(ac)}</p>`
        : `<button class="rel-recolte rp-recolte" data-act="rel-prendre-${i}"><span class="rr-b">${badgeSvg(r, true, 34)}</span><span><b>Récolter le badge</b><small>Sur place, avec une photo de l’église</small></span></button>`}
      <div class="egl-acts rp-acts">
        <a class="egl-act" href="${urlItineraire(r)}" target="_blank" rel="noopener">${I.nav}<span>Itinéraire</span></a>
        <button class="egl-act" data-act="rel-carte-${i}">${I.carteLivre}<span>Sur la carte</span></button>
      </div>
    </div>
    <div class="pad rp-corps">
      ${miennes.length ? `<h2 class="egl-h">Mes photos</h2><div class="rp-miennes${miennes.length === 1 ? ' une' : ''}">${miennes.map(s => `<span><img src="${s}" alt="Ma photo" loading="lazy">${BTN_PHOTO}</span>`).join('')}</div>` : ''}
      <h2 class="egl-h">Pourquoi la vénérer</h2>
      ${vraie ? `<img class="rp-photo" src="${vraie}" alt="${esc(r.objet)}">` : ''}
      <p class="rp-p">${esc(r.histoire)}</p>
      <h2 class="egl-h" id="rp-vie">${/Jésus|Mère de Dieu/.test(r.nom) ? 'Dans l’Évangile' : 'La vie du saint'}</h2>
      <div class="rp-vie">${r.icone ? `<img src="${r.icone}" alt="${esc(r.nom)}">` : ''}${r.vie.map(t => `<p class="rp-p">${esc(t)}</p>`).join('')}</div>
      <h2 class="egl-h">Itinéraire</h2>
      <a class="pgl-b pgl-lieu rp-plan" href="${urlItineraire(r)}" target="_blank" rel="noopener">${miniPlan(r.pos, r.couleur)}<span class="pgl-l"><span>${esc(r.lieu.split(' · ')[0])}<br>${esc(r.ville)}</span><small>${fmtKm(km(MA_POS, r.pos))}</small></span></a>
      <h2 class="egl-h">Le badge</h2>
      <div class="rp-badgecarte"><span>${badgeSvg(r, !!ac, 84)}</span><span><b>${esc(r.badge)}</b><small>${ac ? 'Récolté le ' + dateBadge(ac) : 'Passez sur place pour l’obtenir.'}</small><button class="rp-lien" data-act="rel-collection">Ma collection · ${nbBadges()} sur ${D.RELIQUES.length}</button></span></div>
      ${autres.length ? `<h2 class="egl-h">Dans la même région</h2>${autres.map(([x, k]) => `<button class="fiche-mini rp-voisin" data-go="relique-${k}" style="margin:0 0 10px;width:100%"><span class="vignette vignette-rel"><span class="vr-badge">${badgeSvg(x, !!etat.badges[x.id], 70)}</span></span><span style="min-width:0"><span class="t" style="display:block">${esc(x.objet)}</span><span class="s" style="display:block">${esc(x.lieu.split(' · ')[0])}</span></span></button>`).join('')}` : ''}
    </div>
  </div>`;
}, apres(p) { if (/-vie$/.test(String(p))) setTimeout(() => { const e = $('#rp-vie'); if (e) defile.scrollTo({ top: e.offsetTop - 120, behavior: 'smooth' }); }, 420); } };

/* Recherche intégrée à la carte : paroisses, saints et reliques ; discrète, dans la rangée des filtres */
const sansAccent = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function carteIndex() {
  const par = D.PAROISSES.map((p, i) => ({ t: 'par', i, nom: p.nom, sous: p.adresse.split(' · ').pop().toLowerCase().replace(/(^|[\s-])\S/g, c => c.toUpperCase()), cle: p.nom + ' ' + p.adresse + ' ' + p.juridiction, pos: p.pos }));
  const sai = POS_SAINTS.map(([la, lo, n], i) => ({ t: 'saint', i, nom: n, sous: 'Lieu lié à la vie du saint', cle: n, pos: [la, lo] }));
  const rel = D.RELIQUES.map((r, i) => POS_RELIQUES[i] ? { t: 'rel', i, nom: r.objet, sous: r.nom + ' · ' + r.lieu.split(' · ').pop(), cle: r.objet + ' ' + r.nom + ' ' + r.lieu + ' ' + r.region, pos: POS_RELIQUES[i] } : null).filter(Boolean);
  return [['par', 'Églises', par], ['saint', 'Saints', sai], ['rel', 'Reliques', rel]];
}
const CC_MODE = { par: 'paroisses', saint: 'saints', rel: 'reliques' }, CC_COUL = { par: '#8e1b1b', saint: '#b8902a', rel: '#7a1f2b' };
function carteChercheOuvrir() {
  const rang = $('#surcouche .carrousel') || $('.carrousel'); if (!rang || $('.cc')) return;
  rang.style.display = 'none';
  rang.insertAdjacentHTML('afterend', `<div class="cc"><label class="cc-champ">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 17)}<input id="cc-q" type="search" placeholder="${{ paroisses: 'Une église, une ville…', saints: 'Un saint, une ville…', reliques: 'Une relique, un saint, une ville…' }[MODES[route.p] ? route.p : 'paroisses']}" autocomplete="off" enterkeyhint="search" aria-label="Rechercher sur la carte"><button class="cc-x" data-act="carte-cherche-fermer" aria-label="Fermer">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 15)}</button></label><div class="cc-res" id="cc-res"></div></div>`);
  const q = $('#cc-q'); q.focus(); q.addEventListener('input', carteChercheMaj);
}
function carteChercheFermer(vite) {
  const cc = $('.cc'), rang = $('#surcouche .carrousel') || $('.carrousel');
  const finir = () => { cc?.remove(); if (rang) { rang.style.display = ''; if (!vite) { rang.classList.remove('cc-revient'); void rang.offsetWidth; rang.classList.add('cc-revient'); } } };
  if (!cc || vite) return finir();
  cc.classList.add('sort'); setTimeout(finir, 200);
}
function carteChercheMaj() {
  const v = sansAccent($('#cc-q').value.trim()), box = $('#cc-res'); if (!box) return;
  if (v.length < 2) { box.innerHTML = ''; return; }
  const mots = v.split(/\s+/);
  const actuel = { paroisses: 'par', saints: 'saint', reliques: 'rel' }[MODES[route.p] ? route.p : 'paroisses'];
  const groupes = carteIndex().filter(g => g[0] === actuel).map(([t, titre, l]) => [t, titre, l.filter(x => { const c = sansAccent(x.cle); return mots.every(m => c.includes(m)); })]).filter(g => g[2].length);
  box.innerHTML = groupes.length ? groupes.map(([t, titre, l]) => `<p class="cc-h"><i style="background:${CC_COUL[t]}"></i>${titre}<span>${l.length}</span></p>${l.slice(0, 3).map(x => `<button class="cc-l" data-act="cc-aller-${t}-${x.i}"><b>${esc(x.nom)}</b><small>${esc(x.sous)}</small></button>`).join('')}`).join('') : `<p class="cc-vide">Aucun résultat</p>`;
}
function carteChercheAller(t, i) {
  const x = carteIndex().find(g => g[0] === t)[2].find(y => y.i === i); if (!x) return;
  carteChercheFermer(true);
  if (LM.carte && t === 'rel') { LM.carte.setView(x.pos, Math.max(LM.carte.getZoom(), 9)); return action('epingle-rel-' + i); }
  const [px, py] = proj(x.pos[0], x.pos[1]), svg = $('#svg-carte'), vb = svg && svg.viewBox.baseVal;
  const w = 420, h = vb ? w * vb.height / vb.width : 540;
  etat.carte = [px - w / 2, py - h * .42, w, h].map(n => n.toFixed(1)).join(' ');
  const ouvrir = () => action({ par: 'epingle-par-', saint: 'epingle-saint-', rel: 'epingle-rel-' }[t] + i);
  if (route.p !== CC_MODE[t] && !(t === 'par' && !route.p)) { etat.sansFondu = true; aller('carte-' + CC_MODE[t]); setTimeout(ouvrir, 80); }
  else { if (svg) { svg.setAttribute('viewBox', etat.carte); echellePins(); } ouvrir(); }
}
function feuilleCarteInfo() {
  const ouverte = $('.ci-pop'); if (ouverte) return fermerCarteInfo();
  const f = etat.fondCarte || 'plan', mode = MODES[route.p] ? route.p : 'paroisses';
  const point = (c, sym) => `<i class="ci-pt" style="background:${c}">${sym || ''}</i>`;
  const legende = mode === 'paroisses' ? D.JURIDICTIONS.map(([n, c]) => `<p>${point(c)}<span>${esc(n)}</span></p>`).join('')
    : mode === 'saints' ? `<p>${point('#b8902a', `<svg viewBox="-12 -12 24 24" width="11" height="11">${icoSaint}</svg>`)}<span>Lieux liés à la vie des saints</span></p>` : `<p>${point('#7a1f2b', `<svg viewBox="-12 -12 24 24" width="11" height="11">${icoRelique('#7a1f2b')}</svg>`)}<span>Lieux de vénération des reliques</span></p>`;
  const btn = $('[data-act="calques"]'); btn?.classList.add('on');
  btn?.insertAdjacentHTML('beforebegin', `<div class="ci-pop" role="dialog" aria-label="Fond et légende">
    <p class="ci-h">Fond</p>
    <div class="ci-seg"><button data-act="fond-plan" aria-pressed="${f === 'plan'}">Plan</button><button data-act="fond-satellite" aria-pressed="${f === 'satellite'}">Satellite</button></div>
    <p class="ci-h">Légende</p>
    <div class="ci-liste">${legende}<p>${point('#1d6ff2')}<span>Votre position</span></p></div>
  </div>`);
}
function fermerCarteInfo() {
  const p = $('.ci-pop'); $('[data-act="calques"]')?.classList.remove('on'); if (!p) return;
  p.classList.add('sort'); setTimeout(() => p.remove(), 180);
}
document.addEventListener('pointerdown', e => { if ($('.ci-pop') && !(e.target.closest && e.target.closest('.ci-pop,[data-act="calques"]'))) fermerCarteInfo(); }, true);
document.addEventListener('click', e => {
  const g = e.target.closest && e.target.closest('.epingle'); if (!g) return;
  epingleRelacher();
  /* l'épingle touchée se soulève en goutte (avec sa pointe et son ombre au sol), comme dans Plans */
  const coul = g.querySelector('.ep-in circle:nth-child(2)')?.getAttribute('fill') || '#1c2541';
  g.classList.add('choisie'); g.parentNode.appendChild(g);
  g.insertAdjacentHTML('afterbegin', '<circle class="ep-onde" r="13"/>');
}, true);
function epingleRelacher() {
  $$('.epingle.choisie').forEach(x => { x.classList.remove('choisie'); x.classList.add('relache'); x.querySelectorAll('.ep-onde,.ep-ombre,.ep-queue').forEach(e => e.remove()); setTimeout(() => x.classList.remove('relache'), 400); });
}
/* le point de l'église ouverte grossit et s'entoure d'un halo */
function selPoint(cle) { Object.entries(LM.points || {}).forEach(([k, mk]) => { const e = mk.getElement(); if (e) e.classList.toggle('sel', k === cle); }); }
function ficheEpingle(html) { if (!html) { selPoint(''); LM.fiche = null; } const f = $('#fiche-epingle'); if (f && !html && f.firstElementChild) { const c = f.firstElementChild; c.classList.add('sort'); setTimeout(() => { if (c.parentNode === f && c.classList.contains('sort')) f.innerHTML = ''; }, 240); return; } if (f) f.innerHTML = html ? `<div style="position:absolute;left:12px;right:12px;bottom:96px;z-index:22;border-radius:22px;background:var(--carte);box-shadow:var(--ombre);padding:14px 16px;display:flex;gap:12px;align-items:center" class="ep-fiche">${html}<button class="fermer" data-act="fiche-fermer" aria-label="Fermer">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 16)}</button></div>` : ''; }

/* ---------- fenêtres ---------- */
/* un bloc qui change de hauteur (texte déplié ou replié) : il passe de l'ancienne hauteur à la nouvelle en douceur */
function deplierDoux(el, h0) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const h1 = el.getBoundingClientRect().height; if (Math.abs(h1 - h0) < 2) return;
  const ov = el.style.overflow; el.style.overflow = 'hidden';
  el.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 320, easing: 'cubic-bezier(.22,.8,.24,1)' }).onfinish = () => { el.style.overflow = ov; };
}
/* fermeture d'une petite fenêtre : le voile s'efface et la fenêtre redescend légèrement */
function fermerModal(m) {
  if (!m || m.classList.contains('sort')) return; m.classList.add('sort');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return m.remove();
  const f = m.querySelector('.modal');
  if (f) f.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(14px) scale(.97)', opacity: 0 }], { duration: 200, easing: 'cubic-bezier(.4,0,.8,.4)', fill: 'forwards' });
  m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' }).onfinish = () => m.remove();
}
function modal(html) {
  const m = document.createElement('div'); m.className = 'voile-modal'; m.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-ferme]')) fermerModal(m); });
  app.appendChild(m);
}
/* Bible : réglages, signets, chapitres, note, partage, sources en pleine page (plus de fenêtre) : flèche retour en haut à gauche.
   Une étape est ajoutée à l'historique, pour que le geste retour de l'iPhone ferme la page au lieu de quitter la Bible */
let etapePleine = !!(history.state && history.state.pleine);
function pageBible(html, apres) {
  feuille(html, f => {
    f.classList.add('feuille-pleine'); $('#fv').classList.add('voile-pleine');
    const b = $('.tete [data-ferme]', f); if (b) { b.innerHTML = sv(ICO_PG.retour, 23); b.setAttribute('aria-label', 'Retour'); b.parentNode.prepend(b); }
    if (apres) apres(f);
  });
  if (!(history.state && history.state.pleine)) history.pushState({ ...history.state, pleine: 1 }, '');
  etapePleine = true;
}
const quitterFeuille = f => f._retour ? f._retour() : f.classList.contains('feuille-pleine') && history.state && history.state.pleine ? history.back() : fermerFeuille(true);
addEventListener('popstate', e => {
  const s = e.state, avant = etapePleine; etapePleine = !!(s && s.pleine);
  if (!avant || etapePleine || !s || s.n !== etat.n) return;
  if ($('#fe.feuille-pleine')) fermerFeuille(true); else history.back(); /* page déjà refermée autrement : l'étape vide est passée */
});
function feuille(html, apres) {
  fermerFeuille();
  const v = document.createElement('div'); v.className = 'feuille-voile'; v.id = 'fv';
  const f = document.createElement('div'); f.className = 'feuille'; f.id = 'fe'; f.setAttribute('role', 'dialog');
  f.innerHTML = `<div class="poignee"></div>${html}`;
  v.onclick = () => f._retour ? f._retour() : fermerFeuille(true); f.addEventListener('click', e => { if (e.target.closest('[data-ferme]')) quitterFeuille(f); });
  app.append(v, f); if (apres) apres(f);
  if (etat.retourFeuille) { etat.retourFeuille = false; const y = memFeuille[cleFeuille(f)]; if (y) f.scrollTop = y; }
}
/* même fenêtre, autre contenu (ex. : « Se connecter » → « Créer un compte ») : le texte s'efface, la fenêtre prend sa nouvelle hauteur et le nouveau texte apparaît.
   L'image d'en-tête reste en place quand elle ne change pas ; « f._retour », s'il existe, remplace la fermeture par un retour à la vue précédente */
function changerFeuille(nom, html, apres) {
  const f = $('#fe'), pret = x => { x._nom = nom; apres(x); };
  if (!f || f._nom !== nom) return feuille(html, pret);
  if (f._change) return; f._change = true; f._retour = null; f.style.pointerEvents = 'none';
  const neuf = document.createElement('div'); neuf.innerHTML = html;
  const T = $('.pop-photo', f), T2 = $('.pop-photo', neuf), garde = T && T2 && T.className === T2.className && T.dataset.photo === T2.dataset.photo;
  const texte = () => garde ? [$('h2', T), ...[...f.children].filter(x => x !== T && !x.matches('.poignee'))] : [...f.children].filter(x => !x.matches('.poignee'));
  const poser = () => {
    if (!f.isConnected) return; const h0 = f.offsetHeight;
    if (garde) { $('h2', T).textContent = $('h2', T2).textContent; [...f.children].forEach(x => { if (x !== T && !x.matches('.poignee')) x.remove(); }); T2.remove(); }
    else [...f.children].forEach(x => { if (!x.matches('.poignee')) x.remove(); });
    f.append(...neuf.childNodes); f.scrollTop = 0; f._change = false; f.style.pointerEvents = '';
    pret(f); deplierDoux(f, h0);
    if (!calmeF) texte().forEach(x => x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' }));
  };
  const calmeF = matchMedia('(prefers-reduced-motion: reduce)').matches; if (calmeF) return poser();
  if (f.scrollTop) f.scrollTo({ top: 0, behavior: 'smooth' });
  texte().forEach(x => x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'ease-in', fill: 'forwards' }));
  setTimeout(() => { if (garde) $('h2', T).getAnimations().forEach(a => a.cancel()); poser(); }, 170);
}
/* Calendrier : glisser le doigt à gauche / à droite sur la grille pour changer de mois (la grille suit le doigt, puis le nouveau mois arrive du bon côté) */
(() => {
  let g = null, x0 = 0, y0 = 0, dx = 0, sens = 0;
  const debut = e => {
    const el = e.target.closest('#defile .cal-grille'); if (!el || e.touches.length > 1) return;
    g = el; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; sens = 0;
  };
  const bouge = e => {
    if (!g) return;
    const X = e.touches[0].clientX - x0, Y = e.touches[0].clientY - y0;
    if (!sens) { if (Math.abs(X) > 8 && Math.abs(X) > Math.abs(Y) * 1.3) sens = 1; else if (Math.abs(Y) > 8) { g = null; return; } else return; }
    if (e.cancelable) e.preventDefault();
    dx = X; g.style.transition = 'none'; g.style.transform = `translateX(${dx * .85}px)`; g.style.opacity = String(Math.max(.35, 1 - Math.abs(dx) / 420));
  };
  const fin = () => {
    if (!g) return; const el = g; g = null; if (!sens) return;
    if (Math.abs(dx) > 55) {
      const suiv = dx < 0, w = el.offsetWidth;
      el.style.transition = 'transform .18s ease-in, opacity .18s ease-in'; el.style.transform = `translateX(${suiv ? -w * .5 : w * .5}px)`; el.style.opacity = '0';
      setTimeout(() => {
        let [y, m] = etat.mois; m += suiv ? 1 : -1; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } etat.mois = [y, m]; rendre();
        const n = $('#defile .cal-grille');
        n?.animate([{ transform: `translateX(${suiv ? 60 : -60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1)' });
        $('#defile .cal-mois')?.animate([{ opacity: 0, transform: `translateX(${suiv ? 16 : -16}px)` }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'ease-out' });
      }, 170);
    } else { el.style.transition = 'transform .3s cubic-bezier(.2,.9,.3,1.1), opacity .3s'; el.style.transform = ''; el.style.opacity = ''; }
  };
  document.addEventListener('touchstart', debut, { passive: true });
  document.addEventListener('touchmove', bouge, { passive: false });
  document.addEventListener('touchend', fin); document.addEventListener('touchcancel', fin);
})();
/* Fermer une fenêtre en la glissant vers le bas avec le doigt (depuis le haut, ou n'importe où quand elle est déjà tout en haut) */
(() => {
  let f = null, y0 = 0, dy = 0, t0 = 0, actif = false, depuisTete = false;
  const pt = e => (e.touches ? e.touches[0] : e).clientY;
  const debut = e => {
    const el = e.target.closest('#fe'); if (!el || el.classList.contains('feuille-rch') || el.classList.contains('feuille-pleine') || e.target.closest('input,textarea,select,input[type=range]')) return;
    f = el; y0 = pt(e); dy = 0; t0 = performance.now(); actif = false;
    depuisTete = !!e.target.closest('.poignee,.tete,.cc-tete,.pop-tete');
  };
  const bouge = e => {
    if (!f) return;
    const d = pt(e) - y0;
    if (!actif) { if (d > 6 && (depuisTete || f.scrollTop <= 0)) { actif = true; y0 = pt(e); f.style.transition = 'none'; f.style.animation = 'none'; } else if (Math.abs(d) > 6) { f = null; return; } else return; }
    dy = Math.max(0, pt(e) - y0);
    if (e.cancelable) e.preventDefault();
    f.style.transform = `translateY(${dy}px)`;
    const v = $('#fv'); if (v) v.style.opacity = String(Math.max(0, 1 - dy / 400));
  };
  const fin = () => {
    if (!f) return; const el = f; f = null; if (!actif) return;
    const vitesse = dy / Math.max(1, performance.now() - t0);
    const part = dy > 120 || (vitesse > .6 && dy > 40), ret = part && el._retour;
    if (part && !ret) {
      el.style.transition = 'transform .24s cubic-bezier(.4,0,1,1)'; el.style.transform = 'translateY(100%)';
      const v = $('#fv'); if (v) { v.style.transition = 'opacity .24s'; v.style.opacity = '0'; }
      setTimeout(() => { if (document.getElementById('fe') === el) fermerFeuille(false); else el.remove(); }, 240);
    } else {
      el.style.transition = 'transform .32s cubic-bezier(.2,.9,.3,1.1)'; el.style.transform = '';
      const v = $('#fv'); if (v) { v.style.transition = 'opacity .3s'; v.style.opacity = ''; }
      if (ret) ret();   /* fenêtre du compte : elle revient en place, sur la vue précédente */
    }
  };
  document.addEventListener('touchstart', debut, { passive: true });
  document.addEventListener('touchmove', bouge, { passive: false });
  document.addEventListener('touchend', fin); document.addEventListener('touchcancel', fin);
})();
/* position de défilement de chaque fenêtre (par titre + sous-titre), pour y revenir au même endroit */
const memFeuille = {};
const cleFeuille = f => (f.querySelector('h2')?.textContent || '') + '|' + (f.querySelector('.cp-verset small, .tete .eb')?.textContent || '');
function fermerFeuille(anime) {
  const v = $('#fv'), f = $('#fe');
  if (f) memFeuille[cleFeuille(f)] = f.scrollTop;
  if (!anime || matchMedia('(prefers-reduced-motion: reduce)').matches) { v?.remove(); f?.remove(); return; }
  /* la feuille redescend et le voile s'efface, puis on les retire */
  [v, f].forEach(x => { if (x) { x.removeAttribute('id'); x.classList.add('sort'); } });
  if (f?.classList.contains('feuille-rch')) document.activeElement?.blur();
  setTimeout(() => { [v, f].forEach(x => { if (x && x.classList.contains('sort')) x.remove(); }); }, f?.classList.contains('feuille-rch') ? 400 : 380);
}
/* ---------- compte (démo : rien n'est envoyé, le mot de passe n'est jamais gardé) ---------- */
/* saints proposés comme patron : d'abord ceux dont on a l'icône (elle devient la photo de profil) */
/* nombre de commentaires patristiques par verset (démo) */
/* Bible : plusieurs versets peuvent être choisis (le premier touché + ceux ajoutés ensuite) */
const selV = () => etat.verset == null ? [] : [...new Set([etat.verset, ...(etat.plus || [])])].sort((a, b) => a - b);
const refV = (l, pre = 'Jean 1, ') => { const g = []; l.forEach(k => { const d = g[g.length - 1]; if (d && k === d[1] + 1) d[1] = k; else g.push([k, k]); }); return pre + g.map(([a, b]) => a === b ? a + 1 : `${a + 1}-${b + 1}`).join(', '); };
const nbCom = k => k > 13 ? 0 : k === 0 ? 18 : [0, 3, 5, 0, 2, 4, 0, 1, 6, 0, 3, 2, 0, 7][k % 14];
const SAINTS_PATRONS = () => {
  const l = [];
  Object.values(D.SAINTS).forEach(s => { const n = nomCourt(s.nom).replace(/^(Saint|Sainte|Ste?)\s+/, ''); if (!/ et /.test(n)) l.push([{ 'Séraphim': 'Séraphim de Sarov', 'Nicolas': 'Nicolas de Myre' }[n] || n, s.medaillon || '']); }); /* même nom que dans l'accueil (PATRONS_PROPOSES), sinon l'icône n'est pas retrouvée */
  D.SAINTS_GAULOIS.forEach(s => s.image && l.push([s.nom.replace(/^(Saint|Sainte)\s+/, '').replace(/ de (Paris|Reims)$/, ''), s.image]));
  l.push(['Nicolas de Myre', 'v/m-nicolas.webp'], ['Irénée de Lyon', 'v/m-irenee.webp'], ['Pierre', 'v/livres/pierre.webp'], ['Paul', 'v/livres/paul.webp'], ['Jean le Théologien', 'v/livres/jean.webp']);
  l.push(['Basile le Grand', 'v/m-basle.webp'], ['Jean Chrysostome', 'v/m-chrysostome.webp'], ['Cyrille d’Alexandrie', 'v/m-cyrille.webp'], ['Augustin d’Hippone', 'v/m-augustin.webp']);
  ['Séraphim de Sarov', 'Nicolas de Myre', 'Marie', 'Jean le Théologien', 'Irénée de Lyon', 'Catherine', 'Anne', 'Pierre', 'Paul', 'Hélène', 'Nectaire d’Égine', 'Sophie', 'Jean de Changhaï', 'Xénia de Pétersbourg', 'Germain d’Auxerre', 'Paisios l’Athonite'].forEach(n => l.push([n, '']));
  const vu = new Set(); return l.sort((a, b) => !a[1] - !b[1]).filter(([n]) => !vu.has(n) && vu.add(n));
};
const imageSaint = n => (SAINTS_PATRONS().find(s => s[0] === (n === 'Séraphim' ? 'Séraphim de Sarov' : n)) || [])[1] || ''; /* « Séraphim » : comptes créés avant */
const avatarSaint = n => { const im = imageSaint(n); return im ? `<img class="cp-mini" src="${im}" alt="">` : `<span class="cp-mini cp-mini-l">${esc((n || '?')[0])}</span>`; };
/* photo de profil : l'icône du saint patron, sinon l'initiale du prénom */
const avatarCompte = () => { const c = etat.compte, im = c && c.patron && imageSaint(c.patron); return im ? `<span class="rg-av rg-av-img"><img src="${im}" alt=""></span>` : `<span class="rg-av">${esc(c.prenom[0].toUpperCase())}</span>`; };
const prenomCompte = () => etat.compte ? etat.compte.prenom : 'Séraphim';
const ICO_APPLE = '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>';
const ICO_GOOGLE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 01-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0012 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 010-4.2V7.1H2.2a11 11 0 000 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 002.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>';
function feuilleCompte(etape = 'accueil', brouillon = {}) {
  const sansFondu = !!$('#fe.feuille-compte');
  /* ce que l'on peut garder en favori avec un compte */
  const favoris = [
    ['<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/>', 'Saints', 'Leurs vies et leurs fêtes'],
    ['<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>', 'Chants', 'Vos hymnes préférées de la radio'],
    [`<span class="lc-ico cp-ico" style="--ico:url(${icoMenu('bible', false)})"></span>`, 'Versets', 'Surlignés et annotés'],
    ['<path d="M5 5.5h14v10H10l-4 3.5v-3.5H5z"/><path d="M9 9.5h6M9 12h4"/>', 'Commentaires patristiques', 'Les Pères sur l’Écriture'],
    ['<span class="ico-paroisse cp-ico"></span>', 'Églises', 'Près de chez vous ou en voyage'],
    ['<path d="M12 3l2.2 5.4 5.8.4-4.5 3.7 1.4 5.6L12 15l-4.9 3.1 1.4-5.6L4 8.8l5.8-.4z"/>', 'Reliques', 'Les lieux où les vénérer']
  ];
  const etapes = { email: 1, patron: 2 };
  const points = etape in etapes ? `<div class="cp-points">${[1, 2].map(n => `<i class="${n <= etapes[etape] ? 'on' : ''}"></i>`).join('')}</div>` : '';
  let corps = '';
  if (etape === 'accueil') corps = `
    <div class="cp-tete"><img src="v/logo-couleur.svg" alt=""><h2 class="titre2"><span class="l1">Créer votre</span><span class="l2">compte</span></h2><p>Gratuit. Garde tout ce qui compte pour vous, d’un appareil à l’autre.</p></div>
    <p class="cp-fav-h">${sv('<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>', 15)}Gardez vos favoris</p>
    <div class="cp-avantages">${favoris.map(([d, t, s]) => `<p><span class="rg-i">${d.startsWith('<span') ? d : sv(d, 17)}</span><span><b>${t}</b><small>${s}</small></span></p>`).join('')}</div>
    <p class="cp-fav-plus">et bien d’autres, sur tous vos appareils</p>
    <div class="cp-boutons">
      <button class="cp-btn cp-apple" data-cp="apple">${ICO_APPLE}<span>Continuer avec Apple</span></button>
      <button class="cp-btn cp-google" data-cp="google">${ICO_GOOGLE}<span>Continuer avec Google</span></button>
      <button class="cp-btn cp-mail" data-cp="email">${sv('<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/>', 18)}<span>Continuer avec un e-mail</span></button>
    </div>
    <p class="cp-deja">Déjà un compte ? <button data-cp="connexion">Se connecter</button></p>
    <p class="cp-legal">En continuant, vous acceptez les <a href="https://doxologie.fr/mentions-legales" target="_blank" rel="noopener">conditions d’utilisation</a> et la <a href="https://doxologie.fr/confidentialite" target="_blank" rel="noopener">politique de confidentialité</a>.</p>`;
  if (etape === 'email' || etape === 'connexion') { const cx = etape === 'connexion'; corps = `
    <button class="cp-retour" data-cp="accueil">${sv('<path d="M15 6l-6 6 6 6"/>', 18)}<span>Retour</span></button>${points}
    <h2 class="titre2 cp-t"><span class="l1">${cx ? 'Bon' : 'Vos'}</span><span class="l2">${cx ? 'retour' : 'informations'}</span></h2>
    <form class="cp-form" novalidate>
      ${cx ? '' : `<label class="cp-champ"><span>Prénom</span><input name="prenom" autocomplete="given-name" placeholder="Séraphim" value="${esc(brouillon.prenom || '')}"></label>`}
      <label class="cp-champ"><span>E-mail</span><input name="email" type="email" autocomplete="email" inputmode="email" placeholder="nom@exemple.fr" value="${esc(brouillon.email || '')}"></label>
      <label class="cp-champ"><span>Mot de passe</span><input name="mdp" type="password" autocomplete="${cx ? 'current-password' : 'new-password'}" placeholder="${cx ? '' : '8 caractères minimum'}"></label>
      <p class="cp-erreur" hidden></p>
      <button class="cp-btn cp-plein" type="submit"><span>${cx ? 'Se connecter' : 'Continuer'}</span></button>
      ${cx ? '<p class="cp-deja"><button type="button" data-act="bientot">Mot de passe oublié ?</button></p>' : ''}
    </form>
    <p class="cp-legal">Démo : aucune donnée n’est envoyée, le mot de passe n’est pas gardé.</p>`; }
  if (etape === 'patron') corps = `
    ${points}
    <h2 class="titre2 cp-t"><span class="l1">Votre saint</span><span class="l2">patron</span></h2>
    <p class="cp-sous">Nous vous rappellerons sa fête et vous proposerons sa vie.</p>
    <label class="cp-champ cp-cherche">${I.loupe}<input id="cp-q" placeholder="Rechercher un saint" autocomplete="off"></label>
    <div class="cp-saints" id="cp-saints"></div>
    <button class="cp-btn cp-plein" data-cp="fin" id="cp-fin"><span>Terminer</span></button>
    <p class="cp-deja"><button data-cp="passer">Plus tard</button></p>`;
  if (etape === 'fin') corps = `
    <div class="cp-fin"><span class="cp-ok">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 34)}</span>
    <h2 class="titre2"><span class="l1">Bienvenue,</span><span class="l2">${esc(brouillon.prenom)}</span></h2>
    <p>Votre compte est prêt. Vos notes, réglages et rappels vous suivront désormais partout.</p>
    <button class="cp-btn cp-plein" data-ferme><span>Commencer</span></button></div>`;

  const remplir = f => {
    f.classList.add('feuille-compte');
    f.onclick = e => {
      const sb = e.target.closest('[data-saint]'); if (sb) { brouillon.patron = brouillon.patron === sb.dataset.saint ? '' : sb.dataset.saint; return majSaints(); }
      const b = e.target.closest('[data-cp]'); if (!b) return;
      const c = b.dataset.cp;
      if (c === 'accueil' || c === 'email' || c === 'connexion') return feuilleCompte(c, brouillon);
      /* Apple et Google : dans l'app réelle, la feuille du système ; ici on simule un compte */
      if (c === 'apple' || c === 'google') return feuilleCompte('patron', { prenom: brouillon.prenom || 'Séraphim', email: c === 'apple' ? 'Masqué par Apple' : 'Compte Google', via: c });
      if (c === 'passer') { brouillon.patron = ''; return finir(); }
      if (c === 'fin') return finir();
    };
    const finir = () => { etat.compte = { prenom: brouillon.prenom, email: brouillon.email, patron: brouillon.patron || '', via: brouillon.via || 'email' }; ecrire('compte', etat.compte); barreHaut(PAGES[route.nom]); if (IN.actif) { fermerFeuille(true); dire('C’est enregistré'); } else feuilleCompte('fin', brouillon); if (/^(parametres|profil)$/.test(route.nom)) rendre(); };
    const form = $('.cp-form', f);
    if (form) form.onsubmit = e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form)), err = $('.cp-erreur', f);
      const faute = etape === 'email' && !d.prenom.trim() ? 'Indiquez votre prénom.' : !/^\S+@\S+\.\S+$/.test(d.email) ? 'Cette adresse e-mail ne semble pas valide.' : (d.mdp || '').length < (etape === 'email' ? 8 : 1) ? (etape === 'email' ? 'Le mot de passe doit faire au moins 8 caractères.' : 'Indiquez votre mot de passe.') : '';
      if (faute) { err.textContent = faute; err.hidden = false; err.classList.remove('secoue'); void err.offsetWidth; err.classList.add('secoue'); return; }
      const prenom = etape === 'email' ? d.prenom.trim() : (d.email.split('@')[0].split(/[._-]/)[0] || 'Ami');
      const nv = { prenom: prenom[0].toUpperCase() + prenom.slice(1), email: d.email.trim(), via: 'email' };
      if (etape === 'connexion') { Object.assign(brouillon, nv); return finir(); }
      return feuilleCompte('patron', nv);
    };
    const SAINTS = SAINTS_PATRONS().map(s => s[0]);
    const majSaints = () => {
      const box = $('#cp-saints', f); if (!box) return;
      const n = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
      const q = n($('#cp-q', f).value.trim());
      const l = SAINTS.filter(s => !q || n(s).includes(q)).slice(0, 18);
      box.innerHTML = l.length ? l.map(s => `<button data-saint="${esc(s)}" aria-pressed="${brouillon.patron === s}">${avatarSaint(s)}${esc(s)}</button>`).join('') : `<p class="cp-sous">Aucun saint trouvé. Vous pourrez le choisir plus tard.</p>`;
      $('#cp-fin', f).disabled = !brouillon.patron;
    };
    if ($('#cp-q', f)) { $('#cp-q', f).addEventListener('input', majSaints); majSaints(); }
  };
  if (sansFondu) { const f = $('#fe'); f.innerHTML = `<div class="poignee"></div><div class="cp-etape">${corps}</div>`; remplir(f); f.scrollTop = 0; return; }
  feuille(`<div class="cp-etape">${corps}</div>`, remplir);
}
function feuilleSupprimerCompte() {
  feuille(popRond('Supprimer le compte', 'poubelle', 'rouge') + `<div class="dp-form"><p class="dp-intro">Votre compte, vos demandes de prière et ce que vous avez enregistré sur doxologie.fr seront effacés pour toujours.</p>
    <button class="dp-envoi dp-rouge" id="cps-oui">Supprimer définitivement</button><button class="dp-lien" data-ferme>Annuler</button></div>`, f => {
    $('#cps-oui', f).onclick = async e => { const b = e.currentTarget; b.disabled = true;
      try { await IN.supprimerCompte(); } catch (x) { b.disabled = false; return direErreur(x); }
      etat.compte = null; ecrire('compte', null); dp.mes = dp.toutes = dp.relire = null; dp.equipe = false; if (dpFiltre === 'relire') dpFiltre = 'toutes'; barreHaut(PAGES[route.nom]); fermerFeuille(true); chargerDemandes(); if (/^(parametres|profil)$/.test(route.nom)) rendre(); dire('Votre compte est supprimé'); };
  });
}
const teteFeuille = (eb, titre, it) => `<div class="tete"><div><p class="eb gris" style="margin:0;font-size:12px">${eb}</p><h2>${titre} <span class="it">${it || ''}</span></h2></div><button class="fermer" data-ferme aria-label="Fermer">${I.croix}</button></div>`;

/* fenêtres de la prière et du compte (24 décembre 2026) : une carte posée au bas de l'écran. En tête, soit une photo avec le titre en blanc
   (« assemblee-3 », ou « consolation » pour l'écran d'aide), soit une pastille de couleur et le titre centré, pour les confirmations */
const ICO_POP = {
  tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>', oeil: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  equipe: '<circle cx="12" cy="8" r="3.6"/><path d="M5 19.5c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>', temps: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.2 2"/>', lettre: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7.5l8 5.5 8-5.5"/>',
  alerte: '<path d="M12 4.5l8.5 15h-17z"/><path d="M12 10.5v4M12 17v.1"/>', poubelle: '<path d="M5 7h14M9.5 7V4.5h5V7M7 7l.8 12.5h8.4L17 7"/>', bloquer: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  bulle: '<path d="M5 5.5h14v10H11l-4 3.5v-3.5H5z"/>', cadenas: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/>', porte: '<path d="M4 10v4h3l7 4V6l-7 4zM17.5 9.5a4 4 0 010 5"/>', points: '<path d="M6 12h.1M12 12h.1M18 12h.1" stroke-width="3"/>'
};
const popX = `<button class="pop-x" data-ferme aria-label="Fermer">${I.croix}</button>`;
/* bannière animée (les écrans de l'app qui défilent, comme en tête de l'App Store) : fenêtres du compte ouvertes hors de l'espace de prière.
   Le départ suit l'horloge : en passant de « Créer un compte » à « Se connecter », le défilement continue sans sauter */
const popBanniere = titre => `<div class="pop-tete pop-photo pop-ban"><div class="ban-f" aria-hidden="true"><div class="ban-c" style="--t:-${(performance.now() / 1000).toFixed(2)}s">${[1, 2, 3, 4, 5, 6].map(n => `<div><img src="v/banniere/${n}.webp?1" alt=""><img src="v/banniere/${n}.webp?1" alt=""></div>`).join('')}</div></div><h2>${titre}</h2>${popX}</div>`;
const popPhoto = (titre, photo, grand) => `<div class="pop-tete pop-photo${grand ? ' pop-grand' : ''}" data-photo="${photo}"><img src="v/priez-${photo}.webp" alt=""><h2>${titre}</h2>${popX}</div>`;
const popRond = (titre, ico, ton, html) => `<div class="pop-tete pop-centre">${html || `<span class="pop-rond" data-ton="${ton}">${sv(ICO_POP[ico], 28)}</span>`}<h2>${titre}</h2>${popX}</div>`;
const popIco = (ico, ton) => `<i class="pop-ico" data-ton="${ton}">${sv(ICO_POP[ico], 20)}</i>`;

function retirerBulle(b) { if (!b || b.classList.contains('sort')) return; b.removeAttribute('id'); b.classList.add('sort'); setTimeout(() => b.remove(), 180); }
/* Petite bulle sous une pastille (ton, jeûne) : discrète, se ferme en touchant ailleurs */
function bulle(el, html, opt = {}) {
  const deja = $('#bulle'); if (deja) { const meme = deja.dataset.pour === el.dataset.act; if (meme) { retirerBulle(deja); return; } deja.remove(); }
  const b = document.createElement('div'); b.className = 'info-bulle'; b.id = 'bulle'; b.dataset.pour = el.dataset.act; b.setAttribute('role', 'dialog');
  b.innerHTML = html; if (opt.classe) b.classList.add(opt.classe); app.appendChild(b);
  /* l'écran du prototype peut être réduit (mis à l'échelle) : on ramène les mesures à sa taille réelle */
  /* bulle haute : si elle ne tient ni dessous ni dessus, on fait glisser la page pour lui faire de la place */
  { const r0 = el.getBoundingClientRect(), a0 = app.getBoundingClientRect(), k0 = a0.width / app.offsetWidth || 1;
    const bas0 = (r0.bottom - a0.top) / k0, haut0 = (r0.top - a0.top) / k0, hb = b.offsetHeight;
    if (bas0 + 10 + hb > app.offsetHeight - 100 && haut0 - 10 - hb < 64) { defile.scrollTop -= 64 - (haut0 - 10 - hb); opt.attente = 400; } }
  const r = el.getBoundingClientRect(), ra = app.getBoundingClientRect(), k = ra.width / app.offsetWidth || 1;
  const x = (r.left - ra.left) / k, y = (r.bottom - ra.top) / k, w = r.width / k;
  const l = Math.max(12, Math.min(x, app.offsetWidth - b.offsetWidth - 12));
  /* pas la place en dessous (barre d'onglets) : la bulle s'ouvre au-dessus du bouton */
  const dessus = y + 10 + b.offsetHeight > app.offsetHeight - 100;
  b.classList.toggle('dessus', dessus);
  b.style.left = l + 'px'; b.style.top = (dessus ? (r.top - ra.top) / k - 10 - b.offsetHeight : y + 10) + 'px';
  b.style.setProperty('--fleche', Math.max(18, Math.min(b.offsetWidth - 18, x + w / 2 - l)) + 'px');
  const fermer = e => { if (!b.contains(e.target) && !e.target.closest(`[data-act="${b.dataset.pour}"]`)) { retirerBulle(b); document.removeEventListener('pointerdown', fermer, true); defile.removeEventListener('scroll', fin); } };
  const fin = () => { retirerBulle(b); defile.removeEventListener('scroll', fin); };
  setTimeout(() => { document.addEventListener('pointerdown', fermer, true); if (!opt.garder) defile.addEventListener('scroll', fin, { passive: true }); }, opt.attente || 0); /* après un glissement de la page, on attend qu'il soit fini */
  if (opt.apres) opt.apres(b);
}
/* Signaler un bug : petite bulle au-dessus du bouton (prototype : rien n'est réellement envoyé) */
/* petit popup centré, fond légèrement flouté ; se ferme en touchant à côté */
function petitPopup(html, apres) {
  $('#pp')?.remove();
  const v = document.createElement('div'); v.className = 'pp-voile'; v.id = 'pp';
  v.innerHTML = `<div class="pp" role="dialog" aria-modal="true">${html}</div>`;
  v.addEventListener('click', e => { if (e.target === v || e.target.closest('[data-ferme]')) v.remove(); });
  app.appendChild(v); if (apres) apres(v.firstElementChild, () => v.remove());
}
function bulleSignaler(el) {
  const types = [['bug', 'Un bug'], ['texte', 'Une erreur'], ['idee', 'Une idée']];
  petitPopup(`<button class="pp-x" data-ferme aria-label="Fermer">${sv('<path d="M7 7l10 10M17 7L7 17"/>', 15)}</button><p class="b-titre">Signaler <span>· aidez-nous à améliorer l’app</span></p>
    <div class="b-choix">${types.map(([id, l], i) => `<button class="${i ? '' : 'on'}" data-type="${id}">${l}</button>`).join('')}</div>
    <textarea class="b-texte" rows="3" placeholder="Que s’est-il passé ?" aria-label="Description"></textarea>
    <label class="b-mail" hidden><span class="b-mail-l">Votre e-mail <b class="sig-etoile">*</b> <em>obligatoire</em></span><input type="email" inputmode="email" autocomplete="email" placeholder="nom@exemple.fr" aria-label="Votre e-mail (obligatoire)" required></label>
    <div class="b-bas"><label class="b-photo">${sv('<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 16l-5-5-8 8"/>', 16)}<span>Capture</span><input type="file" accept="image/*" hidden></label><button class="b-envoyer" disabled>Envoyer</button></div>`,
  (b, fermer) => {
    const choix = $$('.b-choix button', b), t = $('.b-texte', b), ok = $('.b-envoyer', b), ph = $('.b-photo', b);
    const mz = $('.b-mail', b), mi = $('input', mz);
    /* pour une idée, l'e-mail est obligatoire */
    const idee = () => ['idee', 'texte'].includes($('.b-choix .on', b)?.dataset.type);
    const verif = () => { ok.disabled = t.value.trim().length < 3 || (idee() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mi.value.trim())); };
    choix.forEach(x => x.onclick = () => {
      choix.forEach(y => y.classList.toggle('on', y === x));
      const montrer = idee(); if (mz.hidden === montrer) { mz.hidden = !montrer; if (montrer) mz.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' }); }
      const ty = $('.b-choix .on', b)?.dataset.type; t.placeholder = ty === 'idee' ? 'Votre idée pour l’app…' : ty === 'texte' ? 'Où est l’erreur, et que faudrait-il lire ?' : 'Que s’est-il passé ?'; verif();
    });
    t.oninput = verif; mi.oninput = verif;
    $('input', ph).onchange = e => { const n = e.target.files.length; if (n) { ph.classList.add('fait'); $('span', ph).textContent = n > 1 ? n + ' captures' : '1 capture'; } };
    ok.onclick = () => { b.innerHTML = `<p class="b-merci">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16)}Merci, c’est transmis à l’équipe.</p>`; setTimeout(fermer, 1800); };
    setTimeout(() => t.focus(), 50);
  });
}
function bulleTon(j, el) {
  const t = D.TONS[j.ton] || D.TONS[8];
  bulle(el, `<p class="b-titre">Ton ${j.ton} <span>· cette semaine</span></p>
    <div class="b-cycle">${Array.from({ length: 8 }, (_, i) => `<i class="${i + 1 === j.ton ? 'on' : ''}">${i + 1}</i>`).join('')}</div>
    <figure class="cit-ton"><blockquote>${t.vers.map(v => `<span>${v}</span>`).join('')}</blockquote><figcaption>${t.source}, <i>${t.oeuvre}</i></figcaption></figure>
    <p class="cit-ton-txt">${t.texte}</p>`);
}
/* Votre fête : petite bulle (comme le Ton) avec la date de la fête du saint patron et le temps qu'il reste */
function bulleFete(el) {
  const f = feteUtilisateur();
  if (!f) return bulle(el, `<p class="b-titre">Votre fête</p>
    <p class="bf-txt">Choisissez votre saint patron : nous vous rappellerons le jour de sa fête et vous ferons découvrir sa vie.</p>
    <button class="bf-btn" data-act="compte">Choisir mon saint patron</button>`);
  const M = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const m = (f.fete || '').match(/(\d{1,2})(?:er)?\s+([a-zéû]+)/i), mi = m ? M.indexOf(m[2].toLowerCase()) : -1;
  const auj = dateDe(AUJ); auj.setHours(0, 0, 0, 0);
  let n = '', quand = '';
  if (mi >= 0) {
    const d = new Date(auj.getFullYear(), mi, +m[1]); if (d < auj) d.setFullYear(d.getFullYear() + 1);
    const k = Math.round((d - auj) / 864e5);
    n = k === 0 ? 'C’est aujourd’hui !' : k === 1 ? 'Demain' : 'Dans ' + k + ' jours';
    quand = JSEM[d.getDay()] + ' ' + d.getDate() + (d.getDate() === 1 ? 'er' : '') + ' ' + M[mi] + ' ' + d.getFullYear();
    quand = quand[0].toUpperCase() + quand.slice(1);
  }
  bulle(el, `<p class="b-titre">Votre fête <span>· saint ${esc(f.patron)}</span></p>
    <p class="bf-date">${mi >= 0 ? esc(m[1] + (m[1] === '1' ? 'er' : '') + ' ' + M[mi]) : 'Date à préciser'}</p>
    ${quand ? `<p class="bf-quand">${quand}</p><p class="bf-reste">${sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', 15)}${n}</p>` : ''}
    ${f.id ? `<button class="bf-btn" data-go="saint-${f.id}">Lire sa vie${sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 15)}</button>` : ''}`);
}
function bulleJeune(j, el) {
  const r = D.JEUNE;
  const strict = j.jeuneNiveau === 'strict';
  bulle(el, `<p class="b-titre"><span class="point ${strict ? 'jeune-strict' : 'jeune-permis'}" style="display:inline-block;margin-right:7px;vertical-align:2px"></span>${esc(j.jeune || 'Jeûne')} <span>· ${strict ? 'jeûne strict' : 'vin et huile permis'}</span></p>
    ${strict ? `<p class="b-ligne non">${sv('<path d="M7 7l10 10M17 7L7 17"/>', 13)}<b>Jeûne strict :</b> ni vin ni huile</p>` : `<p class="b-ligne oui">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 14)}<b>Permis :</b> vin et huile</p>`}
    <p class="b-ligne non">${sv('<path d="M7 7l10 10M17 7L7 17"/>', 13)}<b>Abstinence :</b> viande, laitages, œufs, poisson</p>
    <p class="b-note">${r.avert}</p>`);
}
/* Ton de la semaine (feuille du bas) */
function feuilleTon(j) {
  const t = D.TONS[j.ton] || D.TONS[8];
  feuille(teteFeuille('Le ton de la semaine', 'Ton', String(j.ton)) + `
    <div class="ton-cycle" aria-label="Cycle des huit tons">${Array.from({ length: 8 }, (_, i) => `<span class="${i + 1 === j.ton ? 'on' : ''}">${i + 1}</span>`).join('')}</div>
    <p class="ton-lib">Le chant de l’Église suit un cycle de huit tons, un par semaine.</p>
    <figure class="cit-ton"><blockquote>${t.vers.map(v => `<span>${v}</span>`).join('')}</blockquote><figcaption>${t.source}, <i>${t.oeuvre}</i></figcaption></figure>
    <p class="cit-ton-txt">${t.texte}</p>
    <button class="sig-envoyer" data-ferme>Fermer</button>`);
}
/* Règles du jeûne du jour (feuille du bas) */
function feuilleJeune(j) {
  const r = D.JEUNE;
  const ok = sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16), non = sv('<path d="M7 7l10 10M17 7L7 17"/>', 15);
  const aliments = [['Vin', 1], ['Huile', 1], ['Poisson', 0], ['Laitages', 0], ['Œufs', 0], ['Viande', 0]];
  feuille(teteFeuille(esc(j.jeune || 'Jeûne'), 'Règles', 'du jeûne') + `
    <span class="jeune-pastille"><span class="point ${j.jeuneNiveau === 'strict' ? 'jeune-strict' : 'jeune-permis'}"></span>${j.jeuneNiveau === 'strict' ? 'Jeûne strict' : r.pastille}</span>
    <div class="jeune-grille">${aliments.map(([n, p]) => `<div class="${p ? 'oui' : 'non'}"><span class="rond">${p ? ok : non}</span><b>${n}</b><em>${p ? 'Permis' : 'Abstinence'}</em></div>`).join('')}</div>
    <p class="feuille-txt">${r.texte}</p>
    <p class="jeune-note">${r.note}</p>
    <p class="jeune-avert">${r.avert}</p>
    <button class="sig-envoyer" data-ferme>Fermer</button>`);
}
/* fermeture de la sélection : le panneau redescend, la barre et le surlignage s'effacent, puis la page se remet */
/* Bible : un verset est sélectionné et on fait défiler le texte (plus de 50 px) : la sélection et ses menus se ferment */
let versetY = null;
defile.addEventListener('scroll', () => {
  if (route.nom !== 'bible' || etat.verset == null || versetY == null || $('#fe')) return;
  if (Math.abs(defile.scrollTop - versetY) > 50) { versetY = null; fermerVerset(); }
}, { passive: true });
/* fin de page atteinte : chapitre lu ; en lecture continue, le chapitre suivant s'ajoute à la suite */
defile.addEventListener('scroll', () => {
  if (route.nom !== 'bible' || etat.bibAttend || defile.scrollTop < 60 || defile.scrollTop + defile.clientHeight < defile.scrollHeight - 260) return;
  const [l, c] = lieuBible(); if (!texteChap(l, c)) return;
  const n = c + (etat.continue ? etat.suite || 0 : 0); marquerLu(l, n);
  if (!etat.continue || !lisible(l, n + 1)) return;
  etat.suite = (etat.suite || 0) + 1; etat.bibAttend = true; rendre(); setTimeout(() => { etat.bibAttend = false; }, 350);
}, { passive: true });
function fermerVerset() {
  const p = $('#surcouche .bib-sel'), b = $('#defile .bib-barre.fixe'), v = $('#defile .verset.choisi');
  if (!p || matchMedia('(prefers-reduced-motion: reduce)').matches) { etat.verset = null; return rendre(); }
  if (p.classList.contains('sort')) return;
  p.classList.add('sort'); b?.classList.add('sort'); v?.classList.add('quitte');
  setTimeout(() => { etat.verset = null; rendre(); const nb = $('#defile .bib-barre'); nb?.classList.add('revient'); }, 400);
}
function feuilleSauvegardes() {
  pageBible(teteFeuille('Bible', 'Signets', '') + `<div class="sv-onglets"></div><div class="sv-filtres"></div><div class="sv-liste"></div>`, () => { majSauv(false); Object.keys(etat.surl).map(lieuDeRef).forEach(x => { if (x && !livreCharge(x[0])) chargerTexte(x[0], () => $('#fe .sv-liste') && majSauv(false)); }); });
}
function majSauv(anime = true) {
  const perso = Object.entries(etat.surl).map(([ref, c]) => ({ ref, couleur: c, texte: texteRef(ref) }));
  const notes = Object.entries(etat.notes).map(([ref, n]) => ({ ref, couleur: 'note', texte: n }));
  const tous = D.SAUVEGARDES.concat(perso, notes);
  const onglet = etat.ongletSauv || 'versets', f = etat.filtreSauv && etat.filtreSauv !== 'notes' ? etat.filtreSauv : 'toutes';
  const C = { jaune: '#f5d660', vert: '#9fd6a8', rose: '#f0b3c6', bleu: '#a9c6f0' };
  const versets = tous.filter(x => x.couleur !== 'note'), lesNotes = tous.filter(x => x.couleur === 'note');
  const compte = k => versets.filter(x => k === 'toutes' || x.couleur === k).length;
  const vis = onglet === 'notes' ? lesNotes : versets.filter(x => f === 'toutes' || x.couleur === f);
  const zo = $('#fe .sv-onglets'), zf = $('#fe .sv-filtres'), zl = $('#fe .sv-liste'); if (!zf || !zl || !zo) return;
  const ong = [['versets', 'Versets', versets.length], ['notes', 'Notes', lesNotes.length]];
  if (!zo.firstChild) zo.innerHTML = `<div class="seg" style="margin:0 0 14px;border:0">${ong.map(([k, t, n]) => `<button data-act="sauv-onglet-${k}" aria-pressed="${onglet === k}">${t} <em>${n}</em></button>`).join('')}</div>`;
  else $$('button', zo).forEach(b => b.setAttribute('aria-pressed', b.dataset.act === 'sauv-onglet-' + onglet));
  const majListe = !!zo.firstChild; /* onglet ou filtre changé (pas la première ouverture) : la liste arrive en fondu */
  if (majListe && !matchMedia('(prefers-reduced-motion: reduce)').matches) queueMicrotask(() => { zl.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' }); if (!zf.hidden) zf.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }); });
  zf.hidden = onglet !== 'versets';
  zf.innerHTML = `<button class="sv-f" data-act="sauv-toutes" aria-pressed="${f === 'toutes'}">Toutes <i>${compte('toutes')}</i></button>${Object.keys(C).map(c => `<button class="sv-f sv-c" data-act="sauv-${c}" aria-pressed="${f === c}" aria-label="${c}"><span style="background:${C[c]}"></span><i>${compte(c)}</i></button>`).join('')}`;
  zl.innerHTML = vis.length ? `<div class="sv-g">${vis.map(x => {
    return `<button class="sv-l" data-act="${actRef(x.ref)}"><span class="sv-pt"${x.couleur === 'note' ? '' : ` style="background:${C[x.couleur] || C.jaune}"`}>${x.couleur === 'note' ? I.notePlein : ''}</span><span class="sv-tx"><b>${esc(x.ref)}</b><span>${esc(x.texte)}</span></span>${sv('<path d="M9 6l6 6-6 6"/>', 15)}</button>`; }).join('')}</div>`
    : `<p class="sv-vide">${onglet === 'notes' ? 'Aucune note pour l’instant. Touchez un verset, puis « Note », pour écrire.' : 'Aucun verset surligné dans cette couleur. Touchez un verset pour le surligner.'}</p>`;
  if (anime && !matchMedia('(prefers-reduced-motion: reduce)').matches) zl.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
}
/* Recherche dans la Bible : le champ prend la place de la barre du haut, les résultats occupent l'écran.
   Trois réponses possibles, dans cet ordre : une référence ou un livre (« Jean 3, 16 », « ps 50 »), un passage (titres des chapitres), les versets. */
/* texte comparable : sans accents ni ponctuation, « œ » = « oe » ; mots séparés par une seule espace */
const pliBible = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[^a-z0-9]+/g, ' ').trim();
/* abréviations et autres noms usuels ; « 1 Samuel » est ici « 1 Rois » (noms de la Septante) */
const ALIAS_LIVRES = { genese: 'gn ge', exode: 'ex', levitique: 'lv', nombres: 'nb', deuteronome: 'dt', josue: 'jos', juges: 'jg', ruth: 'rt', '1regnes': '1 samuel|1 s|1 sm|1 r|1 regnes', '2regnes': '2 samuel|2 s|2 sm|2 r|2 regnes', '3regnes': '3 r|3 regnes', '4regnes': '4 r|4 regnes',
  '1paralipomenes': '1 chroniques|1 ch', '2paralipomenes': '2 chroniques|2 ch', esdras: 'esd', nehemie: 'ne', esther: 'est', judith: 'jdt', tobie: 'tb', '1maccabees': '1 m|1 mac', '2maccabees': '2 m|2 mac', psautier: 'ps psaume psaumes', proverbes: 'pr', ecclesiaste: 'qo ec qohelet', cantiquedescantiques: 'ct', job: 'jb', sagessedesalomon: 'sg', sagessedesirac: 'si siracide ecclesiastique',
  osee: 'os', amos: 'am', michee: 'mi', joel: 'jl', abdias: 'ab', jonas: 'jon', nahum: 'na', habacuc: 'ha', sophonie: 'so', aggee: 'ag', zacharie: 'za', malachie: 'ml', isaie: 'is', jeremie: 'jr', baruch: 'ba', lamentations: 'lm', ezechiel: 'ez', daniel: 'dn',
  matthieu: 'mt', marc: 'mc', luc: 'lc', jean: 'jn', actesdesapotres: 'ac actes', romains: 'rm ro', '1corinthiens': '1 co', '2corinthiens': '2 co', galates: 'ga', ephesiens: 'ep eph', philippiens: 'ph', colossiens: 'col', '1thessaloniciens': '1 th', '2thessaloniciens': '2 th', '1timothee': '1 tm|1 ti', '2timothee': '2 tm|2 ti', tite: 'tt', philemon: 'phm', hebreux: 'he heb', jacques: 'jc', '1pierre': '1 p', '2pierre': '2 p', '1jean': '1 jn', '2jean': '2 jn', '3jean': '3 jn', apocalypse: 'ap' };
const aliasDe = l => { const a = ALIAS_LIVRES[l] || ''; return /^\d/.test(a) ? a.split('|') : a.split(' ').filter(Boolean); };
/* noms et abréviations anglais ; « 1 Samuel » est ici « 1 Kings » */
const ALIAS_EN = { genese: 'gen', exode: 'exod', levitique: 'lev', nombres: 'num', deuteronome: 'deut', josue: 'josh', juges: 'judg', '1regnes': '1 samuel|1 sam', '2regnes': '2 samuel|2 sam', '3regnes': '3 kings|3 kgs', '4regnes': '4 kings|4 kgs', '1paralipomenes': '1 chronicles|1 chr', '2paralipomenes': '2 chronicles|2 chr',
  nehemie: 'neh', tobie: 'tobit tob', psautier: 'psalm psalms pss', proverbes: 'prov', ecclesiaste: 'eccl', cantiquedescantiques: 'song', sagessedesalomon: 'wis wisdom', sagessedesirac: 'sirach sir ecclesiasticus', osee: 'hos', michee: 'mic', abdias: 'obad', nahum: 'nah', habacuc: 'hab', sophonie: 'zeph', aggee: 'hag', zacharie: 'zech', malachie: 'mal', isaie: 'isa', jeremie: 'jer', lamentations: 'lam', ezechiel: 'ezek', daniel: 'dan',
  matthieu: 'matt', marc: 'mk', luc: 'lk', jean: 'jn', actesdesapotres: 'acts', romains: 'rom', '1corinthiens': '1 cor', '2corinthiens': '2 cor', galates: 'gal', ephesiens: 'eph', philippiens: 'phil', '1thessaloniciens': '1 thess', '2thessaloniciens': '2 thess', '1timothee': '1 tim', '2timothee': '2 tim', tite: 'titus', philemon: 'philem', jacques: 'james jas', '1pierre': '1 pet', '2pierre': '2 pet', apocalypse: 'rev' };
const aliasEn = l => { const a = ALIAS_EN[l] || ''; return /^\d/.test(a) ? a.split('|') : a.split(' ').filter(Boolean); };
/* « jean 3 16 », « ps 50 », « 1 co 13 », « jean » : { livres, c, v } */
function lireReference(q) {
  const m = q.replace(/^(\d)([a-z])/, '$1 $2').match(/^((?:\d )?[a-z][a-z ]*?)(?: ?(\d+))?(?: (\d+))?$/); if (!m) return null;
  const n = m[1].trim(), c = +m[2] || 0, v = +m[3] || 0, ids = LIVRES.flatMap(g => g.l.map(x => x[2]));
  const exact = ids.filter(l => pliBible(nomLivre(l)) === n || pliBible(nomLu(l)) === n || aliasDe(l).includes(n) || (anglais() && aliasEn(l).includes(n)));
  let livres = exact.length ? exact : n.length < 3 ? [] : ids.filter(l => { const p = pliBible(nomLu(l)); return p.startsWith(n) || (' ' + p).includes(' ' + n) || aliasDe(l).some(a => a.length > 3 && a.startsWith(n)); });
  livres = livres.map(prefTrad); /* la recherche suit la traduction choisie pour l'Ancien Testament */
  const ouverts = livres.filter(l => !c || lisible(l, c)); /* chapitre qui n'existe pas (« Jean 40 ») : on propose le livre */
  return ouverts.length ? { livres: ouverts.slice(0, 3), c, v } : livres.length ? { livres: livres.slice(0, 3), c: 0, v: 0 } : null;
}
const indexBible = {}; /* versets de chaque livre, préparés une seule fois : [chapitre, rang, texte, texte comparable] */
const versetsBible = l => indexBible[l] || (livreCharge(l) ? indexBible[l] = Object.entries(BI.textes[l]).flatMap(([c, B]) => B.fr.map((t, i) => t && [+c, i, t, ` ${pliBible(t)} `]).filter(Boolean)) : []);
let passagesBible = null; /* titres des chapitres et intertitres : [livre, chapitre, verset, titre, titre comparable] */
const lesPassages = () => passagesBible || (passagesBible = LIVRES.flatMap(g => g.l).flatMap(([, , l]) => Object.entries((BI.edition[l] || {}).chapitres || {}).flatMap(([c, E]) => [[l, +c, 0, E.t], ...(E.sections || []).filter(s => s[0] > 1 || s[1] !== E.t).map(s => [l, +c, s[0], s[1]])].filter(x => x[3]).map(x => [...x, ` ${pliBible(x[3])} `]))));
/* un mot est trouvé entier, au singulier, ou comme début de mot (à partir de quatre lettres : « foi » ne doit pas donner « fois ») */
const motDans = (t, m, large) => t.includes(` ${m} `) ? 2 : (m.length > 3 || large) && t.includes(' ' + m) ? 1 : m.length > 3 && /s$/.test(m) && t.includes(` ${m.slice(0, -1)} `) ? 1 : 0;
function noteTexte(t, q, mots, large) {
  let n = 0; for (const m of mots) { const k = motDans(t, m, large); if (!k) return 0; n += k; }
  return mots.length > 1 && t.includes(` ${q}`) ? 3 : n === 2 * mots.length ? 2 : 1;
}
/* met en valeur les mots cherchés, même écrits sans accents */
function marquerMots(texte, mots) {
  return texte.split(/([^\p{L}\p{M}\p{N}]+)/u).map((p, i) => { const f = i % 2 ? '' : pliBible(p);
    return f && mots.some(m => f === m || (m.length > 3 ? f.startsWith(m) || (/s$/.test(m) && f === m.slice(0, -1)) : false)) ? `<mark>${esc(p)}</mark>` : esc(p); }).join('').replace(/<\/mark> <mark>/g, ' ');
}
const THEMES_BIBLE = ['Miséricorde', 'Lumière', 'Paix', 'Pardon', 'Joie', 'Espérance', 'Consolation', 'Prière'];
const CONNUS_BIBLE = [['Le fils prodigue', 'luc', 15], ['Les Béatitudes', 'matthieu', 5], ['Le bon Pasteur', 'jean', 10], ['Ayez pitié de moi, Seigneur', 'psautier', 50]];
function bibleChercheOuvrir() {
  const barre = $('#defile .bib-barre:not(.fixe)'); if (!barre || $('.bc', barre)) return;
  document.documentElement.classList.remove('bib-cache'); document.documentElement.classList.add('bib-cherche-on');
  [...barre.children].forEach(x => x.classList.add('bc-cache'));
  if (!$('#bc-voile')) { const vo = document.createElement('div'); vo.id = 'bc-voile'; vo.className = 'bc-voile'; vo.onclick = () => bibleChercheFermer(); vo.style.height = defile.clientHeight + 'px'; vo.style.marginBottom = -defile.clientHeight + 'px'; barre.after(vo); }
  const croix = sv('<path d="M6 6l12 12M18 6L6 18"/>', 13), loupe = sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 19), fleche = sv('<path d="M9 6l6 6-6 6"/>', 16);
  barre.insertAdjacentHTML('beforeend', `<div class="bc"><div class="bc-tete"><label class="bc-champ">${loupe}<input id="bc-q" type="search" placeholder="Un mot ou Jean 3, 16" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" aria-label="Rechercher dans la Bible"><button type="button" class="bc-vider" aria-label="Effacer" hidden>${croix}</button></label><button class="bc-fin" data-act="bible-cherche-fermer">Annuler</button></div>
    <div class="bc-res" id="bc-res"></div></div>`);
  const q = $('#bc-q'), box = $('#bc-res'), livresIci = LIVRES.flatMap(g => g.l.map(x => prefTrad(x[2]))); let portee = 'tout', attente = 0, reste = 0, combien = 40;
  box.style.height = Math.max(200, defile.getBoundingClientRect().bottom - box.getBoundingClientRect().top) + 'px';
  /* petite image du livre, sinon ses initiales sur sa couleur */
  const image = (l, src) => { src = src || (ICONE_LIVRE[l] ? `v/livres/${ICONE_LIVRE[l]}.webp` : ''); const m = nomLu(l).match(/^(\d)?\s*(.{2})/); return `<span class="bc-im">${esc((m[1] || '') + m[2])}${src ? `<img src="${src}" alt="" decoding="async" onerror="this.remove()">` : ''}</span>`; };
  const ligne = (l, act, titre, sous, src) => `<button class="bc-ligne" data-ton="${tonDe(l)}" data-act="${act}">${image(l, src)}<span><b>${titre}</b><small>${sous}</small></span>${fleche}</button>`;
  const vide = () => { const rec = lire('bible-cherches', []);
    return `${rec.length ? `<p class="bc-h">Récemment<button type="button" class="bc-oublier">Effacer</button></p><div class="bc-puces">${rec.map(t => `<button type="button" data-bcq="${esc(t)}">${sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.500V12l3 2"/>', 15)}<span>${esc(t)}</span></button>`).join('')}</div>` : ''}
      <p class="bc-h">Thèmes</p><div class="bc-puces">${THEMES_BIBLE.map(t => `<button type="button" data-bcq="${enLangue(t)}"><span>${t}</span></button>`).join('')}</div>
      <p class="bc-h">Passages connus</p><div class="bc-carte">${CONNUS_BIBLE.map(([t, l, c]) => ligne(l, `bible-cherche-chap-${l}-${c}`, t, `${esc(nomLu(l))} ${c}`, (sceneDe(l, c) || {}).src)).join('')}</div>`; };
  const maj = () => {
    if (!box.isConnected) return;
    $('.bc-vider', barre).hidden = !q.value;
    const v = pliBible(q.value), mots = [...new Set(v.split(' '))].filter(Boolean);
    if (v.length < 2) { box.innerHTML = vide(); return; }
    const R = lireReference(v); let h = '';
    if (R && R.livres.length) h += `<div class="bc-carte">${R.livres.map(l => { const B = R.c && texteChap(l, R.c), t = R.v && B && ecrit(B)[R.v - 1], E = editionDe(l, R.c) || {}, n = esc(nomLu(l));
      return t ? ligne(l, `bible-cherche-aller-${l}-${R.c}-${R.v - 1}`, anglais() ? `${n} ${R.c}:${R.v}` : `${n} ${R.c}, ${R.v}`, esc(t)) : R.c ? ligne(l, `bible-cherche-chap-${l}-${R.c}`, `${n} ${R.c}`, esc(E.t || 'Lire le chapitre'), (sceneDe(l, R.c) || {}).src)
        : ligne(l, `bible-cherche-livre-${l}`, n, `${livreDe(l).n} chapitre${livreDe(l).n > 1 ? 's' : ''}`); }).join('')}</div>`;
    const estRef = R && R.livres.length && R.c;
    const cote = l => livreDe(l).groupe.nt ? 'nt' : 'at';
    const P = estRef ? [] : lesPassages().map(x => [noteTexte(x[4], v, mots), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);
    if (P.length) h += `<p class="bc-h">Passages</p><div class="bc-carte">${P.map(([l, c, k, t]) => ligne(l, k > 1 ? `bible-cherche-aller-${l}-${c}-${k - 1}` : `bible-cherche-chap-${l}-${c}`, esc(t), `${esc(nomLu(l))} ${c}${k > 1 ? (anglais() ? ':' : ', ') + k : ''}`, (sceneDe(l, c) || {}).src)).join('')}</div>`;
    if (!estRef) {
      const trouver = large => livresIci.flatMap(l => versetsBible(l).map(x => [noteTexte(x[3], v, mots, large), l, x]).filter(x => x[0]));
      let tout = trouver(false); if (!tout.length) tout = trouver(true);
      tout.sort((a, b) => b[0] - a[0]); /* tri stable : à égalité, l'ordre de la Bible */
      const nb = { tout: tout.length, at: 0, nt: 0 }; tout.forEach(x => nb[cote(x[1])]++);
      const r = portee === 'tout' ? tout : tout.filter(x => cote(x[1]) === portee), nombre = n => n.toLocaleString(anglais() ? 'en-GB' : 'fr-FR');
      if (tout.length) h += `<p class="bc-h">Versets</p><div class="bc-portee">${[['tout', 'Toute la Bible'], ['at', 'Ancien'], ['nt', 'Nouveau']].map(([k, t]) => `<button type="button" data-bcp="${k}" aria-pressed="${k === portee}"><span>${t}</span> <small>${nombre(nb[k])}</small></button>`).join('')}</div>
        ${r.slice(0, combien).map(([, l, [c, i, t]]) => `<button class="bc-v" data-ton="${tonDe(l)}" data-act="bible-cherche-aller-${l}-${c}-${i}"><small>${esc(nomLu(l))} ${c}${anglais() ? ':' : ', '}${i + 1}</small><span>${marquerMots(t, mots)}</span></button>`).join('')}
        ${r.length > combien ? '<button type="button" class="bc-plus">Afficher plus de versets</button>' : ''}${r.length ? '' : '<p class="bc-rien">Aucun verset dans cette partie de la Bible.</p>'}`;
      if (reste) h += '<p class="bc-rien">Recherche en cours…</p>';
      else if (!h) h = `<div class="bc-zero">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 30)}<b>Aucun verset trouvé</b><span>Essayez un autre mot, ou une référence comme « Jean 3, 16 ».</span></div>`;
    }
    box.innerHTML = h;
  };
  const bientot = () => { clearTimeout(attente); attente = setTimeout(maj, 140); }, neuf = () => { combien = 40; portee = 'tout'; box.scrollTop = 0; };
  livresIci.forEach(l => { if (!livreCharge(l)) { reste++; chargerTexte(l, () => { reste--; if (pliBible(q.value).length > 1) bientot(); }); } });
  q.addEventListener('input', () => { neuf(); bientot(); });
  q.addEventListener('keydown', e => { if (e.key === 'Enter') q.blur(); if (e.key === 'Escape') bibleChercheFermer(); });
  $('.bc-vider', barre).onclick = e => { e.preventDefault(); q.value = ''; neuf(); maj(); q.focus(); };
  box.addEventListener('touchmove', () => q.blur(), { passive: true }); /* le clavier s'efface quand on fait défiler */
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.bcq) { q.value = b.dataset.bcq; neuf(); maj(); }
    else if (b.dataset.bcp) { portee = b.dataset.bcp; combien = 40; maj(); }
    else if (b.classList.contains('bc-plus')) { const y = box.scrollTop; combien += 60; maj(); box.scrollTop = y; }
    else if (b.classList.contains('bc-oublier')) { ecrire('bible-cherches', []); maj(); }
    else if (b.dataset.act && q.value.trim()) { const t = q.value.trim(); ecrire('bible-cherches', [t, ...lire('bible-cherches', []).filter(x => pliBible(x) !== pliBible(t))].slice(0, 5)); } });
  maj(); q.focus({ preventScroll: true });
}
function bibleChercheFermer(vite) {
  const bc = $('.bc'), barre = bc && bc.parentElement, vo = $('#bc-voile'); document.documentElement.classList.remove('bib-cherche-on');
  const finir = () => { bc?.remove(); vo?.remove(); if (barre) [...barre.children].forEach((x, i) => { x.classList.remove('bc-cache'); if (!vite) { x.style.animationDelay = (i * 40) + 'ms'; x.classList.remove('bc-revient'); void x.offsetWidth; x.classList.add('bc-revient'); setTimeout(() => { x.classList.remove('bc-revient'); x.style.animationDelay = ''; }, 700); } }); };
  if (!bc || vite || matchMedia('(prefers-reduced-motion: reduce)').matches) return finir();
  document.activeElement?.blur(); bc.classList.add('sort'); vo?.classList.add('sort'); setTimeout(finir, 330);
}
function feuilleRechercheBible() {
  const corpus = D.JEAN1.fr.map((t, i) => ['Jean 1, ' + (i + 1), t]).concat(...Object.values(D.LECTURES).map(L => { let n = L.debut; return L.v.map(t => { const m = t.match(/^(\d+)\|(.*)$/); if (m) { n = +m[1]; t = m[2]; } return [L.ref.replace(/\.[\d\-, ;.]+$/, '') + ', ' + (n++), t]; }); }));
  let portee = 'Toute la Bible';
  feuille(teteFeuille('Un mot, une expression', 'Rechercher', 'dans la Bible') +
    `<div class="champ" style="background:var(--gris)">${I.loupe}<input id="q-bible" type="search" placeholder="Miséricorde, lumière…" aria-label="Rechercher dans la Bible"><button class="btn-gris bib-go" id="go-bible">Chercher</button></div>
    <div class="carrousel" style="padding:14px 0;gap:8px">${['Toute la Bible', 'Ancien Testament', 'Nouveau Testament'].map((p, i) => `<button class="puce-filtre" data-portee="${p}" aria-pressed="${i === 0}">${p}</button>`).join('')}</div><div id="res-bible"></div>`,
    f => {
      const q = $('#q-bible', f), res = $('#res-bible', f);
      const chercher = () => { const v = q.value.trim().toLowerCase(); if (!v) { res.innerHTML = ''; return; }
        const r = portee === 'Ancien Testament' ? [] : corpus.filter(([, t]) => t.toLowerCase().includes(v));
        res.innerHTML = r.length ? `<p class="rch-h" style="margin:8px 4px 8px">Versets <span>${r.length}</span></p><div class="rch-g" style="margin:0">` + r.map(([ref, t]) => `<div class="bib-res"><b>${ref}</b><p>${esc(t).replace(new RegExp(v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`)}</p></div>`).join('') + '</div>' : `<div class="rch-vide" style="margin-top:30px"><span>${I.loupe}</span><b>Aucun verset trouvé</b><p>Seuls quelques textes sont chargés dans cette démo.</p></div>`; };
      q.addEventListener('input', chercher); $('#go-bible', f).onclick = chercher;
      $$('[data-portee]', f).forEach(b => b.onclick = () => { portee = b.dataset.portee; $$('[data-portee]', f).forEach(x => x.setAttribute('aria-pressed', x === b)); chercher(); });
      setTimeout(() => q.focus(), 300);
    });
}
function feuilleAffichage() {
  const ligne = (k, t, s) => `<div class="param-ligne" style="padding:14px 18px"><span><b>${t}</b><span class="s" style="font-size:13px">${s}</span></span><button class="inter" role="switch" aria-checked="${etat[k]}" data-bascule="${k}" aria-label="${t}"></button></div>`;
  pageBible(`${teteFeuille('Bible', 'Affichage', 'du texte')}
    <p class="eb gris" style="margin:14px 4px 12px">Taille du texte</p>
    <div style="border-radius:20px;background:var(--gris);padding:18px 16px;display:flex;align-items:center;gap:14px"><span style="font-family:var(--serif);font-size:15px;color:var(--doux)">A</span><input id="taille" type="range" min="14" max="26" step="1" value="${etat.police}" style="flex:1;accent-color:var(--titre)" aria-label="Taille du texte"><span style="font-family:var(--serif);font-size:24px;color:var(--titre)">A</span></div>
    <p id="apercu" style="margin:16px 6px 0;font-family:var(--serif);font-size:${etat.police + 3}px;line-height:1.6;color:var(--texte)">Au commencement était la Parole, et la Parole était avec Dieu.</p>
    <p class="eb gris" style="margin:26px 4px 12px">Langue du texte</p>
    <div style="border-radius:20px;background:var(--gris);padding:14px;display:flex;align-items:center;gap:14px"><span style="width:50px;height:50px;border-radius:14px;background:var(--carte);display:flex;align-items:center;justify-content:center;font-family:var(--serif);font-size:24px;color:var(--titre)">Fr</span><span><b style="color:var(--titre);font-size:17px">Français</b><span style="display:block;color:var(--doux);font-size:13px">Seule traduction disponible pour l’instant</span></span></div>
    <p class="eb gris" style="margin:26px 4px 12px">Seconde langue</p>
    <div class="seg" style="margin:0;border:0">${Object.entries(LANGUES2).map(([l, n]) => `<button data-l2="${l}" aria-pressed="${etat.langue2 === l}" style="color:var(--doux)">${n}</button>`).join('')}</div>
    <p class="eb gris" style="margin:26px 4px 12px">Affichage</p>
    <div class="seg" style="margin:0;border:0"><button data-bil="0" aria-pressed="${!etat.bilingue}" style="color:var(--doux)">Une langue</button><button data-bil="1" aria-pressed="${etat.bilingue}" style="color:var(--doux)">Bilingue</button></div>
    <p class="eb gris" style="margin:26px 4px 12px">Lecture</p>
    <div class="param-carte" style="margin:0;background:var(--gris);border:0">${ligne('continue', 'Lecture continue', 'Enchaîner tout le livre sans s’arrêter')}${ligne('latinSeul', 'Langue secondaire uniquement', 'Lire le grec, le latin ou le slavon seul ; le français au toucher d’un verset')}</div>`,
    f => {
      const r = $('#taille', f), ap = $('#apercu', f);
      r.oninput = () => { etat.police = +r.value; ap.style.fontSize = (+r.value + 3) + 'px'; ecrire('police', etat.police); $$('.bib-texte, .bib-suite').forEach(v => v.style.fontSize = (+r.value + 2) + 'px'); /* texte de la Bible : deux crans de plus pour tous */ $$('.lc-texte').forEach(v => v.style.fontSize = (+r.value + 2) + 'px'); };
      $$('[data-l2]', f).forEach(b => b.onclick = () => { etat.langue2 = b.dataset.l2; ecrire('langue2', etat.langue2); $$('[data-l2]', f).forEach(x => x.setAttribute('aria-pressed', x === b)); rendre(); });
      $$('[data-bil]', f).forEach(b => b.onclick = () => { etat.bilingue = b.dataset.bil === '1'; ecrire('bilingue', etat.bilingue); $$('[data-bil]', f).forEach(x => x.setAttribute('aria-pressed', x === b)); rendre(); });
      $$('[data-bascule]', f).forEach(b => b.onclick = () => { const k = b.dataset.bascule; etat[k] = !etat[k]; ecrire(k, etat[k]); b.setAttribute('aria-checked', etat[k]); rendre(); });
    });
}
function feuilleReglagesBible(seul) {
  const ICB = { livre: '<path d="M12 6.4C9.9 5 7.2 4.5 3.8 4.8v13.5c3.4-.3 6.1.2 8.2 1.6zM12 6.4c2.1-1.4 4.8-1.9 8.2-1.6v13.5c-3.4-.3-6.1.2-8.2 1.6z"/>',
    croix: '<path d="M2.6 5h12.6M9 3.2V5M6.2 8.6c1.6 2.7 3.6 4.9 5.8 6.6M13.4 5.6c-1.4 5.2-4.4 8.9-9 11.2M12.9 20.6l4.4-10.4 4.4 10.4M14.6 17.6h5.4"/>', lignes: '<path d="M5 7h14M5 11h14M5 15h9M5 19h6"/>' };
  const liste = (i, t, act, opts, val) => `<label class="rg-l rg-sel"><span class="rg-i">${sv(ICB[i], 17)}</span><span class="rg-t">${t}</span><span class="rg-v"><select data-menu="${act}" aria-label="${t}">${opts.map(([v, l]) => `<option value="${v}"${val === v ? ' selected' : ''}>${l}</option>`).join('')}</select>${sv('<path d="M8 10l4-4 4 4M8 14l4 4 4-4"/>', 15)}</span></label>`;
  const seg = (nom, opts, val) => `<div class="seg" style="margin:0;border:0" data-rb="${nom}">${opts.map(([v, t]) => `<button data-v="${v}" aria-pressed="${val === v}">${t}</button>`).join('')}</div>`;
  const tit = t => `<p class="eb gris" style="margin:26px 4px 12px">${t}</p>`;
  const modeLangue = () => etat.latinSeul ? 'seule' : etat.bilingue ? 'bil' : 'fr';
  const html = `${teteFeuille('Bible', 'Réglages', '')}
    <p class="eb gris" style="margin:14px 4px 12px">Taille du texte</p>
    <div style="border-radius:20px;background:var(--gris);padding:18px 16px;display:flex;align-items:center;gap:14px"><span style="font-family:var(--serif);font-size:15px;color:var(--doux)">A</span><input id="taille" type="range" min="14" max="26" step="1" value="${etat.police}" style="flex:1;accent-color:var(--titre)" aria-label="Taille du texte"><span style="font-family:var(--serif);font-size:24px;color:var(--titre)">A</span></div>
    <p id="apercu" style="margin:16px 6px 0;font-family:var(--serif);font-size:${etat.police + 3}px;line-height:1.6;color:var(--texte)">${APERCU[etat.langue1] || APERCU.fr}</p>
    ${tit('Affichage')}<div class="rb-aff">${seg('aff', [['versets', 'Verset par verset'], ['para', 'En continu']], paraBloque() ? 'versets' : etat.bibAff).replace('<button data-v="para"', paraBloque() ? '<button data-v="para" disabled aria-disabled="true"' : '<button data-v="para"')}${paraBloque() ? '<p class="rg-note" style="margin:10px 6px 0">Avec une langue liturgique sous chaque verset, seul l’affichage verset par verset est possible.</p>' : ''}</div>
    ${tit('Fond de lecture')}
    <div class="fb-choix">${[['auto', 'Comme l’app'], ['blanc', 'Blanc'], ['creme', 'Crème'], ['sombre', 'Sombre'], ['noir', 'Noir']].map(([k, t]) => `<button data-fb="${k}" aria-pressed="${etat.fondBible === k}"><span class="fb-${k} fb-page" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><small>${t}</small></button>`).join('')}</div>
    ${tit('Langue et traduction')}
    <div class="rg-g rb-g">${liste('livre', 'Langue', 'langue1', Object.entries(LANGUES1), etat.langue1)}<div class="rg-l"><span class="rg-i">${sv(ICB.lignes, 17)}</span><span class="rg-t">Traduction</span><span class="rg-v" id="rb-trad">${esc(nomTrad())}</span></div></div>
    ${tit('Langues liturgiques')}
    <div class="rb-g rg-g">${liste('croix', 'Langue', 'liturg', [['aucune', 'Aucune'], ...Object.entries(LANGUES2)], etat.bilingue ? etat.langue2 : 'aucune')}${etat.bilingue ? liste('lignes', 'Présentation', 'liturgaff', [['sous', 'Sous chaque verset'], ['seule', 'Seule']], etat.latinSeul ? 'seule' : 'sous') : ''}</div>
    <p class="rg-note" style="margin:10px 6px 0">${etat.bilingue ? (etat.latinSeul ? `Le ${LANGUES2[etat.langue2].toLowerCase()} seul ; la traduction s’affiche en touchant un verset.` : `Le ${LANGUES2[etat.langue2].toLowerCase()} s’affiche sous chaque verset.`) : 'Affichez le grec, le slavon ou le latin à côté de la traduction.'}</p>
    ${tit('Lecture')}
    <div class="param-carte" style="margin:0;background:var(--gris);border:0"><div class="param-ligne" style="padding:14px 18px"><span><b>Lecture continue</b><span class="s" style="font-size:13px">Enchaîner tout le livre sans s’arrêter</span></span><button class="inter" role="switch" aria-checked="${etat.continue}" data-bascule="continue" aria-label="Lecture continue"></button></div>${ancienDe(lieuBible()[0]).chapitres ? `<div class="param-ligne" style="padding:14px 18px"><span><b>Titres traditionnels</b><span class="s" style="font-size:13px">Ceux du sommaire de l’Évangile, à la place des nôtres</span></span><button class="inter" role="switch" aria-checked="${etat.titresTrad}" data-bascule="titresTrad" aria-label="Titres traditionnels"></button></div>` : ''}</div>
    <p class="rg-note" style="margin:14px 6px 0">En continu, une petite bulle suit les versets commentés par les Pères : touchez-la pour lire les commentaires.</p>`;
  if (seul) return html;
  pageBible(html, f => {
      const r = $('#taille', f), ap = $('#apercu', f);
      r.oninput = () => { etat.police = +r.value; ap.style.fontSize = (+r.value + 3) + 'px'; ecrire('police', etat.police); $$('.bib-texte,.bib-suite').forEach(v => v.style.fontSize = (+r.value + 2) + 'px'); };
      $$('[data-fb]', f).forEach(b => b.onclick = () => { etat.fondBible = b.dataset.fb; ecrire('fondBible', etat.fondBible); $$('[data-fb]', f).forEach(x => x.setAttribute('aria-pressed', x === b)); document.documentElement.classList.add('fb-transition'); appliquerTheme(); setTimeout(() => document.documentElement.classList.remove('fb-transition'), 500); });
      $$('[data-rb]', f).forEach(s => $$('button', s).forEach(b => b.onclick = () => {
        const v = b.dataset.v, nom = s.dataset.rb;
        if (nom === 'aff') { etat.bibAff = v; ecrire('bibAff', v); }
        if (nom === 'l2') { etat.langue2 = v; ecrire('langue2', v); $('[data-rb="mode"] [data-v="seule"]', f).textContent = LANGUES2[v] + ' seul'; }
        if (nom === 'mode') { etat.bilingue = v !== 'fr'; etat.latinSeul = v === 'seule'; ecrire('bilingue', etat.bilingue); ecrire('latinSeul', etat.latinSeul); }
        $$('button', s).forEach(x => x.setAttribute('aria-pressed', x === b)); rendre();
      }));
      $$('[data-bascule]', f).forEach(b => b.onclick = () => { const k = b.dataset.bascule; etat[k] = !etat[k]; ecrire(k, etat[k]); b.setAttribute('aria-checked', etat[k]); rendre(); });
    });
}
/* redessine les langues liturgiques dans la feuille ouverte, sans la fermer */
function majReglagesBible() {
  const g = document.querySelectorAll('#fe .rb-g'); if (g.length < 2) return;
  const tmp = document.createElement('div'); tmp.innerHTML = feuilleReglagesBible(true);
  const n = tmp.querySelectorAll('.rb-g'); if (n.length < 2) return;
  const p = g[1].nextElementSibling, q = n[1].nextElementSibling; g[1].replaceWith(n[1]); if (p && q) p.textContent = q.textContent;
  const a1 = $('#fe .rb-aff'), a2 = tmp.querySelector('.rb-aff'); if (a1 && a2) { a1.replaceWith(a2); $$('button', a2).forEach(b => b.onclick = () => { if (b.disabled) return; etat.bibAff = b.dataset.v; ecrire('bibAff', b.dataset.v); $$('button', a2).forEach(x => x.setAttribute('aria-pressed', x === b)); rendre(); }); }
}
/* Choisir un livre : liste classique, le livre touché déplie ses chapitres ; lectures récentes en bas */
const RECENTES = [['Jean 1', 'jean', 1, 'En cours · verset 2'], ['Psaume 50', 'psautier', 50, 'Hier'], ['Matthieu 5', 'matthieu', 5, 'Il y a 3 jours'], ['Luc 2', 'luc', 2, 'La semaine dernière']];
const ICONE_LIVRE = (() => { const m = {}, p = (fig, ids) => ids.split(' ').forEach(i => m[i] = fig);
  p('moise-kiji', 'genese exode levitique nombres deuteronome'); p('josue', 'josue'); p('gedeon', 'juges'); p('ruth', 'ruth');
  p('samuel', '1regnes'); p('david', '2regnes psautier'); p('salomon', '3regnes proverbes ecclesiaste cantiquedescantiques sagessedesalomon'); p('elie', '4regnes');
  p('esdras', '1paralipomenes 2paralipomenes esdras 1esdras'); p('nehemie', 'nehemie'); p('esther', 'esther'); p('job', 'job');
  p('isaie', 'isaie'); p('jeremie', 'jeremie lamentations lettredejeremie'); p('baruch', 'baruch'); p('ezechiel', 'ezechiel'); p('daniel', 'daniel');
  'osee joel amos abdias jonas michee nahum habacuc sophonie aggee zacharie malachie matthieu marc luc jean jacques jude tobie judith'.split(' ').forEach(i => m[i] = i);
  p('luc', 'actesdesapotres'); p('jean', '1jean 2jean 3jean apocalypse'); p('pierre', '1pierre 2pierre');
  p('paul', 'romains 1corinthiens 2corinthiens galates ephesiens philippiens colossiens 1thessaloniciens 2thessaloniciens 1timothee 2timothee tite philemon hebreux');
  p('maccabees', '1maccabees 2maccabees 3maccabees 4maccabees'); p('sirac', 'sagessedesirac'); p('manasse', 'prieredemanasse');
  /* pas d'icône byzantine trouvée pour ces figures : l'abréviation reste */
  for (const k in m) if (['esdras', 'tobie', 'sirac', 'manasse'].includes(m[k])) delete m[k];
  for (const l in SEG) if (m[l]) m['ls_' + l] = m[l];
  return m; })();
function feuilleLivres(deplier) {
  let test = lire('testament', 'tout'), q = '';
  const abrev = n => { const m = n.match(/^(\d)\s+(.*)$/), b = (m ? m[2] : n).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); return (m ? m[1] : '') + b[0].toUpperCase() + b[1]; };
  const simple = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const livre = ([nom, , b]) => { const p = prefTrad(b), l = [nom, livreDe(p).n, p]; return `<div class="fl-livre${l[2] === etat.lieu[0] ? ' actuel' : ''}${l[2] === deplier ? ' ouvert' : ''}" data-l="${l[2]}">
      <button class="fl-nom" data-fl="${l[2]}" aria-expanded="${l[2] === deplier}"><span class="fl-ab">${abrev(l[0])}${ICONE_LIVRE[l[2]] ? `<img src="v/livres/${ICONE_LIVRE[l[2]]}.webp" alt="" decoding="async" onerror="this.remove()">` : ''}</span><span class="fl-n">${esc(l[0])}${l[2] === etat.lieu[0] ? '<em>En cours</em>' : ''}</span><small>${l[1]}</small><span class="fl-fl">${sv('<path d="M8 10l4 4 4-4"/>', 16)}</span></button>
      <div class="fl-ch"><div class="fl-grille">${Array.from({ length: l[1] }, (_, i) => `<button data-act="livre-chap" data-livre="${l[2]}" data-chap="${i + 1}"${l[2] === etat.lieu[0] && i + 1 === etat.lieu[1] ? ' class="en-cours"' : ''}>${i + 1}</button>`).join('')}</div></div>
    </div>`; };
  const liste = () => { const h = LIVRES.filter(g => test === 'tout' || (test === 'nt') === g.nt).map(g => { const l = g.l.filter(x => !q || simple(x[0]).includes(q)); return l.length ? `<p class="fl-groupe">${esc(g.t)}<span>${l.length}</span></p><div class="fl-carte">${l.map(livre).join('')}</div>` : ''; }).join('');
    return h || `<p class="fl-aucun">Aucun livre ne correspond.</p>`; };
  feuille(`${teteFeuille('La Bible', 'Les livres', '')}
    <label class="fl-cherche">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 17)}<input type="search" placeholder="Chercher un livre" aria-label="Chercher un livre" autocomplete="off"></label>
    <div class="seg fl-seg" style="margin:0 0 4px;border:0">${[['tout', 'Toute la Bible'], ['at', 'Ancien'], ['nt', 'Nouveau']].map(([k, t]) => `<button data-t="${k}" aria-pressed="${k === test}">${t}</button>`).join('')}</div>
    <div class="fl-liste">${liste()}</div>`,
    f => {
      f.classList.add('feuille-livres');
      const zl = $('.fl-liste', f);
      const doux = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      const glisse = (bloc, ouvre) => {
        const ch = $('.fl-ch', bloc);
        (ch._anim || []).forEach(a => a.cancel());
        const h0 = ch.getBoundingClientRect().height;
        bloc.classList.toggle('ouvert', ouvre); $('.fl-nom', bloc).setAttribute('aria-expanded', ouvre);
        const h1 = ch.getBoundingClientRect().height;
        if (!doux || h0 === h1) return;
        /* la grille reste à sa taille finale ; seul le conteneur (overflow:hidden) change de hauteur : aucun saut à la fin */
        ch.style.height = h0 + 'px';
        const a = ch.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 420, easing: 'cubic-bezier(.32,.72,0,1)' });
        const g = $('.fl-grille', ch).animate(ouvre ? [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 1 }, { opacity: 0 }], { duration: ouvre ? 380 : 220, easing: 'ease-out', fill: 'both' });
        ch._anim = [a, g];
        a.onfinish = () => { ch.style.height = ''; g.cancel(); ch._anim = null; };
        a.oncancel = () => { ch.style.height = ''; };
      };
      const ouvrir = bloc => {
        const ouvre = !bloc.classList.contains('ouvert');
        $$('.fl-livre.ouvert', zl).forEach(b => { if (b !== bloc) glisse(b, false); });
        glisse(bloc, ouvre);
        if (ouvre) { /* on fait défiler pendant l'ouverture, pas après */
          const fin = bloc.offsetTop + bloc.offsetHeight, bas = f.scrollTop + f.clientHeight - 30;
          if (fin > bas) f.scrollTo({ top: f.scrollTop + Math.min(fin - bas, bloc.offsetTop - f.scrollTop - 90), behavior: doux ? 'smooth' : 'auto' });
        }
      };
      zl.addEventListener('click', e => { const b = e.target.closest('[data-fl]'); if (b) ouvrir(b.parentElement); });
      $('.fl-cherche input', f).addEventListener('input', e => { q = simple(e.target.value.trim()); zl.innerHTML = liste(); });
      $$('.fl-seg button', f).forEach(b => b.onclick = () => { test = b.dataset.t; ecrire('testament', test); $$('.fl-seg button', f).forEach(x => x.setAttribute('aria-pressed', x === b)); zl.innerHTML = liste(); });
      const cible = $(`.fl-livre[data-l="${deplier || 'jean'}"]`, f);
      if (cible && deplier) requestAnimationFrame(() => { f.scrollTop = Math.max(0, cible.getBoundingClientRect().top - f.getBoundingClientRect().top + f.scrollTop - 140); });
    });
}
/* Choisir un chapitre du livre en cours : grille propre, chapitre en cours mis en avant */
function feuilleChapitres(id) {
  const L = livreDe(id) || livreDe('jean'), R = reprise(), jean = L.id === R.l, titres = !!(editionDe(L.id) || {}).parties, ps = baseDe(L.id) === 'psautier';
  const v = R.v, pc = Math.round(100 * R.part);
  pageBible(`${teteFeuille(esc(L.groupe.t), esc(L.nom), '')}
    <p class="fc-sous">${L.n} ${ps ? 'psaumes' : L.n > 1 ? 'chapitres' : 'chapitre'}${jean ? ` · en cours : ${ps ? 'psaume' : 'chapitre'} ${R.c}, verset ${v + 1}` : ''}</p>
    ${titres ? sommaire(L.id, true) : `<div class="fc-grille">${Array.from({ length: L.n }, (_, i) => { const c = jean && i + 1 === R.c;
      return `<button data-act="livre-chap" data-livre="${L.id}" data-chap="${i + 1}"${c ? ' class="en-cours" aria-current="true"' : ''} aria-label="${ps ? 'Psaume' : 'Chapitre'} ${i + 1}">${i + 1}${c ? `<i style="--p:${pc}%"></i>` : ''}</button>`; }).join('')}</div>`}
    <button class="fc-livres" data-act="choisir-livre">${sv('<path d="M5 4.5h4v15H5zM10.5 4.5h4v15h-4zM16 5.2l3.6-.9 3 14.3-3.6.9z"/>', 17)}Changer de livre</button>`,
    f => { f.classList.add('feuille-chap'); const c = $('.be-ch.en-cours', f); if (c) requestAnimationFrame(() => { f.scrollTop = Math.max(0, c.offsetTop - 160); }); });
}
function feuilleCommentaires(k) {
  const l = k != null ? [k] : (selV().length ? selV() : [0]), avec = l.filter(v => nbCom(v) > 0), n = l.reduce((t, v) => t + nbCom(v), 0);
  const cartes = v => { const m = nbCom(v), N = D.COMMENTAIRES.length; return Array.from({ length: Math.min(m, N) }, (_, j) => { const i = (j + v) % N, c = D.COMMENTAIRES[i]; return `<article class="cp-carte">
      <div class="cp-tete"><img src="${c.image}" alt=""><span><b>${esc(c.auteur)}</b><small>${esc(c.oeuvre)}</small></span></div>
      ${c.texte ? `<p class="cp-tx">${esc(c.texte)}</p>` : `<p class="cp-vide">Le texte de ce commentaire sera bientôt disponible.</p>`}<div class="cp-pied"><button class="cp-lien" data-act="com-plein-${v}-${i}">Commentaire complet ${sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 15)}</button></div>
    </article>`; }).join(''); };
  feuille(`${teteFeuille('La Bible', 'Commentaires patristiques', '')}
    <div class="cp-verset"><small>${refV(l)}</small><p>${l.map(v => (l.length > 1 ? `<sup>${v + 1}</sup>` : '') + esc(D.JEAN1.fr[v])).join(' ')}</p></div>
    <p class="cp-n">${n} commentaire${n > 1 ? 's' : ''}</p>
    ${l.length > 1 ? avec.map(v => `<p class="cp-groupe">Verset ${v + 1}<span>${nbCom(v)}</span></p>${cartes(v)}`).join('') : cartes(l[0])}`,
    f => {
      f.classList.add('feuille-cp');
      $$('.cp-suite', f).forEach(b => b.onclick = () => { const p = b.closest('.cp-carte').querySelector('.cp-tx'), h0 = p.getBoundingClientRect().height, o = p.classList.toggle('ouvert'); deplierDoux(p, h0); b.textContent = o ? 'Réduire' : 'Lire la suite'; });
      /* « Lire la suite » seulement si le texte est coupé */
      requestAnimationFrame(() => $$('.cp-tx', f).forEach(p => { if (p.scrollHeight <= p.clientHeight + 2) { const b = p.parentElement.querySelector('.cp-suite'); if (b) b.style.visibility = 'hidden'; } }));
    });
}
/* Lire un commentaire en entier : texte aéré, taille réglable, retour à la liste.
   Prototype : la suite des textes est une paraphrase de démonstration. */
const COM_SUITE = [
  ['Le Verbe n’a pas commencé d’être : il était, dit l’évangéliste, et ce mot suffit à écarter toute idée d’un temps où il n’aurait pas été. Avant toute création, avant les siècles, le Fils demeure avec le Père, de même nature que lui.',
   'S’il est « auprès de Dieu », c’est qu’il est distinct du Père selon la personne ; s’il « est Dieu », c’est qu’il lui est égal selon la nature. Ainsi Jean garde à la fois l’unité de la divinité et la distinction des personnes.',
   'Celui qui lit ces paroles avec foi apprend donc à adorer le Fils avec le Père, sans les confondre et sans les séparer.'],
  ['Le Verbe dont parle l’évangéliste n’est pas une parole qui passe, prononcée puis évanouie. C’est la Parole par laquelle tout a été fait, qui demeure immuable tandis que toute chose change.',
   'Notre propre parole naît dans le cœur avant d’être dite ; ainsi, d’une manière bien plus haute, le Verbe est éternellement dans le Père. Mais l’image reste faible, car notre pensée commence, tandis que le Verbe n’a pas de commencement.',
   'Que l’esprit s’élève donc au-dessus de tout ce qui est créé, pour contempler celui par qui tout a été créé.'],
  ['Les autres évangélistes commencent par la naissance selon la chair ; Jean, lui, s’élance d’abord vers la génération éternelle, comme l’aigle qui fixe le soleil.',
   'Il ne dit pas « au commencement fut fait », mais « au commencement était » : il montre ainsi que le Fils n’a pas eu de début. Écoutons-le avec crainte et avec amour, car il ne parle pas de lui-même, mais par l’Esprit qui le fait parler.',
   'C’est pourquoi l’Église place ces paroles au cœur de la nuit de Pâques : la lumière du Verbe éternel éclaire la Résurrection.']];
function texteCommentaire(v, i) {
  const c = D.COMMENTAIRES[i] || D.COMMENTAIRES[0], suite = COM_SUITE[i] || [];
  const paras = (c.texte ? [c.texte.replace(/\s*(\.\.\.|…)\s*$/, '…')] : []).concat(suite);
  return `${c.auteur}, ${anglais() ? 'on John 1:' : 'sur Jean 1, '}${v + 1}\n${cite(ecrit(texteChap('jean', 1) || D.JEAN1)[v])}\n\n${paras.map(enLangue).join('\n\n')}\n\n${c.oeuvre} · Doxologie`;
}
function copierTexte(t) {
  if (anglais()) t = EN.references(t).replace(/«\s?/g, '“').replace(/\s?»/g, '”');
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(t).then(() => true, () => copierVieux(t));
  return Promise.resolve(copierVieux(t));
}
function copierVieux(t) { const z = document.createElement('textarea'); z.value = t; z.style.cssText = 'position:fixed;opacity:0'; document.body.append(z); z.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} z.remove(); return ok; }
function feuilleCommentaire(v, i) {
  const c = D.COMMENTAIRES[i] || D.COMMENTAIRES[0], suite = COM_SUITE[i] || [];
  const paras = (c.texte ? [c.texte.replace(/\s*(\.\.\.|…)\s*$/, '…')] : []).concat(suite);
  let taille = lire('tailleCom', 19);
  feuille(`<div class="cc-tete"><button class="cc-retour" data-act="com-retour-${v}" aria-label="Retour aux commentaires">${I.flecheG}</button><span></span><button class="fermer" data-ferme aria-label="Fermer">${I.croix}</button></div>
    <div class="cc-auteur"><img src="${c.image}" alt=""><p class="eb gris">Commentaire patristique</p><h2>${esc(c.auteur)}</h2><p class="cc-oeuvre">${esc(c.oeuvre)}</p></div>
    <div class="cp-verset"><small>Jean 1, ${v + 1}</small><p>${esc(D.JEAN1.fr[v])}</p></div>
    <div class="cc-taille"><span>Taille du texte</span><div><button data-t="-1" aria-label="Plus petit">A</button><button data-t="1" aria-label="Plus grand">A</button></div></div>
    <div class="cc-texte" style="font-size:${taille}px">${paras.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <p class="cc-source">Source : ${esc(c.oeuvre)}. Dans ce prototype, la suite du texte est une paraphrase de démonstration.</p>
    <div class="cc-actions"><button data-act="com-retour-${v}">${sv('<path d="M15 6l-6 6 6 6"/>', 16)}Tous</button><button data-act="com-copier-${v}-${i}">${sv('<rect x="8.5" y="8.5" width="11" height="11" rx="2.2"/><path d="M15.5 8.5V6.2a1.7 1.7 0 00-1.7-1.7H6.2a1.7 1.7 0 00-1.7 1.7v7.6a1.7 1.7 0 001.7 1.7h2.3"/>', 16)}Copier</button><button data-act="com-partager-${v}-${i}">${sv('<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8.5 11H6.5a1.5 1.5 0 00-1.5 1.5v6.5A1.5 1.5 0 006.5 20.5h11a1.5 1.5 0 001.5-1.5v-6.5a1.5 1.5 0 00-1.5-1.5h-2"/>', 16)}Partager</button></div>`,
    f => {
      f.classList.add('feuille-cc');
      const t = $('.cc-texte', f);
      $$('.cc-taille button', f).forEach(b => b.onclick = () => { taille = Math.max(15, Math.min(26, taille + +b.dataset.t)); ecrire('tailleCom', taille); t.style.fontSize = taille + 'px'; });
    });
}

/* Commentaires patristiques : pages complètes (liste, puis lecture d'un commentaire) */
function entreesCom(l) { const N = D.COMMENTAIRES.length; return l.flatMap(v => Array.from({ length: Math.min(nbCom(v), N) }, (_, j) => { const i = (j + v) % N; return { v, i, c: D.COMMENTAIRES[i] }; })); }
const nomCourtPere = a => a.replace(/^(Le Bienheureux|La Bienheureuse|Saint|Sainte)\s+/, '').split(',')[0];
const comSurl = () => etat.comSurl || (etat.comSurl = lire('comSurl', {}));
const comSauv = () => etat.comSauv || (etat.comSauv = lire('comSauv', []));
const COULEURS_COM = { jaune: '#f5d660', vert: '#96d2a0', rose: '#f0aabe', bleu: '#a0c3f0' };
const SVG_SIGNET = '<path d="M7 3.5h10v17l-5-3.6-5 3.6z"/>', SVG_SIGNET_PLEIN = '<path d="M7 3.5h10v17l-5-3.6-5 3.6z" fill="currentColor"/>';
/* le verset commenté : numéro en grand, texte en serif, un toucher pour tout lire */
function blocVerset(l, ouvert, act) {
  const multi = l.length > 1;
  return `<button class="pc-cit${ouvert ? ' ouvert' : ''}"${act ? ` data-act="${act}" aria-expanded="${!!ouvert}"` : ''}><span class="pc-citx">${l.map(v => (multi ? `<sup>${v + 1}</sup> ` : '') + esc(D.JEAN1.fr[v])).join(' ')}</span></button>`;
}
PAGES.commentaires = { onglet: 'bible', haut: 'retour', rendre(p) {
  const l = String(p || '0').split(',').map(Number).filter(n => Number.isFinite(n)), NV = D.JEAN1.fr.length, multi = l.length > 1, k = l[0];
  let E = entreesCom(l);
  const ouv = etat.comOuvert || (etat.comOuvert = new Set()), S = comSauv(), ns = S.length, Etous = E, fil = etat.comFiltre;
  const auteurs = [...new Map(Etous.map(x => [x.i, x.c])).entries()];
  E = fil == null ? Etous : Etous.filter(x => x.i === fil);
  const ico = { copier: sv('<rect x="8.5" y="8.5" width="11" height="11" rx="2.2"/><path d="M15.5 8.5V6.2a1.7 1.7 0 00-1.7-1.7H6.2a1.7 1.7 0 00-1.7 1.7v7.6a1.7 1.7 0 001.7 1.7h2.3"/>', 17), part: sv('<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8.5 11H6.5a1.5 1.5 0 00-1.5 1.5v6.5A1.5 1.5 0 006.5 20.5h11a1.5 1.5 0 001.5-1.5v-6.5a1.5 1.5 0 00-1.5-1.5h-2"/>', 17), plein: sv('<path d="M9 4H5v4M15 4h4v4M9 20H5v-4M15 20h4v-4"/>', 17) };
  const carte = e => { const cle = e.v + '-' + e.i, o = ouv.has(cle), sauve = S.includes(cle), suite = COM_SUITE[e.i] || [], paras = (e.c.texte ? [e.c.texte.replace(/\s*(\.\.\.|…)\s*$/, '…')] : []).concat(o ? suite : []);
    return `<article class="cp-carte pc-carte${o ? ' ouvert' : ''}" data-act="com-deplie-${cle}" role="button" tabindex="0" aria-expanded="${o}">
      <div class="pc-tete-c"><img src="${e.c.image}" alt=""><span><b>${esc(nomCourtPere(e.c.auteur))}</b><small>${esc(e.c.oeuvre)}</small></span>${sauve ? `<i class="pc-marque" aria-label="Enregistré">${sv(SVG_SIGNET_PLEIN, 16)}</i>` : ''}</div>
      ${paras.length ? `<div class="pc-tx">${paras.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : `<p class="cp-vide">Le texte de ce commentaire sera bientôt disponible.</p>`}
      ${o ? `<div class="pc-actions"><button data-act="com-plein-${e.v}-${e.i}">${ico.plein}Plein écran</button><button class="${sauve ? 'on' : ''}" data-act="com-sauve-${e.v}-${e.i}" aria-pressed="${sauve}" aria-label="${sauve ? 'Retirer des enregistrés' : 'Enregistrer'}">${sv(sauve ? SVG_SIGNET_PLEIN : SVG_SIGNET, 17)}</button><button data-act="com-copier-${e.v}-${e.i}" aria-label="Copier">${ico.copier}</button><button data-act="com-partager-${e.v}-${e.i}" aria-label="Partager">${ico.part}</button></div>` : `<span class="pc-suite">Lire la suite</span>`}
    </article>`; };
  const corps = multi ? l.filter(v => E.some(e => e.v === v)).map(v => `<p class="cp-groupe">Verset ${v + 1}<span>${E.filter(e => e.v === v).length}</span></p>${E.filter(e => e.v === v).map(carte).join('')}`).join('') : E.map(carte).join('');
  const nav = multi ? `<p class="pc-ref">${esc(refV(l))}</p>` : `<div class="pc-nav"><button data-act="com-v-${k - 1}" ${k <= 0 ? 'disabled' : ''} aria-label="Verset précédent">${sv('<path d="M15 6l-6 6 6 6"/>', 18)}</button><b>${esc(refV(l))}</b><button data-act="com-v-${k + 1}" ${k >= NV - 1 ? 'disabled' : ''} aria-label="Verset suivant">${sv('<path d="M9 6l6 6-6 6"/>', 18)}</button></div>`;
  return `<div style="height:92px"></div>
  <div class="pad pc-corps">
    <div class="pc-top"><p class="pc-sur">Commentaires des Pères</p>${ns ? `<button class="pc-sauvs" data-go="comsauves">${sv(SVG_SIGNET_PLEIN, 14)}${ns}</button>` : ''}</div>
    ${nav}
    ${blocVerset(l, etat.comVerset, 'com-verset')}
    <div class="pi-bande" role="tablist" aria-label="Choisir un Père"><button class="pi-it${fil == null ? ' on' : ''}" role="tab" aria-selected="${fil == null}" data-act="com-filtre-tous"><span class="pi-tous">${Etous.length}</span><small>Tous</small></button>${auteurs.map(([i, c]) => `<button class="pi-it${fil === i ? ' on' : ''}" role="tab" aria-selected="${fil === i}" data-act="com-filtre-${i}"><img src="${c.image}" alt=""><small>${esc(nomCourtPere(c.auteur))}</small></button>`).join('')}</div>
    <p class="cp-n">${E.length} commentaire${E.length > 1 ? 's' : ''}</p>
    ${corps || '<p class="cp-vide">Aucun commentaire pour ce verset.</p>'}
  </div>`;
} };
/* Commentaire en plein écran : grand en-tête, texte à surligner, enregistrement */
PAGES.commentaire = { onglet: 'bible', haut: 'retour', image: true, rendre(p) {
  const [v, i] = String(p || '0-0').split('-').map(Number), c = D.COMMENTAIRES[i] || D.COMMENTAIRES[0], suite = COM_SUITE[i] || [];
  const paras = (c.texte ? [c.texte.replace(/\s*(\.\.\.|…)\s*$/, '…')] : []).concat(suite), taille = lire('tailleCom', 19);
  const sauve = comSauv().includes(v + '-' + i), surl = comSurl(), cle = `${v}-${i}`, sel = etat.comPar && etat.comPar.startsWith(cle + '-') ? +etat.comPar.split('-')[2] : null;
  const cur = sel != null ? surl[`${cle}-${sel}`] : null;
  const barre = sel != null ? `<div class="cf-barre" role="toolbar" aria-label="Surligner ce passage">${Object.keys(COULEURS_COM).map(co => `<button class="rond-couleur${cur === co ? ' on' : ''}" data-act="com-col-${co}" aria-label="Surligner en ${co}" aria-pressed="${cur === co}" style="background:${COULEURS_COM[co]}"></button>`).join('')}<button class="cf-x" data-act="com-col-aucun" aria-label="Retirer le surlignage">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 16)}</button><button class="cf-ok" data-act="com-par-fin">OK</button></div>` : '';
  return `<section class="cf-hero">
    <img class="cf-fond" src="${c.image}" alt=""><span class="cf-voile" aria-hidden="true"></span>
    <div class="cf-id"><img class="cf-portrait" src="${c.image}" alt=""><p class="eb">Commentaire patristique</p><h1>${esc(c.auteur)}</h1><p class="cf-oeuvre">${esc(c.oeuvre)}</p>
      <button class="cf-sauve${sauve ? ' on' : ''}" data-act="com-sauve-${v}-${i}" aria-pressed="${sauve}">${sv(sauve ? SVG_SIGNET_PLEIN : SVG_SIGNET, 17)}${sauve ? 'Enregistré' : 'Enregistrer'}</button></div>
  </section>
  <div class="pad cf-corps">
    ${blocVerset([v], etat.comVerset, 'com-verset')}
    <div class="cc-taille"><span>${sel != null ? 'Choisissez une couleur' : 'Touchez un passage pour le surligner'}</span><div><button data-act="com-taille--1" aria-label="Plus petit">A</button><button data-act="com-taille-1" aria-label="Plus grand">A</button></div></div>
    <div class="cf-texte" style="font-size:${taille}px">${paras.map((t, n) => `<p class="${surl[`${cle}-${n}`] ? 'surl-' + surl[`${cle}-${n}`] : ''}${sel === n ? ' choisi' : ''}" data-act="com-par-${cle}-${n}">${esc(t)}</p>`).join('')}</div>
    <p class="cc-source">Source : ${esc(c.oeuvre)}. Dans ce prototype, la suite du texte est une paraphrase de démonstration.</p>
    <div class="cc-actions"><button data-act="com-retour-${v}">${sv('<path d="M15 6l-6 6 6 6"/>', 16)}Tous</button><button data-act="com-copier-${v}-${i}">${sv('<rect x="8.5" y="8.5" width="11" height="11" rx="2.2"/><path d="M15.5 8.5V6.2a1.7 1.7 0 00-1.7-1.7H6.2a1.7 1.7 0 00-1.7 1.7v7.6a1.7 1.7 0 001.7 1.7h2.3"/>', 16)}Copier</button><button data-act="com-partager-${v}-${i}">${sv('<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8.5 11H6.5a1.5 1.5 0 00-1.5 1.5v6.5A1.5 1.5 0 006.5 20.5h11a1.5 1.5 0 001.5-1.5v-6.5a1.5 1.5 0 00-1.5-1.5h-2"/>', 16)}Partager</button></div>
  </div>${barre}`;
} };
/* Commentaires enregistrés */
PAGES.comsauves = { onglet: 'bible', haut: 'retour', rendre() {
  const L = comSauv().map(c => c.split('-').map(Number)).filter(([v, i]) => D.COMMENTAIRES[i]);
  return `<div style="height:92px"></div><div class="pad pc-corps"><p class="pc-sur" style="text-align:left">Mes commentaires</p><h1 class="pc-t">Enregistrés</h1>
    ${L.length ? `<div class="cs-liste">${L.map(([v, i]) => { const c = D.COMMENTAIRES[i]; return `<button class="cs-ligne" data-go="commentaire-${v}-${i}"><img src="${c.image}" alt=""><span><b>${esc(nomCourtPere(c.auteur))}</b><small>Jean 1, ${v + 1} · ${esc(c.oeuvre)}</small><em>${esc(D.JEAN1.fr[v])}</em></span>${sv('<path d="M9 6l6 6-6 6"/>', 16)}</button>`; }).join('')}</div>` : `<p class="cp-vide">Aucun commentaire enregistré. Dans un commentaire, touchez « Enregistrer » pour le retrouver ici.</p>`}</div>`;
} };
/* Signaler un bug ou une erreur (prototype : rien n'est réellement envoyé) */
function feuilleSignaler() {
  const types = [['bug', 'Un bug'], ['texte', 'Une erreur dans un texte'], ['idee', 'Une suggestion']];
  const ecrans = ['Accueil', 'Vie d’un saint', 'Lectures du jour', 'Hymnographie', 'Bible', 'Calendrier', 'Prières', 'Vidéos', 'Explorer', 'Paramètres', 'Autre'];
  const ici = { aujourdhui: 'Accueil', saint: 'Vie d’un saint', lecture: 'Lectures du jour', hymnographie: 'Hymnographie', bible: 'Bible', calendrier: 'Calendrier', prieres: 'Prières', priere: 'Prières', videos: 'Vidéos', carte: 'Explorer', liste: 'Explorer', parametres: 'Paramètres' }[route.nom] || 'Accueil';
  feuille(teteFeuille('Aidez-nous à améliorer l’app', 'Signaler', 'un problème') + `
    <p class="sig-lib">De quoi s’agit-il ?</p>
    <div class="sig-choix" role="radiogroup">${types.map(([id, l], i) => `<button role="radio" aria-checked="${!i}" class="${i ? '' : 'on'}" data-type="${id}">${l}</button>`).join('')}</div>
    <p class="sig-lib">Où ?</p>
    <label class="sig-champ"><select id="sig-ecran" aria-label="Écran concerné">${ecrans.map(e => `<option${e === ici ? ' selected' : ''}>${e}</option>`).join('')}</select>${sv('<path d="M6 9l6 6 6-6"/>', 18)}</label>
    <p class="sig-lib" id="sig-desc-lib">Décrivez le problème</p>
    <textarea id="sig-txt" rows="5" class="sig-texte" placeholder="Ce qui s’est passé, ce que vous attendiez…" aria-label="Description du problème"></textarea>
    <p class="sig-lib">Captures d’écran <span>(facultatif, 3 au maximum)</span></p>
    <div class="sig-photos" id="sig-photos"><label class="sig-ajout" aria-label="Ajouter une capture d’écran"><input type="file" id="sig-fichier" accept="image/*" multiple hidden>${sv('<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 16l-5-5-8 8"/>', 22)}<span>Ajouter</span></label></div>
    <p class="sig-lib" id="sig-mail-lib">Votre e-mail <span>(facultatif, pour vous répondre)</span></p>
    <label class="sig-champ"><input id="sig-mail" type="email" inputmode="email" autocomplete="email" placeholder="nom@exemple.fr" aria-label="Votre e-mail"></label>
    <label class="sig-case"><input type="checkbox" id="sig-infos" checked><span>Joindre les infos de l’appareil <em>(modèle, version de l’app)</em></span></label>
    <button class="sig-envoyer" id="sig-ok" disabled>Envoyer</button>`, f => {
    const choix = $$('.sig-choix button', f);
    choix.forEach(b => b.onclick = () => { choix.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); majType(); });
    const photos = [], zone = $('#sig-photos', f), ajout = $('.sig-ajout', f);
    const dessiner = () => {
      $$('.sig-vignette', zone).forEach(x => x.remove());
      photos.forEach((p, i) => { const d = document.createElement('div'); d.className = 'sig-vignette'; d.innerHTML = `<img src="${p}" alt="Capture ${i + 1}"><button aria-label="Retirer la capture ${i + 1}">${I.croix}</button>`; d.querySelector('button').onclick = () => { URL.revokeObjectURL(p); photos.splice(i, 1); dessiner(); }; zone.insertBefore(d, ajout); });
      ajout.hidden = photos.length >= 3;
    };
    $('#sig-fichier', f).onchange = e => { [...e.target.files].filter(x => x.type.startsWith('image/')).slice(0, 3 - photos.length).forEach(x => photos.push(URL.createObjectURL(x))); e.target.value = ''; dessiner(); };
    const t = $('#sig-txt', f), ok = $('#sig-ok', f), mail = $('#sig-mail', f);
    /* pour une idée, l'e-mail est obligatoire (pour pouvoir en reparler) */
    const idee = () => $('.sig-choix .on', f)?.dataset.type === 'idee';
    const requis = () => ['idee', 'texte'].includes($('.sig-choix .on', f)?.dataset.type);
    const verif = () => { const mOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.value.trim()); ok.disabled = t.value.trim().length < 3 || (requis() && !mOk); mail.closest('.sig-champ').classList.toggle('sig-requis', requis() && !mOk && mail.value.trim().length > 0); };
    const majType = () => {
      $('#sig-mail-lib', f).innerHTML = requis() ? `Votre e-mail <b class="sig-etoile">*</b> <span>${idee() ? '(obligatoire, pour échanger sur votre idée)' : '(obligatoire, pour vous répondre)'}</span>` : 'Votre e-mail <span>(facultatif, pour vous répondre)</span>';
      $('#sig-desc-lib', f).textContent = idee() ? 'Décrivez votre idée' : 'Décrivez le problème';
      t.placeholder = idee() ? 'Ce que vous aimeriez voir dans l’app…' : 'Ce qui s’est passé, ce que vous attendiez…';
      mail.required = requis(); verif();
    };
    t.oninput = verif; mail.oninput = verif;
    ok.onclick = () => {
      f.innerHTML = `<div class="poignee"></div><div class="sig-merci"><span class="rond">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 30)}</span><h2>Merci !</h2><p>Votre signalement a bien été transmis à l’équipe Doxologie. Nous le regardons au plus vite.</p><button class="sig-envoyer" data-ferme>Fermer</button></div>`;
    };
  });
}
function feuilleNote() {
  const cle = prefIci() + (etat.verset + 1);
  pageBible(teteFeuille(cle, 'Ma', 'note') + `<textarea id="txt-note" rows="5" style="width:100%;border:0;border-radius:18px;background:var(--gris);padding:14px;font:inherit;font-size:17px;color:var(--titre)" aria-label="Note" placeholder="Écrire une note sur ce verset…">${esc(etat.notes[cle] || '')}</textarea><div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn-or" id="ok-note">Enregistrer</button></div>`, f => {
    $('#ok-note', f).onclick = () => { const t = $('#txt-note', f).value.trim(); if (t) etat.notes[cle] = t; else delete etat.notes[cle]; ecrire('notes', etat.notes); fermerFeuille(); dire(t ? 'Note enregistrée' : 'Note supprimée'); rendre(); };
    setTimeout(() => $('#txt-note', f).focus(), 300);
  });
}
/* Recherche générale : même présentation que celle de la Bible (champ en capsule, titres, puces, cartes à grandes images).
   Vide : récents, raccourcis, quatre découvertes. Avec un mot : une référence biblique d'abord, puis les résultats par rubrique ;
   les pastilles du haut ne montrent que les rubriques qui répondent. Une ligne : { t titre, s sous-titre, c rubrique, go ou act, im image, ico icône, m mots en plus } */
function feuilleRecherche() {
  const j = jourDonnees(), gaulois = nom => POS_SAINTS.findIndex(p => INFO_SAINTS[p[2]] && INFO_SAINTS[p[2]].g === nom || p[2] === nom);
  const L = [
    ...Object.entries(D.SAINTS).map(([k, x]) => ({ t: x.nom, s: x.type ? `${x.type} · ${x.fete}` : x.fete, c: 'saints', go: 'saint-' + k, im: x.medaillon, ico: SILHOUETTE })),
    ...D.SAINTS_GAULOIS.map(x => { const i = gaulois(x.nom); return { t: x.nom, s: `Saint des Gaules · ${x.lieu}`, c: 'saints', ...(i < 0 ? { go: 'liste-saints' } : { act: 'saint-vie-' + i }), im: x.image, ico: SILHOUETTE }; }),
    ...Object.entries(D.PRIERES).map(([k, x]) => ({ t: x.titre, s: x.sous || 'Prière', c: 'prieres', go: 'priere-' + k, im: x.image, ico: I.coeur, m: 'priere' })),
    { t: 'Priez les uns pour les autres', s: 'Intentions de prière', c: 'prieres', go: 'priez', im: 'v/priez-cierges.webp', m: 'demande' },
    ...D.PAROISSES.map((x, i) => ({ t: x.nom, s: x.adresse, c: 'eglises', go: 'eglise-' + i, im: x.image, ico: ICO_PG.lieu, m: `eglise paroisse ${x.juridiction}` })),
    ...D.RELIQUES.map((x, i) => ({ t: x.objet, s: `${x.nom} · ${x.lieu}`, c: 'reliques', go: 'relique-' + i, im: x.image, ico: '✣', m: `relique ${x.region}` })),
    { t: 'Calendrier', s: 'Jeûnes et fêtes', c: 'pages', go: 'calendrier', ico: I.cal, m: 'careme' },
    { t: 'Nos vidéos', s: 'Conférences, entrevues, catéchèses', c: 'pages', go: 'videos', ico: I.yt },
    { t: 'Hymnographie du jour', s: 'Tropaires et kondakia', c: 'pages', go: 'hymnographie', ico: I.coeur },
    { t: 'Mon profil', s: 'Saint patron, église, compte', c: 'pages', go: 'profil', ico: I.globe, m: 'profil compte photo connexion deconnexion patron' },
    { t: 'Réglages', s: 'Calendrier, usage, apparence', c: 'pages', go: 'parametres', ico: I.globe, m: 'parametres theme notifications langue' }
  ].map(x => { const t = enLangue(x.t), u = enLangue(x.s); return { ...x, t, s: u, kt: ` ${pliBible(t)}`, k: ` ${pliBible(`${t} ${u} ${x.t} ${x.m || ''}`)}` }; });
  const CATS = [['saints', 'Saints'], ['prieres', 'Prières'], ['bible', 'Bible'], ['eglises', 'Églises'], ['reliques', 'Reliques'], ['pages', 'Pages']];
  const image = x => `<span class="bc-im rch-im">${x.ico || ''}${x.im ? `<img src="${x.im}" alt="" decoding="async" onerror="this.remove()">` : ''}</span>`;
  const colle = t => t.replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»'); /* un guillemet ne reste jamais seul à la ligne */
  const fleche = sv('<path d="M9 6l6 6-6 6"/>', 16);
  const ligne = (x, mots = []) => `<button class="bc-ligne" ${x.go ? `data-go="${x.go}"` : `data-act="${x.act}"`} data-ferme data-garde>${image(x)}<span><b>${mots.length ? marquerMots(colle(x.t), mots) : esc(colle(x.t))}</b><small>${esc(x.s)}</small></span>${fleche}</button>`;
  const passage = (l, c, k, t) => ({ t, s: enLangue(`${nomLivre(l)} ${c}${k > 1 ? ', ' + k : ''}`), c: 'bible', act: k > 1 ? `bible-cherche-aller-${l}-${c}-${k - 1}` : `bible-cherche-chap-${l}-${c}`, im: (sceneDe(l, c) || {}).src || (ICONE_LIVRE[l] ? `v/livres/${ICONE_LIVRE[l]}.webp` : ''), ico: esc(nomLu(l).slice(0, 2)) });
  const raccourcis = [['Lectures du jour', 'lecture-apotre'], soir() ? ['Prières du soir', 'priere-soir'] : ['Prières du matin', 'priere-matin'], ['Calendrier', 'calendrier'], ['Vies des saints', 'saints'], ['Églises', 'liste-paroisses']];
  const decouvrir = [L.find(x => x.go === 'saint-' + j.une), passage('luc', 15, 0, 'Le fils prodigue'), L.find(x => x.c === 'reliques' && x.im), L.find(x => x.go === 'priez')].filter(Boolean);
  let cat = 'tout';
  feuille(`<div class="rch-haut"><label class="bc-champ">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 19)}<input id="q-tout" type="search" placeholder="Saints, prières, églises" aria-label="Rechercher dans Doxologie" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search"><button class="bc-vider" type="button" aria-label="Effacer" hidden>${sv('<path d="M6 6l12 12M18 6L6 18"/>', 13)}</button></label><button class="bc-fin" data-ferme>Annuler</button></div>
    <div id="res-tout"></div>`, f => {
    f.classList.add('feuille-rch');
    const q = $('#q-tout', f), res = $('#res-tout', f), eff = $('.bc-vider', f);
    const vide = () => { const rec = lire('recherches', []);
      return `${rec.length ? `<p class="bc-h">Récemment<button type="button" class="bc-oublier">Effacer</button></p><div class="bc-puces">${rec.map(t => `<button type="button" data-rq="${esc(t)}">${sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.500V12l3 2"/>', 15)}<span>${esc(t)}</span></button>`).join('')}</div>` : ''}
        <p class="bc-h">Raccourcis</p><div class="bc-puces">${raccourcis.map(([t, g]) => `<button data-go="${g}" data-ferme><span>${t}</span></button>`).join('')}</div>
        <p class="bc-h">À découvrir</p><div class="bc-carte">${decouvrir.map(x => ligne(x)).join('')}</div>`; };
    const maj = () => {
      const v = pliBible(q.value).replace(/\bst\b/g, 'saint').replace(/\bste\b/g, 'sainte'), mots = [...new Set(v.split(' '))].filter(Boolean); eff.hidden = !q.value;
      if (v.length < 2) { res.innerHTML = vide(); return; }
      const trouve = (k, m) => k.includes(' ' + m) || (m.length > 3 && k.includes(m));
      const note = x => !mots.every(m => trouve(x.k, m)) ? 0 : x.kt.startsWith(' ' + v) ? 4 : x.kt.includes(' ' + v) ? 3 : mots.every(m => trouve(x.kt, m)) ? 2 : 1;
      const R = lireReference(v), refs = R ? R.livres.map(l => ({ ...passage(l, R.c || 1, R.v, enLangue(`${nomLivre(l)}${R.c ? ' ' + R.c : ''}${R.c && R.v ? ', ' + R.v : ''}`)), s: R.c ? (editionDe(l, R.c) || {}).t || 'Lire le chapitre' : `${livreDe(l).n} chapitre${livreDe(l).n > 1 ? 's' : ''}`, ...(R.c ? {} : { act: 'bible-cherche-livre-' + l }) })) : [];
      const passages = R && R.c ? [] : lesPassages().map(x => [noteTexte(x[4], v, mots), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 30).map(([, [l, c, k, t]]) => passage(l, c, k, t));
      const par = { bible: [...refs, ...passages] };
      L.map(x => [note(x), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).forEach(([, x]) => (par[x.c] = par[x.c] || []).push(x));
      const la = CATS.filter(([c]) => par[c] && par[c].length); if (refs.length) la.sort((a, b) => (b[0] === 'bible') - (a[0] === 'bible')); /* une référence (« Jean 3 ») passe devant */
      if (!la.some(([c]) => c === cat)) cat = 'tout';
      const bible = `<div class="bc-carte rch-vers"><button class="bc-ligne" type="button" data-rbible data-garde>${image({ ico: `<span class="lc-ico" style="--ico:url(${icoMenu('bible', false)})"></span>` })}<span><b>Chercher dans la Bible</b><small>${esc(`Les versets avec « ${q.value.trim()} »`).replace(/« /, '«\u00a0').replace(/ »/, '\u00a0»')}</small></span>${fleche}</button></div>`;
      res.innerHTML = la.length
        ? `${la.length > 1 ? `<div class="rch-cats">${[['tout', 'Tout'], ...la].map(([c, t]) => `<button type="button" data-cat="${c}" aria-pressed="${c === cat}">${t}</button>`).join('')}</div>` : ''}
          ${la.filter(([c]) => cat === 'tout' || c === cat).map(([c, t]) => { const n = par[c].length, max = cat === 'tout' && la.length > 1 ? 3 : 60;
            return `<p class="bc-h">${t}${n > max ? `<button type="button" data-cat="${c}">Tout voir</button>` : ''}</p><div class="bc-carte">${par[c].slice(0, max).map(x => ligne(x, mots)).join('')}</div>`; }).join('')}${(cat === 'tout' || cat === 'bible') && !(R && R.c) ? bible : ''}`
        : `<div class="bc-zero">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 30)}<b>Aucun résultat</b><span>Essayez un autre mot, ou vérifiez l’orthographe.</span></div>${bible}`;
    };
    q.addEventListener('input', () => { cat = 'tout'; f.scrollTop = 0; maj(); });
    q.addEventListener('keydown', e => { if (e.key === 'Enter') q.blur(); if (e.key === 'Escape') fermerFeuille(true); });
    f.addEventListener('touchmove', e => { if (!e.target.closest('.rch-cats')) q.blur(); }, { passive: true }); /* le clavier s'efface quand on fait défiler */
    eff.onclick = e => { e.preventDefault(); q.value = ''; cat = 'tout'; maj(); q.focus(); };
    res.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      const t = q.value.trim();
      if (b.dataset.garde != null && t) ecrire('recherches', [t, ...lire('recherches', []).filter(x => pliBible(x) !== pliBible(t))].slice(0, 5));
      if (b.dataset.rq) { q.value = b.dataset.rq; maj(); }
      else if (b.dataset.cat) { cat = b.dataset.cat; f.scrollTop = 0; maj(); }
      else if (b.classList.contains('bc-oublier')) { ecrire('recherches', []); maj(); }
      else if (b.dataset.rbible != null) { /* même mot, dans la recherche de la Bible */
        fermerFeuille(true); aller('bible'); setTimeout(() => { bibleChercheOuvrir(); const c = $('#bc-q'); if (c) { c.value = t; c.dispatchEvent(new Event('input')); c.blur(); } }, 500); } });
    maj(); setTimeout(() => q.focus(), 300);
  });
}

/* ---------- actions ---------- */
function action(a, el) {
  const j = jourDonnees();
  if (a === 'retour') return retour();
  if (a === 'recherche') { return feuilleRecherche(); }
  if (a === 'notifs') return aller('notifications');
  /* page Notifications : préférences (réglages, à la rubrique Notifications), tout effacer, marquer comme lue */
  if (a === 'nf-prefs') { aller('parametres'); setTimeout(() => { const h = [...document.querySelectorAll('#defile .rg-h')].find(x => x.textContent === 'Notifications'); if (h) defile.scrollTo({ top: defile.scrollTop + h.getBoundingClientRect().top - 130, behavior: 'smooth' }); }, 750); return; }
  if (a === 'nf-effacer') { const l = $('#defile .nf-liste'); etat.nfVidees = true; ecrire('nfVidees', true);
    if (!l || matchMedia('(prefers-reduced-motion: reduce)').matches) return rendre();
    l.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(6px)' }], { duration: 260, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).onfinish = () => rendre(); return; }
  if (a === 'haut') return defile.scrollTo({ top: 0, behavior: 'smooth' });
  if (a === 'ton') return bulleTon(j, el);
  if (a === 'puces') { const z = $('#jour-plus'), o = !z.classList.contains('ouvert'); z.classList.toggle('ouvert', o); z.inert = !o; el.setAttribute('aria-expanded', o); ecrire('pucesOuvertes', o); return; }
  if (a === 'jeune') return bulleJeune(j, el);
  if (a === 'fete') return bulleFete(el);
  if (a === 'jour-auj' || a === 'jour+1' || a === 'jour-1') {
    if (a === 'jour-auj') etat.jour = AUJ;
    else { const d = dateDe(etat.jour); d.setDate(d.getDate() + (a === 'jour+1' ? 1 : -1)); const iso = isoDe(d); if (!D.JOURS[iso]) return dire('Démo : seuls le 26 et le 27 novembre sont remplis'); etat.jour = iso; }
    return changerJourHeros(a === 'jour-1' ? -1 : 1);
  }
  if (a === 'perso-accueil') return feuillePerso();
  if (a === 'acc-raz') return majPerso(null);
  if (a.startsWith('acc-')) {
    const [, op, k] = a.match(/^acc-(haut|bas|retirer|ajout)-(\w+)$/) || []; if (!op) return;
    const o = ordreAcc(), i = o.indexOf(k);
    if (op === 'haut' && i > 0) [o[i - 1], o[i]] = [o[i], o[i - 1]];
    if (op === 'bas' && i >= 0 && i < o.length - 1) [o[i + 1], o[i]] = [o[i], o[i + 1]];
    if (op === 'retirer' && i >= 0 && !ACC_FIXES.includes(k)) o.splice(i, 1);
    if (op === 'ajout' && i < 0) o.push(k);
    return majPerso(o);
  }
  if (a.startsWith('cal-fete-')) { /* accueil : ouvrir le calendrier sur le jour de la fête, fiche du jour en vue */
    const iso = a.slice(9), [y, mo] = iso.split('-').map(Number); etat.jourChoisi = iso; etat.mois = [y, mo - 1];
    aller('calendrier');
    const voir = (n = 0) => { const fi = $('#defile .cal-fiche'); if (!fi) return n < 20 && setTimeout(() => voir(n + 1), 50);
      defile.scrollTo({ top: Math.max(0, fi.getBoundingClientRect().top - defile.getBoundingClientRect().top + defile.scrollTop - 110), behavior: 'smooth' }); };
    return setTimeout(voir, 120);
  }
  if (a.startsWith('jourcal-')) { const iso = a.slice(8), [y, mo] = iso.split('-').map(Number), memeMois = etat.mois[0] === y && etat.mois[1] === mo - 1; etat.jourChoisi = iso; etat.mois = [y, mo - 1]; rendre(); return fonduCal(memeMois ? '#defile .cal-fiche' : null); }
  if (a.startsWith('ouvrir-jour-')) { etat.jour = a.slice(12); return aller('aujourdhui'); }
  if (a === 'cal-auj') { etat.jourChoisi = AUJ; etat.mois = [+AUJ.slice(0, 4), +AUJ.slice(5, 7) - 1]; rendre(); return fonduCal(); }
  if (a.startsWith('mois')) { let [y, m] = etat.mois; m += a === 'mois+1' ? 1 : -1; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } etat.mois = [y, m]; rendre(); return fonduCal(); }
  if (a.startsWith('gmois-')) { etat.moisGaules = +a.slice(6); return rendre(); }
  if (a.startsWith('ong-')) { etat.ongletSaints = a.slice(4); return rendre(); }
  if (a.startsWith('fav-')) { const id = a.slice(4), i = etat.favoris.indexOf(id); if (i < 0) etat.favoris.push(id); else etat.favoris.splice(i, 1); ecrire('favoris', etat.favoris); dire(i < 0 ? 'Ajouté à vos favoris' : 'Retiré de vos favoris'); return rendre(); }
  if (a === 'partager') { if (navigator.share) navigator.share({ title: 'Doxologie', url: 'https://doxologie.fr' }).catch(() => {}); else dire('Lien copié'); return; }
  if (a === 'signaler') return el && el.closest('.signaler') ? bulleSignaler(el) : feuilleSignaler();
  if (a === 'bientot' || a === 'filtre-liste' || a === 'livres') return dire('Bientôt dans l’app');
  if (a === 'radio') return radioBasculer();
  if (a === 'radio-pop') return radioPop();
  if (a === 'radio-pop-fermer') return fermerRadioPop();
  if (a === 'radio-demande') { fermerRadioPop(); return feuilleRadio(); }
  if (a === 'paroles') { fermerRadioPop(); return feuilleParoles(); }
  if (a === 'chapitres') return feuilleChapitres();
  if (a === 'filtre-livres') { filtreLivres = el.dataset.f; return rendre(); }
  if (a === 'lire-continu') { etat.continue = true; ecrire('continue', true); return ouvrirChap(el.dataset.livre, 1); }
  if (a === 'continu-off') { etat.continue = false; ecrire('continue', false); rendre(); return; }
  if (a === 'voir-chapitres') { const t = $('#defile .chap-liste'); if (t) defile.scrollTo({ top: defile.scrollTop + t.getBoundingClientRect().top - defile.getBoundingClientRect().top - 90, behavior: 'smooth' }); return; }
  if (a.startsWith('bibcont-')) { etat.continue = a.endsWith('oui'); ecrire('continue', etat.continue); return; }
  if (a === 'choisir-livre') { const b = el && el.closest && (el.closest('.bib-ref-btn') || el), z = b && b.getBoundingClientRect();
    if ($('#fe')) fermerFeuille(false);
    if (z && z.width) etat.zoom = { r: z, t: Date.now(), rayon: z.height / 2, bouton: true }; /* la page des livres sort du bouton touché (voir rendre) */
    return aller('livres'); }
  if (a === 'choisir-chap') return feuilleChapitres(lieuBible()[0]);
  if (a === 'be-deplier') { el.previousElementSibling.classList.add('ouvert'); el.remove(); return; }
  if (a === 'sources-bible') return feuilleSources(el.dataset.livre);
  if (a === 'choisir-chapitre') return feuilleLivres(lieuBible()[0]);
  if (a === 'livre-chap' || a === 'ouvrir-chap') return ouvrirChap(el.dataset.livre, +el.dataset.chap);
  if (a === 'appeler') return dire('Appel : disponible dans l’app iPhone');
  if (a === 'ecrire') return dire('E-mail : disponible dans l’app iPhone');
  if (a.startsWith('eglise-clerge-')) return feuilleClerge(D.PAROISSES[+a.slice(14)]);
  if (a === 'choisir-paroisse') { const n = el.dataset.nom; etat.paroisse = etat.paroisse === n ? null : n; ecrire('paroisse', etat.paroisse); dire(etat.paroisse ? 'Église choisie' : 'Église retirée'); return rendre(); }
  if (a === 'comprendre') return bulle(el, `<p class="b-titre">Les lectures du jour</p>
    <p class="b-ligne">${sv('<path d="M4 5.5c2.7-1.2 5.3-1.2 8 .6v12.5c-2.7-1.8-5.3-1.8-8-.6zM20 5.5c-2.7-1.2-5.3-1.2-8 .6v12.5c2.7-1.8 5.3-1.8 8-.6z"/>', 14)}<b>L’Apôtre :</b> un passage des Épîtres ou des Actes</p>
    <p class="b-ligne">${sv('<path d="M12 4v16M6 9h12"/>', 14)}<b>L’Évangile :</b> un passage des quatre Évangiles</p>
    <p class="b-note">Ils suivent le cycle de l’année liturgique, qui commence à Pâques.</p>`);
  if (a === 'usage') return bulle(el, `<p class="b-titre">Usage des lectures <span>· ${etat.usage === 'slave' ? 'slave' : 'grec'}</span></p>
    <div class="b-choix">${[['grec', 'Grec'], ['slave', 'Slave']].map(([v, l]) => `<button data-act="usage-${v}" aria-pressed="${etat.usage === v}">${l}</button>`).join('')}</div>
    <p class="b-note">De septembre à la mi-janvier, l’usage grec passe à saint Luc après l’Exaltation de la Croix ; l’usage slave poursuit la lecture.</p>`);
  if (a === 'copier-hymne') { const t = $$('.lecture').map(x => x.textContent).join('\n\n'); navigator.clipboard?.writeText(t).then(() => dire('Texte copié'), () => dire('Copie impossible ici')); return; }
  if (a.startsWith('hero-')) { etat.videoHero = +a.slice(5); return rendre(); }
  if (a.startsWith('filtre-')) { etat.filtreVideos = a.slice(7); const z = $('#vid-rangees'); if (!z) return rendre();
    /* seules les rangées changent : le héros garde sa diapo et son minuteur */
    $$('.puce-v').forEach(b => b.setAttribute('aria-pressed', b.dataset.act === a)); z.style.opacity = 0;
    /* animation douce : les anciennes rangées s'effacent, puis les playlists arrivent une à une, en fondu et en glissant à peine */
    setTimeout(() => { z.style.minHeight = z.offsetHeight + 'px'; z.innerHTML = vidRangees(); [...z.children].forEach((r, i) => r.style.setProperty('--i', i));
      z.classList.remove('vr-entre'); void z.offsetWidth; z.classList.add('vr-entre'); z.style.opacity = 1;
      setTimeout(() => { z.style.minHeight = ''; }, 900); }, 280); return; }
  /* Bible */
  if (a.startsWith('verset-')) { const k = +a.slice(7); ecrire('lecture', k);
    if (etat.verset == null && ecouterVerset(k)) return;
    /* menu ouvert : toucher un autre verset l'ajoute à la sélection, toucher un verset choisi le retire */
    if (etat.verset != null) { const l = selV();
      if (l.includes(k)) { if (l.length === 1) return fermerVerset(); const r = l.filter(x => x !== k); etat.verset = r[0]; etat.plus = r.slice(1); }
      else etat.plus = [...(etat.plus || []).filter(x => x !== etat.verset), k];
      return rendre(); }
    etat.selAnim = true; etat.plus = []; etat.verset = k; rendre(); requestAnimationFrame(() => { versetY = defile.scrollTop; }); return; }
  if (a === 'deselect') return fermerVerset();
  if (a.startsWith('aller-ref-')) { const x = a.slice(10).split('-'); return allerVerset(x[0], +x[1], +x[2]); }
  if (a === 'sauvegardes') return feuilleSauvegardes();
  if (a.startsWith('sauv-onglet-')) { etat.ongletSauv = a.slice(12); return majSauv(); }
  if (a.startsWith('sauv-')) { const f = a.slice(5); if (f === 'favoris') return dire('Favoris : bientôt'); etat.filtreSauv = f; return $('#fe .sv-liste') ? majSauv() : feuilleSauvegardes(); }
  if (a === 'bible-cherche-fermer') return bibleChercheFermer();
  if (a.startsWith('bible-cherche-chap-')) { const x = a.slice(19).split('-'); bibleChercheFermer(true); const p = prefTrad(x[0]), c = p !== x[0] && versSegond(x[0], +x[1]); return c ? ouvrirChap(p, c) : ouvrirChap(x[0], +x[1]); }
  if (a.startsWith('bible-cherche-livre-')) { const l = a.slice(20); bibleChercheFermer(true); return aller(pageLivre(l)); }
  if (a.startsWith('bible-cherche-aller-')) { const x = a.slice(20); bibleChercheFermer(true); return action('aller-ref-' + x); }
  if (a === 'cherche-bible') return bibleChercheOuvrir();
  if (a === 'affichage') return feuilleAffichage();
  if (a === 'reglages-bible') return feuilleReglagesBible();
  if (a === 'traductions') return feuilleTraductions();
  if (a.startsWith('tradat-')) { const [, l, c] = a.match(/^tradat-(.+)-(\d+)$/); fermerFeuille(true); return choisirTradAT(l, +c); }
  if (a.startsWith('traduction-')) { fermerFeuille(true); return choisirTraduction(a.slice(11)); }
  if (a.startsWith('langue1-')) { choisirTraduction(a.slice(8)); const ap = $('#fe #apercu'); if (ap) ap.textContent = APERCU[etat.langue1]; const n = $('#fe #rb-trad'); if (n) n.textContent = nomTrad(); return; }
  if (a.startsWith('liturg-')) { const l = a.slice(7); etat.bilingue = !!LANGUES2[l]; if (LANGUES2[l]) { etat.langue2 = l; ecrire('langue2', l); } else { etat.latinSeul = false; ecrire('latinSeul', false); } ecrire('bilingue', etat.bilingue); rendre(); majReglagesBible(); return; }
  if (a.startsWith('liturgaff-')) { etat.latinSeul = a.endsWith('seule'); ecrire('latinSeul', etat.latinSeul); rendre(); majReglagesBible(); return; }
  if (a === 'commentaires') { const l = selV().length ? selV() : [0]; etat.comSel = 0; etat.comFiltre = null; return aller('commentaires-' + l.join(',')); }
  if (a.startsWith('com-retour-')) return retour();
  if (a.startsWith('com-sauve-')) { const c = a.slice(10), S = comSauv(), j = S.indexOf(c); j < 0 ? S.push(c) : S.splice(j, 1); ecrire('comSauv', S); dire(j < 0 ? 'Commentaire enregistré' : 'Commentaire retiré'); return rendre(); }
  if (a === 'com-par-fin') { etat.comPar = null; return rendre(); }
  if (a.startsWith('com-par-')) { const c = a.slice(8); etat.comPar = etat.comPar === c ? null : c; return rendre(); }
  if (a.startsWith('com-col-')) { if (!etat.comPar) return; const co = a.slice(8), S = comSurl(); if (co === 'aucun' || S[etat.comPar] === co) delete S[etat.comPar]; else S[etat.comPar] = co; ecrire('comSurl', S); return rendre(); }
  if (/^com-a-\d+$/.test(a)) { etat.comSel = +a.slice(6); return rendre(); }
  if (a.startsWith('com-deplie-')) { const c = a.slice(11), o = etat.comOuvert || (etat.comOuvert = new Set()); o.has(c) ? o.delete(c) : o.add(c); return rendre(); }
  if (a === 'com-verset') { etat.comVerset = !etat.comVerset; return rendre(); }
  if (/^com-v-\d+$/.test(a)) { const k = +a.slice(6); if (k < 0 || k >= D.JEAN1.fr.length) return; etat.comSel = 0; etat.comFiltre = null; history.replaceState(history.state, '', '#commentaires-' + k); route = lireHash(); defile.scrollTo({ top: 0 }); return rendre(); }
  if (a.startsWith('com-filtre-')) { etat.comFiltre = a.slice(11) === 'tous' ? null : +a.slice(11); return rendre(); }
  if (a.startsWith('com-taille-')) { ecrire('tailleCom', Math.max(15, Math.min(26, lire('tailleCom', 19) + +a.slice(11)))); return rendre(); }
  if (a.startsWith('com-copier-')) { const [v, i] = a.slice(11).split('-').map(Number); copierTexte(texteCommentaire(v, i)).then(ok => dire(ok ? 'Commentaire copié' : 'Copie impossible sur cet appareil')); return; }
  if (a.startsWith('com-partager-')) { const [v, i] = a.slice(13).split('-').map(Number), t = texteCommentaire(v, i);
    if (navigator.share) { navigator.share({ title: 'Commentaire patristique', text: t }).catch(() => {}); return; }
    copierTexte(t).then(ok => dire(ok ? 'Partage indisponible ici : texte copié' : 'Partage indisponible ici')); return; }
  if (a.startsWith('com-plein-')) { const [v, i] = a.slice(10).split('-').map(Number); return aller(`commentaire-${v}-${i}`); }
  if (a.startsWith('com-')) { etat.comSel = 0; etat.comFiltre = null; return aller('commentaires-' + a.slice(4)); }
  if (a.startsWith('ecouter-')) { const [, l, c] = a.match(/^ecouter-(.+)-(\d+)$/); return ecouter(l, +c); }
  if (a === 'ec-bascule') return ecouteBascule();
  if (a === 'ec-fermer') return ecouteFermer();
  if (a === 'ec-ouvrir') { EC.libre = false; EC.doigt = 0; $('#defile .verset.ec-lu')?.classList.remove('ec-lu'); const [l, c] = route.nom === 'bible' ? lieuBible() : []; return l === EC.l && c === EC.c && $('#defile .ec-suit') ? suivreEc() : ouvrirChap(EC.l, EC.c); }
  if (a === 'ec-vitesse') { const V = [1, 1.25, 1.5, .75]; EC.vit = V[(V.indexOf(EC.vit) + 1) % V.length]; ecrire('ecVitesse', EC.vit); EC.audio.defaultPlaybackRate = EC.audio.playbackRate = EC.vit; return majEcoute(); }
  if (a === 'chap-suivant') return chapVoisin(1);
  if (a.startsWith('vieph-')) { const S = etat.vieSel, i = S.indexOf(a); if (i < 0) S.push(a); else S.splice(i, 1); vieY = defile.scrollTop; $('#defile .vq-aide')?.remove(); return majVie(); }
  if (a.startsWith('viesurl-')) { const c = a.slice(8), l = vieSels(), tous = l.every(x => annVie(route.p, x.dataset.k).c === c); l.forEach(x => ecrireVie(x.dataset.k, 'c', tous ? '' : c)); return finVie(); }
  if (a === 'viecom') return feuilleComVie();
  if (a === 'viecopier') { copierTexte(`${cite(texteVie(vieSels()))} (${enLangue(D.SAINTS[route.p].nom)})`).then(ok => { dire(ok ? 'Texte copié' : 'Copie impossible ici'); if (ok) finVie(); }); return; }
  if (a.startsWith('surl-')) { const l = selV(), c = a.slice(5), cles = l.map(k => prefIci() + (k + 1)), tous = cles.every(x => etat.surl[x] === c); cles.forEach(x => { if (tous) delete etat.surl[x]; else etat.surl[x] = c; }); ecrire('surl', etat.surl); dire(tous ? 'Surlignage retiré' : l.length > 1 ? 'Versets surlignés' : 'Verset surligné'); return rendre(); }
  /* signet : le verset est ajouté (ou retiré) ; l'icône se remplit (noir en clair, blanc en sombre) */
  if (a === 'signet') { const l = selV(), pre = prefIci(), ajout = !l.every(k => etat.signets.includes(pre + (k + 1))); l.map(k => pre + (k + 1)).forEach(k => { const i = etat.signets.indexOf(k); if (ajout && i < 0) etat.signets.push(k); if (!ajout && i >= 0) etat.signets.splice(i, 1); }); ecrire('signets', etat.signets);
    el.classList.toggle('on', ajout); el.setAttribute('aria-pressed', ajout); el.setAttribute('aria-label', ajout ? 'Retirer le signet' : 'Ajouter un signet'); el.innerHTML = (ajout ? IS.signetPlein : IS.signet) + '<span>Signet</span>'; el.classList.remove('bs-pop'); void el.offsetWidth; el.classList.add('bs-pop');
    return dire((ajout ? 'Signet ajouté à ' : 'Signet retiré de ') + refV(l, pre)); }
  if (a === 'note') return feuilleNote();
  if (a === 'vj-copier') { const x = versetJour(); copierTexte(`${cite(x.t)} (${enLangue(x.ref)})`).then(ok => { dire(ok ? 'Verset copié' : 'Copie impossible ici'); if (ok) { el.classList.add('vj-ok'); clearTimeout(el.minuteur); el.minuteur = setTimeout(() => el.classList.remove('vj-ok'), 1800); } }); return; }
  if (a === 'vj-partager') return feuillePartage(versetJour());
  if (a === 'partager-versets') { const l = selV(), lieu = lieuBible(); return feuillePartage({ l: lieu[0], t: l.map(k => ecrit(texteChap(...lieu))[k]).join(' ').replace(/\s*[,;:]$/, ''), ref: refV(l, prefIci()) }); }
  if (a === 'copier-verset') { const l = selV(); const t = `${cite(l.map(k => ecrit(texteChap(...lieuBible()))[k]).join(' '))} (${enLangue(refV(l, prefIci()))})`; copierTexte(t).then(ok => { dire(!ok ? 'Copie impossible ici' : l.length > 1 ? 'Versets copiés' : 'Verset copié'); if (!ok) return;
    /* l'icône devient une coche un instant */
    el.innerHTML = IS.coche + '<span>Copié</span>'; el.classList.add('bs-pop'); clearTimeout(el.minuteur); el.minuteur = setTimeout(() => { el.innerHTML = IS.copier + '<span>Copier</span>'; el.classList.remove('bs-pop'); }, 1600); }); return; }
  /* Paramètres */
  if (a.startsWith('notif-')) { const k = a.slice(6); etat.notifs[k] = !etat.notifs[k]; ecrire('notifs', etat.notifs); el.setAttribute('aria-checked', etat.notifs[k]); $(`[data-heure-de="${k}"]`)?.classList.toggle('eteint', !etat.notifs[k]); return; }
  if (a.startsWith('bibtaille-')) { const n = +a.slice(10); if (n >= 14 && n <= 26) { etat.police = n; ecrire('police', n); } return; }
  if (a.startsWith('langue2-')) { const l = a.slice(8); if (LANGUES2[l]) { etat.langue2 = l; ecrire('langue2', l); } return; }
  if (a.startsWith('bibbil-')) { const m = a.slice(7); etat.bilingue = m === 'bil' || m === 'la'; etat.latinSeul = m === 'la'; ecrire('bilingue', etat.bilingue); ecrire('latinSeul', etat.latinSeul); return; }
  if (a.startsWith('bibaff-')) { etat.bibAff = a.slice(7) === 'para' ? 'para' : 'versets'; ecrire('bibAff', etat.bibAff); return; }
  if (a.startsWith('usage-')) { etat.usage = a.slice(6); ecrire('usage', etat.usage); $('#bulle')?.remove(); return rendre(); }
  if (a.startsWith('cal-')) { etat.calendrier = a.slice(4); ecrire('calendrier', etat.calendrier); return rendre(); }
  if (a.startsWith('theme-')) { window.dxTheme(a.slice(6)); return rendre(); }
  if (a.startsWith('langue-')) { const l = a.slice(7); if (l === etat.langue) return; ecrire('langue', l); ecrire('langue1', l); location.reload(); return; } /* la Bible suit la langue de l'app ; on peut ensuite la changer dans ses réglages */
  if (a === 'ma-fete') { const f = feteUtilisateur(); return dire(f && f.fete ? `Votre fête : ${f.fete} (saint ${f.patron})` : 'Choisissez votre saint patron dans votre compte'); }
  if (a === 'compte') return IN.actif && !IN.connecte() ? feuilleConnexionDp(null, 'creer') : etat.compte ? aller('profil') : feuilleCompte();
  if (a === 'compte-connexion') return IN.actif ? feuilleConnexionDp() : feuilleCompte();
  if (a === 'cpt-patron') return feuilleCompte('patron', { ...etat.compte });
  if (a === 'cpt-suppr') return feuilleSupprimerCompte();
  if (a === 'cpt-sortir') { if (IN.actif) { IN.deconnexion(); dp.mes = dp.toutes = dp.relire = null; dp.equipe = false; if (dpFiltre === 'relire') dpFiltre = 'toutes'; } etat.compte = null; ecrire('compte', null); barreHaut(PAGES[route.nom]); rendre(); return dire('Vous êtes déconnecté'); }
  if (a === 'mes-demandes') { dpFiltre = 'mes'; return aller('priez'); }
  if (a === 'mes-pels') { jrEgl = false; jrPel = true; return feuilleJournal(); }
  if (a === 'tuto') return lancerTuto();
  if (a === 'onb-bienvenue') return bienvenue(0);
  if (a === 'onb-nouv') return nouveautes();
  if (a === 'raz') { etat.surl = {}; etat.notes = {}; etat.viesAnn = {}; ecrire('surl', {}); ecrire('notes', {}); ecrire('viesAnn', {}); return dire('Progression remise à zéro'); }
  if (a === 'merci') return aller('merci');
  /* Carte */
  if (a === 'carte-cherche') return carteChercheOuvrir();
  if (a === 'ajouter-paroisse') return feuille(teteFeuille('Ma paroisse', 'Choisir', 'mon église') + D.PAROISSES.map(p => `<button class="param-ligne" data-ferme data-act="choisir-paroisse" data-nom="${esc(p.nom)}" style="border-radius:16px"><b>${esc(nomParoisse(p.nom))}</b><small style="color:var(--doux)">${esc(p.juridiction)}</small></button>`).join(''));
  if (a.startsWith('lfav-')) { const k = a.slice(5); etat.favs[k] = !etat.favs[k]; if (!etat.favs[k]) delete etat.favs[k]; ecrire('favs', etat.favs); document.querySelectorAll(`.fav-btn[data-act="lfav-${k}"]`).forEach(b => b.setAttribute('aria-pressed', !!etat.favs[k])); if (el && el.hasAttribute && el.hasAttribute('data-retire')) { const z = $('#fe .fv-zone'); if (z) z.innerHTML = htmlFavoris(); const o = $('#fe .jr-onglets button:nth-child(2) i'); if (o) o.textContent = Object.keys(etat.favs).length || ''; dire('Retiré des favoris'); } else dire(etat.favs[k] ? 'Ajouté aux favoris' : 'Retiré des favoris'); return; }
  if (a === 'pelerinages') return feuillePelerinages();
  if (a.startsWith('pel-carte-')) return tracerParcours(a.slice(10));
  if (a.startsWith('pel-')) return feuillePelerinage(a.slice(4));
  if (a === 'favoris') return feuilleFavoris();
  if (a.startsWith('dp-')) return actionDemande(a);
  if (a.startsWith('iti-')) return actionIti(a);
  if (a.startsWith('pg-')) return actionPel(a);
  if (a === 'journal') { jrEgl = false; jrPel = false; return feuilleJournal(); }
  if (a === 'li-loupe') { const b = $('.li-stick'); if (!b) return; const on = b.classList.toggle('cherche'); const q = $('#cherche-liste2'); if (on) setTimeout(() => q && q.focus(), 120); else if (q) { q.value = ''; const p = $('#cherche-liste'); if (p) p.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); } return; }
  if (a.startsWith('li-tri-')) { etat.triListe = a.slice(7); const m = MODES[route.p] ? route.p : 'paroisses', z = $('#cartes-liste'); if (z) { z.innerHTML = listeCartes(m); const q = $('#cherche-liste'); if (q) q.dispatchEvent(new Event('input', { bubbles: true })); z.querySelectorAll('.li-eg,.li-l').forEach((e, i) => { e.style.setProperty('--i', Math.min(i, 12)); e.classList.add('anim-li'); }); } $$('.li-tris button').forEach(b => b.setAttribute('aria-pressed', b.dataset.act === a)); return; }
  if (a.startsWith('fv-cat-')) { jrCat = a.slice(7); const z = $('#fe .fv-zone'); if (z) { z.innerHTML = htmlFavoris(); animerContenu(z); } return; }
  if (a.startsWith('jr-onglet-')) { jrEgl = a.slice(10) === 'eglises'; jrPel = a.slice(10) === 'pelerinages'; return feuilleJournal(); }
  if (a === 'jr-nouveau') return feuilleEntree(null);
  if (a.startsWith('jr-edit-')) return feuilleEntree(a.slice(8));
  if (a === 'jr-cal') { jr.cal = !jr.cal; jr.mois = ''; return majHautJr(); }
  if (a.startsWith('jr-mois-')) { const [y, m] = (jr.mois || jr.date).split('-').map(Number), d = new Date(y, m - 1 + (a.endsWith('plus') ? 1 : -1), 1); jr.mois = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; return majHautJr(); }
  if (a.startsWith('jr-jour-')) { jr.date = a.slice(8); jr.cal = false; return majHautJr(); }
  if (a === 'jr-photo') return $('#jr-file') && $('#jr-file').click();
  if (a.startsWith('jr-retire-')) { jr.photos.splice(+a.slice(10), 1); return majPhotosJr(); }
  if (a === 'jr-save') { if (!jr || !jr.k) return dire('Choisis d’abord un lieu'); const k = jr.k, v = { date: jr.date || new Date().toISOString().slice(0, 10), note: jr.note.trim(), photos: jr.photos }; const av = etat.journal[k]; etat.journal[k] = v; try { localStorage.setItem('dx2-journal', JSON.stringify(etat.journal)); } catch (err) { if (av) etat.journal[k] = av; else delete etat.journal[k]; return dire('Espace plein : retire quelques photos'); } dire('Souvenir enregistré'); window._sens = 'retour'; return feuilleJournal(); }
  if (a === 'jr-suppr') { if (jr && jr.k) { delete etat.journal[jr.k]; ecrire('journal', etat.journal); } dire('Souvenir supprimé'); window._sens = 'retour'; return feuilleJournal(); }
  if (a === 'saints-proches') { const l = saintsProches().slice(0, 3); return feuille(teteFeuille('Autour de vous', 'Saints', 'à proximité') + `<p style="margin:0 0 10px;color:var(--doux);font-size:15px">Les saints dont la vie est liée aux lieux les plus proches de votre position.</p>` + l.map(x => { const g = D.SAINTS_GAULOIS.find(y => y.nom === x.n);
      return `<button class="param-ligne" data-ferme data-act="saint-proche-${x.i}" style="border-radius:16px;gap:12px"><span style="width:46px;height:46px;border-radius:50%;overflow:hidden;flex:none;background:#b8902a;display:flex;align-items:center;justify-content:center">${g && g.image ? `<img src="${g.image}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<svg viewBox="-12 -12 24 24" width="26" height="26">${icoSaint}</svg>`}</span><span style="flex:1;min-width:0;text-align:left"><b style="display:block">${esc(x.n)}</b><small style="color:var(--doux)">${fmtKm(x.d)}</small></span></button>`; }).join('')); }
  if (a.startsWith('saint-proche-')) { const i = +a.slice(13), p = POS_SAINTS[i]; centrerSur([p[0], p[1]]); return setTimeout(() => action('epingle-saint-' + i), 350); }
  if (a === 'proches-reliques') return feuille(teteFeuille('Autour de vous', 'Reliques', 'à vénérer') + REL_PROCHES().slice(0, 3).map(x => `<button class="param-ligne" data-ferme data-act="rel-proche-${x.i}" style="border-radius:16px;gap:12px"><span style="flex:none;line-height:0">${badgeSvg(x.r, !!etat.badges[x.r.id], 52)}</span><span style="flex:1;min-width:0;text-align:left"><b style="display:block">${esc(x.r.objet)}</b><small style="color:var(--doux)">${esc(x.r.lieu.split(' · ')[0])} · ${fmtKm(x.d)}</small></span></button>`).join(''));
  if (a.startsWith('saint-iti-p')) { const p = D.PAROISSES[+a.slice(11)]; return ouvrirChemins(p.pos, nomParoisse(p.nom)); }
  if (a.startsWith('saint-iti-')) { const p = POS_SAINTS[+a.slice(10)]; return ouvrirChemins([p[0], p[1]], p[2]); }
  if (a.startsWith('saint-rel-')) { const i = +a.slice(10); location.hash = '#carte-reliques'; return setTimeout(() => { centrerSur(D.RELIQUES[i].pos); ficheRelique(i); }, 1800); }
  if (a.startsWith('rel-proche-')) { const i = +a.slice(11); return setTimeout(() => ficheRelique(i), 200); }
  if (a === 'proches-paroisses') return feuille(teteFeuille('Autour de vous', 'Églises', 'à proximité') + PAR_PROCHES().slice(0, 3).map(x => `<button class="param-ligne" data-ferme data-go="eglise-${x.i}" style="border-radius:16px;gap:12px"><span style="width:52px;height:52px;border-radius:14px;overflow:hidden;flex:none;background:var(--gris)"><img src="${x.p.image}" alt="" style="width:100%;height:100%;object-fit:cover"></span><span style="flex:1;min-width:0;text-align:left"><b style="display:block">${esc(nomParoisse(x.p.nom))}</b><small style="color:var(--doux)">${esc(x.p.juridiction)} · ${fmtKm(x.d)}</small></span></button>`).join(''));
  if (a === 'ctrl-plier') { etat.ctrlPlie = !etat.ctrlPlie; $('.ctrl-toggle')?.classList.toggle('plie', etat.ctrlPlie); return; }
  if (a === 'tiroir-plier') { etat.tiroirPlie = !etat.tiroirPlie; const t = $('.carte-tiroir'); if (t) t.classList.toggle('plie', etat.tiroirPlie); return; }
  if (a === 'tiroir') { if (etat.tiroirPlie) { etat.tiroirPlie = false; $('.carte-tiroir')?.classList.remove('plie'); return; } etat.tiroir = !etat.tiroir; const t = $('.carte-tiroir'); if (t) t.classList.toggle('ouvert', etat.tiroir); return; }
  if (a === 'carte-filtres') { const m = MODES[route.p] ? route.p : 'paroisses', L = { paroisses: ['Juridiction', 'Langue', 'Calendrier'], saints: ['Siècle', 'Catégorie'], reliques: ['Nature', 'Région'] }[m];
    return feuille(teteFeuille('Affiner la carte', 'Filtres', '') + L.map(f => `<button class="param-ligne" data-ferme data-act="${f === 'Juridiction' ? 'juridiction' : 'filtre-liste'}" style="border-radius:16px"><b>${f}</b>${I.droite}</button>`).join('')); }
  if (a === 'carte-cherche-fermer') return carteChercheFermer();
  if (a.startsWith('cc-aller-')) { const [, , t, i] = a.split('-'); return carteChercheAller(t, +i); }
  if (a.startsWith('mode-')) { const m = a.slice(5); etat.sansFondu = true; return aller((route.nom === 'carte' ? 'carte-' : 'liste-') + m); }
  if (a === 'ma-position') { window.dxZoomParis && window.dxZoomParis(); if (!LM.carte) dessinerCarte(route.p || 'paroisses'); return dire('Vous êtes ici (position de démonstration)'); }
  if (a === 'calques') return feuilleCarteInfo();
  if (a.startsWith('fond-')) { etat.fondCarte = a.slice(5); ecrire('fondCarte', etat.fondCarte); $$('[data-act^="fond-"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.act === a)); return dessinerCarte(MODES[route.p] ? route.p : 'paroisses'); }
  if (a === 'autour') { etat.carteL = '48.86,2.33,13'; aller('carte-paroisses'); setTimeout(() => { window.dxZoomParis && window.dxZoomParis(); dessinerCarte('paroisses'); }, 60); return; }
  if (a === 'juridiction') return feuille(teteFeuille('Filtrer les paroisses', 'Juridiction', '') + `<button class="param-ligne" data-jur="" style="border-radius:16px"><b>Toutes les juridictions</b>${!etat.filtreJur ? '✓' : ''}</button>` + D.JURIDICTIONS.map(([n, c]) => `<button class="param-ligne" data-jur="${esc(n)}"><span style="display:flex;align-items:center;gap:12px"><i style="width:16px;height:16px;border-radius:50%;background:${c}"></i><b>${esc(n)}</b></span>${etat.filtreJur === n ? '✓' : ''}</button>`).join(''), f => $$('[data-jur]', f).forEach(b => b.onclick = () => { etat.filtreJur = b.dataset.jur || null; fermerFeuille(); rendre(); }));
  if (a === 'fiche-fermer') { effacerItineraire(); epingleRelacher(); if (LM.carte) selLeaflet(-1); return ficheEpingle(''); }
  /* carte : toucher l'épingle d'une église ouvre directement sa page (après le petit saut de l'épingle) */
  if (/^epingle-/.test(a)) { selPoint(a); LM.fiche = a; }
  if (a.startsWith('epingle-par-')) { const k = +a.slice(12), p = D.PAROISSES[k]; if (!LM.carte) return setTimeout(() => aller('eglise-' + k), 220); tracerItineraire(p.pos);
    return poserFiche(ficheLieu({ img: p.image, nom: nomParoisse(p.nom), sous: p.juridiction, lieu: villeParoisse(p) + ' · ' + fmtKm(km(MA_POS, p.pos)), fav: 'p:' + k, go: 'eglise-' + k, lib: 'Voir l’église', iti: itiFiche('saint-iti-p' + k) })); }
  if (a.startsWith('epingle-anon-')) { const [la, lo, j] = a.slice(13).split('_'); if (LM.carte) tracerItineraire([+la, +lo]); return poserFiche(ficheLieu({ icone: '<img src="v/icones/paroisse-blanc.webp" alt="">', teinte: (D.JURIDICTIONS.find(x => x[0] === decodeURIComponent(j)) || [])[1] || '#8f1d1d', nom: 'Église orthodoxe', sous: decodeURIComponent(j), lieu: (villeDe([+la, +lo]) === 'Autres lieux' ? '' : 'Près de ' + villeDe([+la, +lo]) + ' · ') + fmtKm(km(MA_POS, [+la, +lo])), texte: 'Position donnée à titre d’illustration.' })); }
  if (a.startsWith('epingle-saint-')) { const i = +a.slice(14), s = POS_SAINTS[i], inf = INFO_SAINTS[s[2]] || {}, g = inf.g && D.SAINTS_GAULOIS.find(y => y.nom === inf.g), ri = inf.r ? D.RELIQUES.findIndex(r => r.id === inf.r) : -1;
    tracerItineraire([s[0], s[1]]);
    return poserFiche(ficheLieu({ portrait: g && g.image, icone: `<svg viewBox="-12 -12 24 24" width="76" height="76">${icoSaint}</svg>`, teinte: '#b8902a', nom: s[2], sous: inf.t || 'Lieu lié à la vie du saint', texte: inf.x ? (inf.x.length > 80 ? inf.x.slice(0, 80).replace(/[\s,.;:]+\S*$/, '') : inf.x.replace(/[.\s]+$/, '')) + '...' : '', fav: 's:' + i, act: 'saint-vie-' + i, lib: 'Lire sa vie', iti: itiFiche('saint-iti-' + i) })); }
  if (a.startsWith('saint-vie-')) { const i = +a.slice(10), s = POS_SAINTS[i], inf = INFO_SAINTS[s[2]] || {}, g = inf.g && D.SAINTS_GAULOIS.find(y => y.nom === inf.g); return feuille(teteFeuille('Saint des Gaules', s[2].replace(/^(Saint|Sainte|Saints)\s+/, ''), '') + `<div style="display:flex;gap:14px;align-items:center;margin:0 0 12px"><span class="sf-av" style="width:72px;height:72px">${g && g.image ? `<img src="${g.image}" alt="">` : `<svg viewBox="-12 -12 24 24" width="44" height="44">${icoSaint}</svg>`}</span><span style="color:var(--doux);font-size:15px">${esc(inf.t || '')}</span></div><p style="margin:0;line-height:1.6;font-size:17px;color:var(--texte,#000)">${esc(inf.v || inf.x || '')}</p>`); }
  if (a.startsWith('epingle-rel-')) return ficheRelique(+a.slice(12));
  if (a.startsWith('rel-prendre-')) return feuilleBadge(+a.slice(12));
  if (a === 'ph-oter') return oterPhoto(el);
  if (a.startsWith('rel-position-')) return verifierPosition(+a.slice(13));
  if (a.startsWith('rel-valider-')) return recolterBadge(+a.slice(12));
  if (a === 'rel-collection') return feuilleBadges();
  if (a.startsWith('rel-carte-')) { const i = +a.slice(10); etat.sansFondu = true; aller('carte-reliques'); return setTimeout(() => { centrerSur(D.RELIQUES[i].pos, true); ficheRelique(i); }, 120); }
  dire('Bientôt dans l’app');
}

/* Lectures du jour : passer de l'Apôtre à l'Évangile sans recharger la page ; seuls les blocs de texte changent, en fondu */
document.addEventListener('click', e => {
  const b = e.target.closest('.lc-seg [data-go]'); if (!b || route.nom !== 'lecture') return;
  const cible = b.dataset.go; e.preventDefault(); e.stopImmediatePropagation();
  if ('#' + cible === location.hash) return;
  history.replaceState(history.state, '', '#' + cible); route = lireHash();
  $$('.lc-seg [data-go]').forEach(x => x.setAttribute('aria-pressed', x.dataset.go === cible));
  const neuf = document.createElement('div'); neuf.innerHTML = PAGES.lecture.rendre(route.p);
  const blocs = ['.lc-titre', '.lc-ligne', '.lc-texte', '.lc-suite'];
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  blocs.forEach(sel => { const v = defile.querySelector(sel); if (v) { v.style.transition = 'opacity .18s ease'; v.style.opacity = '0'; } });
  setTimeout(() => {
    blocs.forEach(sel => {
      const v = defile.querySelector(sel), n = neuf.querySelector(sel); if (!v || !n) return;
      n.style.opacity = '0'; v.replaceWith(n); void n.offsetWidth;
      n.style.transition = 'opacity .32s ease'; n.style.opacity = '1';
    });
    if (window.dxEcran) window.dxEcran(route.nom, route.p);
  }, reduit ? 0 : 180);
}, true);
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-act]');
  if (!t) return;
  e.preventDefault();
  if (t.dataset.go) { if (t.hasAttribute('data-ferme')) fermerFeuille(); if (t.classList.contains('retour') && ((etat.noeuds[etat.n] || {}).parent || {}).hash === t.dataset.go) return retour(); return onglets.contains(t) ? allerOnglet(t.dataset.go) : aller(t.dataset.go); }
  action(t.dataset.act, t);
});
document.addEventListener('input', e => {
  if (e.target.id !== 'cherche-liste' && e.target.id !== 'cherche-liste2') return;
  { const o = $(e.target.id === 'cherche-liste' ? '#cherche-liste2' : '#cherche-liste'); if (o && o.value !== e.target.value) o.value = e.target.value; }
  const v = e.target.value.trim().toLowerCase(); let n = 0;
  $$('#cartes-liste [data-cherche]').forEach(c => { const ok = !v || c.dataset.cherche.toLowerCase().includes(v); c.style.display = ok ? '' : 'none'; if (ok) n++; });
  $$('#cartes-liste .li-ville').forEach(sc => { sc.style.display = [...sc.querySelectorAll('[data-cherche]')].some(c => c.style.display !== 'none') ? '' : 'none'; });
  const cpt = $('#compte-liste'); if (cpt && v) cpt.textContent = n + ' résultat' + (n > 1 ? 's' : '') + ' dans la démo';
});
addEventListener('keydown', e => { if (e.key === 'Escape') { fermerFeuille(); $$('.voile-modal').forEach(fermerModal); } });

/* glisser le héros des vidéos */
let gx = null;
defile.addEventListener('touchstart', e => { if (e.target.closest('[data-glisse]')) gx = e.touches[0].clientX; }, { passive: true });
defile.addEventListener('touchend', e => { if (gx == null) return; const dx = e.changedTouches[0].clientX - gx; gx = null; if (Math.abs(dx) > 50) { const n = Math.min(4, V.hero.length), h = $('.vh'); const k = ((etat.videoHero || 0) + (dx < 0 ? 1 : -1) + n) % n; if (h) vhMontrer(h, k); else { etat.videoHero = k; rendre(); } } });

/* ---------- rendu ---------- */
/* Chargement (comme sur le site) : le logo de l'écran d'ouverture, en filigrane, traversé par un reflet doré.
   Il s'affiche derrière chaque grande image tant qu'elle n'est pas arrivée, puis disparaît en fondu. */
const logoCharge = (t = 46) => `<span class="dx-charge" aria-hidden="true"><span class="dx-charge-logo" style="--t:${t}px"></span></span>`;
function chargementImages(racine) {
  chargementHeros(racine);
  /* on attend un peu : si l'image arrive vite (déjà en mémoire), aucun logo n'est montré */
  setTimeout(() => chargementTardif(racine), 350);
}
/* héros de l'accueil : notre logo de chargement tout de suite, tant que l'image du saint affiché n'est pas arrivée */
function chargementHeros(racine) {
  const im = $('.heros2-imgs', racine); if (!im || im.querySelector(':scope > .dx-charge')) return;
  const img = im.querySelector('img.on') || im.querySelector('img'); if (!img || img.complete) return;
  im.insertAdjacentHTML('beforeend', logoCharge(54));
  const fin = () => { const c = im.querySelector(':scope > .dx-charge'); if (c) { c.classList.add('fini'); setTimeout(() => c.remove(), 400); } };
  img.addEventListener('load', fin, { once: true }); img.addEventListener('error', fin, { once: true });
}
function chargementTardif(racine) {
  $$('img', racine).forEach(img => {
    if (!img.isConnected || img.complete) return;
    const p = img.parentElement; if (!p || p.querySelector(':scope > .dx-charge')) return;
    /* pas dans le héros de l'accueil : il a son propre fondu, un cadre gris s'y verrait comme une bande */
    if (p.closest('.heros2')) return;
    /* seulement les images qui remplissent leur cadre (photos, couvertures, héros), pas les petites vignettes */
    if (p.offsetWidth < 70 || img.offsetWidth < p.offsetWidth * .85) return;
    if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
    p.insertAdjacentHTML('afterbegin', logoCharge(p.offsetWidth > 250 ? 54 : 34));
    const fin = () => { const imgs = $$(':scope > img', p); if (imgs.every(i => i.complete)) { const c = p.querySelector(':scope > .dx-charge'); if (c) { c.classList.add('fini'); setTimeout(() => c.remove(), 400); } } };
    img.addEventListener('load', fin); img.addEventListener('error', fin);
  });
}
/* ---------- mise à jour d'une page par blocs, en fondu ----------
   RENDU.pr garde une copie intacte du dernier rendu (avant que les scripts ne la modifient) ;
   RENDU.map relie chaque élément de cette copie à l'élément réellement affiché. */
const RENDU = { pr: null, map: new WeakMap() };
function lierRendu(pr, vivant) { RENDU.map.set(pr, vivant); const a = pr.children, b = vivant.children; for (let i = 0; i < a.length; i++) if (b[i]) lierRendu(a[i], b[i]); }
function blocsEnFondu(neuf) {
  const ancien = RENDU.pr; if (!ancien || !RENDU.map.get(ancien)?.isConnected) return false;
  const map = new WeakMap(), remplaces = [];
  const reporter = (o, n) => { const v = RENDU.map.get(o); if (v) map.set(n, v); const a = o.children, b = n.children; for (let i = 0; i < a.length; i++) reporter(a[i], b[i]); };
  const memeCoque = (o, n) => o.tagName === n.tagName && o.cloneNode(false).isEqualNode(n.cloneNode(false)) && o.childNodes.length === n.childNodes.length
    && [...o.childNodes].every((c, i) => c.nodeType === n.childNodes[i].nodeType && (c.nodeType !== 3 || c.nodeValue === n.childNodes[i].nodeValue));
  const comparer = (o, n) => {
    if (o.isEqualNode(n)) { reporter(o, n); return true; }
    const v = RENDU.map.get(o); if (!v || !v.isConnected) return false;
    if (memeCoque(o, n)) { map.set(n, v); const a = o.children, b = n.children; for (let i = 0; i < a.length; i++) if (!comparer(a[i], b[i])) return false; return true; }
    remplaces.push([v, n]); return true;
  };
  if (!comparer(ancien, neuf)) return false;
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  remplaces.forEach(([v, n]) => {
    const el = n.cloneNode(true); v.replaceWith(el);
    const lier = (a, b) => { map.set(a, b); for (let i = 0; i < a.children.length; i++) if (b.children[i]) lier(a.children[i], b.children[i]); };
    lier(n, el);
    if (!reduit) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 340, easing: 'ease-out' });
  });
  RENDU.pr = neuf; RENDU.map = map;
  return true;
}
/* la page quittée rétrécit jusqu'à l'image d'où elle était sortie, puis s'efface */
function refermerDans(s, img) {
  const fini = () => s.remove(); if (!img) { s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: 'forwards' }).onfinish = fini; return; }
  const a = s.getBoundingClientRect(), b = img.getBoundingClientRect(), k = s.offsetWidth / (a.width || 1), H = a.height * k, im = [];
  s.style.transformOrigin = '0 0'; s.style.background = 'var(--fond)';
  for (let i = 0; i <= 24; i++) { const t = i / 24, e = 1 - Math.pow(1 - t, 3), sc = 1 + (b.width / a.width - 1) * e, h = H + (b.height * k - H) * e;
    im.push({ transform: `translate(${(b.left - a.left) * k * e}px, ${(b.top - a.top) * k * e}px) scale(${sc})`, clipPath: `inset(0px 0px ${Math.max(0, H - h / sc)}px 0px round ${26 * Math.min(1, e * 3) / sc}px)`, opacity: t < .62 ? 1 : (1 - t) / .38 }); }
  s.animate(im, { duration: 460, easing: 'linear', fill: 'forwards' }).onfinish = fini;
}
/* Prières ↔ « Priez les uns pour les autres » : le héros ne bouge pas. À l'aller, le panneau des prières descend et découvre la page cachée derrière ;
   au retour, même animation : le panneau des intentions descend et découvre les prières, la phrase et le bouton reviennent en fondu. s : la page quittée ; nv : la nouvelle */
function continuerHeros(s, nv, retourArr) {
  const doux = 'cubic-bezier(.32,.72,0,1)', D = 640, fini = () => s.remove(), H = defile.clientHeight;
  const hs = $('.iph', s), hn = $('.iph', nv), plus = $('#surcouche .dp-plus');
  s.style.zIndex = 5; /* devant la nouvelle page, sous la barre du haut et le menu */
  const p = $(retourArr ? '.dp-panneau' : '.prr-suite', s), a = hs.offsetHeight, b = hn.offsetHeight, pg = $('.dp-page', s); if (pg) pg.style.background = 'none';
  /* le nouveau héros prend tout de suite la place de l'ancien (même image, même verset) ; la phrase et le bouton s'y effacent, derrière le panneau qui monte */
  hs.style.opacity = 0;
  $$('.iph-d,.iph-b', hn).forEach(x => retourArr ? x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 200, easing: 'ease-out', fill: 'backwards' })
    : x.animate([{ opacity: 1, visibility: 'visible' }, { opacity: 0, visibility: 'visible' }], { duration: 240, easing: 'ease-out' }));
  hn.animate([{ height: a + 'px' }, { height: b + 'px' }], { duration: D, easing: doux });
  /* les buissons partent de l'état de la page quittée, puis s'écartent (ou se referment au retour) */
  const depart = retourArr ? 'bu-ouvert' : 'bu-ferme'; hn.classList.add(depart); hn.offsetWidth; hn.classList.remove(depart);
  p.classList.add('part'); p.animate([{ transform: 'none' }, { transform: `translateY(${H - a + 90}px)` }], { duration: D, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'forwards' }).onfinish = fini;
  if (plus && !retourArr) plus.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 340, fill: 'backwards' });
}
/* Retour au doigt depuis « Priez les uns pour les autres », et depuis la vie d'un saint ouverte par le héros de l'accueil (preparerVie) : même animation que la flèche, mais elle suit le doigt posé au bord gauche.
   Le panneau descend, les buissons se referment, la phrase et le bouton reviennent ; relâché trop tôt, tout revient en place.
   La page des prières est dessinée dessous pendant le geste ; on n'y va vraiment qu'à la fin, sans que rien ne bouge.
   Le geste du système est retenu (sinon il ferait glisser une image de la page) : un simple toucher au bord reste un toucher. */
(() => {
  const BORD = 30, D = 640; let g = null, occupe = false;
  const vers = () => route.nom === 'priez' ? 'prieres' : 'aujourdhui';
  const possible = t => !occupe && t.clientX - app.getBoundingClientRect().left < BORD && !$('#fe, #tuto, .voile-modal')
    && (route.nom === 'priez' && $('.iph', defile) || route.nom === 'saint' && etat.herosVie && (route.p === etat.herosVie.id) && $('.vq-im img', defile))
    && ((etat.noeuds[etat.n] || {}).parent || { hash: route.nom === 'priez' ? 'prieres' : '' }).hash === vers() && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function preparer() {
    const s = defile.firstElementChild, hs = $('.iph', s), p = $('.dp-panneau', s), pg = $('.dp-page', s), plus = $('#surcouche .dp-plus'), H = defile.clientHeight, y = defile.scrollTop;
    const d = document.createElement('div'), nv = document.createElement('div'); d.className = 'page-sortie'; nv.className = 'page'; nv.innerHTML = PAGES.prieres.rendre(); $$('[data-fixe],[data-fond]', nv).forEach(x => x.remove());
    d.appendChild(nv); defile.before(d); chargementImages(d);
    const hn = $('.iph', nv), a = hs.offsetHeight, b = hn.offsetHeight, an = [], anime = (x, k, o) => { const n = x.animate(k, { duration: D, easing: 'linear', fill: 'both', ...o }); n.pause(); an.push(n); };
    const bu = $$('.iph-bu', hn), pose = () => bu.map(x => getComputedStyle(x).transform);
    hn.classList.add('bu-ouvert'); const ouvert = pose(); hn.classList.remove('bu-ouvert'); hn.classList.add('bu-ferme'); const ferme = pose();
    bu.forEach((x, i) => anime(x, [{ transform: ouvert[i] }, { transform: ferme[i] }]));
    anime(hn, [{ height: a + 'px' }, { height: b + 'px' }]);
    $$('.iph-d,.iph-b', hn).forEach(x => anime(x, [{ opacity: 0 }, { opacity: 0, offset: .25 }, { opacity: 1, offset: .8 }, { opacity: 1 }]));
    anime(p, [{ transform: 'none' }, { transform: `translateY(${H - a + 90 + y}px)` }]);
    if (plus) anime(plus, [{ opacity: 1 }, { opacity: 0, offset: .4 }, { opacity: 0 }]);
    const fond = pg && pg.style.background; if (pg) pg.style.background = 'none'; hs.style.opacity = 0; p.classList.add('part');
    return { an, poser: k => an.forEach(n => { n.currentTime = Math.min(D - .01, k * D); }), ranger() { an.forEach(n => n.cancel()); d.remove(); hs.style.opacity = ''; p.classList.remove('part'); if (pg) pg.style.background = fond; }, retirer: () => d.remove() };
  }
  /* vie d'un saint : l'accueil est dessiné dessous, tout en haut et sur le même saint ; continuerVie prépare le mouvement, le doigt le fait avancer */
  function preparerVie() {
    const s = defile.firstElementChild, imV = $('.vq-im img', s), c = cadreImage(imV); if (!c) return null;
    const d = document.createElement('div'), nv = document.createElement('div'); d.className = 'page-sortie'; nv.className = 'page'; nv.innerHTML = PAGES.aujourdhui.rendre(); $$('[data-fixe],[data-fond]', nv).forEach(x => x.remove());
    const h = $('.heros2', nv), k = h ? $$('.heros2-imgs img', h).findIndex(x => x.getAttribute('src') === imV.getAttribute('src')) : -1; if (k < 0) return null; /* le héros ne montre plus ce saint */
    d.appendChild(nv); defile.before(d); herosGarde = { k, ecoule: 0 }; herosMontrer(h, k); h.classList.add('heros-retour');
    const an = [], avant = new Set(document.getAnimations()), z = s.style.zIndex, nettoyer = continuerVie(s, nv, c, true, true);
    defile.style.backgroundColor = 'transparent';
    [...$('#surcouche').children].forEach(x => x.animate([{ opacity: 0, offset: .3 }, { opacity: 0 }], { duration: D, fill: 'both' }));
    [s, nv, $('#surcouche')].forEach(x => x.getAnimations({ subtree: true }).forEach(a => { if (!avant.has(a) && a.constructor === Animation) { a.pause(); an.push(a); } }));
    const poser = k => an.forEach(n => { n.currentTime = Math.min(D - .01, k * D); }); poser(0);
    return { an, poser, ranger() { an.forEach(n => n.cancel()); nettoyer(); s.style.zIndex = z; defile.style.backgroundColor = ''; d.remove(); }, retirer: () => d.remove() };
  }
  /* termine (ou annule) le mouvement depuis l'endroit où le doigt l'a laissé */
  function finir(v, k0, but, apres) {
    const t0 = performance.now(), T = 180 + 300 * Math.abs(but - k0), pas = t => { const u = Math.min(1, Math.max(0, (t - t0) / T)), e = 1 - Math.pow(1 - u, 3); v.poser(k0 + (but - k0) * e); if (u < 1) requestAnimationFrame(pas); else apres(); };
    requestAnimationFrame(pas);
  }
  document.addEventListener('touchstart', e => {
    const t = e.touches[0]; if (e.touches.length > 1 || !possible(t) || e.target.closest('input, textarea, select')) return;
    if (e.cancelable) e.preventDefault();
    g = { x: t.clientX, y: t.clientY, dernier: t.clientX, t: performance.now(), v: 0, haut: defile.scrollTop, cible: e.target, sens: '', k: 0 };
  }, { passive: false, capture: true });
  document.addEventListener('touchmove', e => {
    if (!g) return; const t = e.touches[0], dx = t.clientX - g.x, dy = t.clientY - g.y;
    if (e.cancelable) e.preventDefault(); e.stopPropagation();
    if (!g.sens) { if (Math.hypot(dx, dy) < 8) return; g.sens = dx > Math.abs(dy) ? 'h' : 'v'; if (g.sens === 'h') { g.vue = route.nom === 'saint' ? preparerVie() : preparer(); if (!g.vue) { g = null; return retour(); } } }
    if (g.sens === 'v') { defile.scrollTop = g.haut - dy; return; } /* geste vertical parti du bord : la page défile comme ailleurs */
    const m = performance.now(); g.v = (t.clientX - g.dernier) / Math.max(1, m - g.t); g.dernier = t.clientX; g.t = m;
    g.k = Math.min(1, Math.max(0, dx / (defile.clientWidth * .85))); g.vue.poser(g.k);
  }, { passive: false, capture: true });
  const lache = annule => e => {
    if (!g) return; const x = g; g = null; e.stopPropagation(); if (e.cancelable) e.preventDefault();
    if (!x.sens) { if (!annule) { const c = x.cible.closest('button, a, [data-go], [data-act]'); if (c) c.click(); } return; }
    if (x.sens === 'v') return;
    occupe = true;
    if (annule || !(x.k > .38 || x.v > .45 && x.k > .06)) return finir(x.vue, x.k, 0, () => { x.vue.ranger(); occupe = false; });
    const la = vers(); barreHaut(PAGES[la]);
    finir(x.vue, x.k, 1, () => {
      /* la page d'avant prend la place de son dessin : tout en haut, sans fondu */
      const p = (etat.noeuds[etat.n] || {}).parent; if (p) p.y = 0; positions['#' + la] = 0; etat.sansFondu = true;
      addEventListener('hashchange', () => { x.vue.retirer(); occupe = false; }, { once: true });
      retour();
    });
  };
  document.addEventListener('touchend', lache(false), { passive: false, capture: true });
  document.addEventListener('touchcancel', lache(true), { capture: true });
})();
/* Accueil ↔ vie d'un saint, depuis « Lire la vie » dans le héros : l'icône ne quitte pas l'écran. Elle glisse de sa place dans le héros à sa place dans la page,
   le texte de l'accueil s'efface, les blocs descendent et la feuille de la vie monte dessus ; au retour, même mouvement à l'envers.
   cadreImage : où se trouve l'icône à l'écran (l'image entière, même la partie coupée) ; imageVers : la transformation qui la pose à cet endroit */
function cadreImage(im, taille) {
  const b = im.getBoundingClientRect(), nw = taille ? taille.nw : im.naturalWidth, nh = taille ? taille.nh : im.naturalHeight; if (!nw || !b.width) return null;
  const e = Math.max(b.width / nw, b.height / nh), pos = getComputedStyle(im).objectPosition.split(' ').map(v => parseFloat(v) / 100), w = nw * e;
  return { x: b.left + (b.width - w) * pos[0], y: b.top + (b.height - nh * e) * (pos[1] || 0), w, nw, nh, b };
}
function imageVers(im, c) {
  const st = im.style, a = st.animation, tr = st.transform; st.animation = 'none'; st.transform = 'none';
  const o = cadreImage(im, c), p = o.b.width / im.offsetWidth; st.animation = a; st.transform = tr;
  const k = c.w / o.w; return { o, de: { transformOrigin: '0 0', transform: `translate(${(c.x - o.b.left - (o.x - o.b.left) * k) / p}px, ${(c.y - o.b.top - (o.y - o.b.top) * k) / p}px) scale(${k})` } };
}
/* image plus large que l'écran : pendant le mouvement on la dessine en entier, côtés cachés compris, sinon deux bandes vides apparaissent à gauche et à droite */
function imageEntiere(im, taille) {
  const bw = im.offsetWidth, w = taille.nw * Math.max(bw / taille.nw, im.offsetHeight / taille.nh), x = parseFloat(getComputedStyle(im).objectPosition) / 100, st = im.style;
  if (w < bw + 1) return () => {};
  const av = [st.width, st.maxWidth, st.marginLeft]; st.width = w + 'px'; st.maxWidth = 'none'; st.marginLeft = (bw - w) * x + 'px';
  return () => { [st.width, st.maxWidth, st.marginLeft] = av; };
}
/* s : la page quittée ; nv : la nouvelle ; c : la place de l'icône au moment de partir */
function continuerVie(s, nv, c, retourArr, doigt) { /* doigt : le mouvement suit le doigt (retour au doigt), à vitesse constante ; renvoie de quoi tout remettre en place */
  const doux = 'cubic-bezier(.32,.72,0,1)', D = 640, H = defile.clientHeight, vie = retourArr ? s : nv, acc = retourArr ? nv : s;
  const imV = $('.vq-im img', vie), imA = $('.heros2-imgs img.on:not(.heros2-ancien)', acc), vq = $('.vq', vie), feuille = $('.vq-feuille', vie), hero = $('.heros2', acc);
  vq.style.boxShadow = '0 320px 0 var(--nuit)'; /* la nuit continue sous l'image : son bord reste caché derrière la feuille */
  vq.classList.add('vq-mouv'); [imV, imA].forEach(x => x.classList.add('im-mouv')); /* bords bas de l'image adoucis pendant le trajet */
  const remettre = [imV, imA].map(x => imageEntiere(x, c));
  const nettoyer = () => { vq.style.boxShadow = ''; vq.classList.remove('vq-mouv'); [imV, imA].forEach(x => x.classList.remove('im-mouv')); remettre.forEach(f => f()); if (defile.firstElementChild === nv) defile.style.backgroundColor = ''; };
  const fini = () => { s.remove(); nettoyer(); }, trajet = doigt ? 'linear' : doux;
  const repos = { transformOrigin: '0 0', transform: 'none' }, fige = { duration: D, easing: trajet, fill: 'both' };
  const blocs = [...hero.parentElement.children].filter(x => x !== hero), textes = $$('.heros2-texte, .heros2-points', hero);
  /* les deux images suivent le même trajet, l'une sur l'autre : le fondu entre les deux ne se voit pas */
  const qui = retourArr ? imV : imA, vient = retourArr ? imA : imV, arrive = imageVers(vient, c), part = imageVers(qui, c), va = imageVers(qui, arrive.o);
  vient.animate([arrive.de, repos], { duration: D, easing: trajet });
  qui.animate([part.de, va.de], fige);
  if (retourArr) {
    s.style.zIndex = 5; /* la feuille descend devant l'accueil, sous la barre du haut et le menu */
    vq.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, delay: 140, easing: 'ease-in-out', fill: 'both' });
    $('.vq-tx', vie).animate([{ opacity: 0, offset: 1 }], { duration: 180, easing: 'ease-out', fill: 'forwards' });
    const haut = (feuille.getBoundingClientRect().top - defile.getBoundingClientRect().top) * feuille.offsetWidth / (feuille.getBoundingClientRect().width || 1); /* page déjà descendue : la feuille part de plus haut */
    const va2 = feuille.animate([{ transform: 'none' }, { transform: `translateY(${doigt ? H - haut + 40 : Math.max(H, H - haut + 40)}px)` }], { duration: D, easing: doigt ? 'linear' : 'cubic-bezier(.45,.05,.25,1)', fill: 'forwards' }); if (!doigt) va2.onfinish = fini;
    textes.forEach(x => x.animate([{ opacity: 0, offset: 0 }], { duration: 340, delay: 300, easing: 'ease-out', fill: 'backwards' }));
    blocs.forEach(x => x.animate([{ opacity: 0, transform: 'translateY(90px)', offset: 0 }], { duration: 480, delay: 120, easing: doux, fill: 'backwards' }));
    return nettoyer;
  }
  defile.style.backgroundColor = 'transparent'; /* l'accueil reste visible dessous pendant le mouvement */
  textes.forEach(x => x.animate([{ opacity: 0, offset: 1 }], { duration: 180, easing: 'ease-out', fill: 'forwards' }));
  const flou = $('.heros2-imgs', hero); if (flou.style.filter) flou.animate([{ filter: 'blur(0px)', offset: 1 }], { duration: 300, fill: 'forwards' });
  blocs.forEach(x => x.animate([{ opacity: 0, transform: 'translateY(140px)', offset: 1 }], { duration: 340, easing: 'cubic-bezier(.45,.05,.55,1)', fill: 'forwards' }));
  vq.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, delay: 60, easing: 'ease-in-out', fill: 'backwards' });
  [...$('.vq-tx', vie).children].forEach((x, i) => x.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 220 + i * 45, easing: doux, fill: 'backwards' }));
  feuille.animate([{ transform: `translateY(${Math.max(120, H - feuille.offsetTop + 40)}px)` }, { transform: 'none' }], { duration: D, easing: doux, fill: 'backwards' }).onfinish = fini;
}
function rendre(nouvellePage) {
  if (EC.l) queueMicrotask(majEcoute);
  /* une page encore en train de s'effacer (retour très rapide) : retirée tout de suite, sinon la nouvelle carte se dessinerait dans l'ancienne */
  if (nouvellePage) { $$('.page-sortie, .zoom-ombre').forEach(x => x.remove()); defile.style.backgroundColor = ''; }
  if (nouvellePage) { document.documentElement.classList.remove('bib-cache', 'bib-cherche-on', 'haut-cache'); $('#bc-voile')?.remove(); }
  if (etat.fondBible !== 'auto' || document.documentElement.hasAttribute('data-creme')) appliquerTheme();
  const P = PAGES[route.nom];
  const y = defile.scrollTop;
  if (nouvellePage) { fermerFeuille(); fermerRadioPop(); $$('.voile-modal').forEach(m => m.remove()); }
  app.classList.toggle('sombre-force', !!P.sombre);
  const quittee = $('#haut').dataset.page; barreHaut(P); barreOnglets(ongletIci()); $('#haut').dataset.page = route.nom;
  const versBouton = nouvellePage && !etat.avance && !etat.parOnglet && quittee === 'livres' && route.nom === 'bible'; /* retour des livres à la lecture : la page se replie dans le bouton d'où elle est sortie */

  defile.style.overflowY = P.plein ? 'hidden' : '';
  defile.style.paddingBottom = P.plein ? '0' : '';
  /* changement d'onglet sur la carte : pas de fondu de page, seule la pastille glisse */
  const fondu = nouvellePage && !etat.sansFondu; etat.sansFondu = false; let sortie = null;
  /* chapitre suivant ou précédent : le texte lu part en fondu d'un côté, le nouveau arrive en fondu de l'autre ; la barre du haut ne bouge pas */
  const glisse = nouvellePage && route.nom === 'bible' && etat.chapGlisse && Date.now() - etat.chapGlisse.t < 900 ? etat.chapGlisse.sens : 0; if (nouvellePage) etat.chapGlisse = null;
  /* même héros sur la page quittée et sur la nouvelle : voir continuerHeros */
  const continu = fondu && !etat.parOnglet && !!$('.iph', defile) && !matchMedia('(prefers-reduced-motion: reduce)').matches && (quittee === 'prieres' && route.nom === 'priez' && etat.avance || quittee === 'priez' && route.nom === 'prieres' && !etat.avance);
  /* « Lire la vie » dans le héros, et le retour vers ce même saint : voir continuerVie */
  const hv = etat.herosVie, vqAv = $('.vq', defile), hAv = $('.heros2', defile), animVie = fondu && hv && !etat.parOnglet && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vieAller = animVie && etat.avance && !!hAv && route.nom === 'saint' && route.p === hv.id && Date.now() - hv.t < 1500;
  const vieRetour = animVie && !etat.avance && !!vqAv && vqAv.dataset.saint === hv.id && route.nom === 'aujourdhui' && (positions['#aujourdhui'] || 0) < 300;
  const imVie = vieAller ? $('.heros2-imgs img.on:not(.heros2-ancien)', hAv) : vieRetour ? $('.vq-im img', vqAv) : null, cadreVie = imVie && cadreImage(imVie); /* mesuré avant de toucher à la page */
  let pageCont = null, pageVie = null; if (continu || cadreVie) etat.zoom = null;
  /* retour des intentions : la page des prières se rouvre tout en haut, sinon le bouton « Voir les intentions » restait à moitié effacé */
  if (continu && !etat.avance && positions['#prieres'] < 80) positions['#prieres'] = 0;
  if (fondu && defile.firstElementChild && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    /* l'ancienne page s'efface en fondu pendant que la nouvelle arrive */
    const ancienne = defile.firstElementChild, s = document.createElement('div');
    s.className = 'page-sortie'; ancienne.style.animation = 'none'; ancienne.style.transform = `translateY(${-y}px)`;
    const colle = $('.iph', ancienne); if (colle) { colle.style.position = 'relative'; colle.style.top = y + 'px'; } /* héros resté en haut de l'écran malgré le défilement */
    if (vieRetour && cadreVie) { vqAv.style.position = 'relative'; vqAv.style.top = y + 'px'; ancienne.style.background = 'none'; }
    const zoomOk = etat.zoom && Date.now() - etat.zoom.t < 900;
    s.appendChild(ancienne); if (zoomOk || vieAller && cadreVie) defile.before(s); else defile.after(s); /* zoom : l'ancienne page reste dessous, la nouvelle s'ouvre par-dessus */
    if (continu) pageCont = s;
    else if (cadreVie) pageVie = s;
    else if (zoomOk) { /* profondeur : la page quittée recule un peu et s'assombrit sous la nouvelle */
      s.style.transformOrigin = '50% 45%';
      s.animate([{ transform: 'scale(1)', filter: 'brightness(1)', borderRadius: '0px' }, { transform: 'scale(.9)', filter: 'brightness(.5)', borderRadius: '34px' }], { duration: 620, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'forwards' }).onfinish = () => s.remove();
    } else if (versBouton || (etat.vue && etat.vue.fiche && !etat.parOnglet)) sortie = s; /* retour vers la fiche de la carte : la page se referme dans son image (plus bas) */
    else if (glisse) { $$('.bib-barre', s).forEach(b => { b.style.visibility = 'hidden'; });
      s.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-34 * glisse}%)` }], { duration: 300, easing: 'cubic-bezier(.4,0,.7,.6)', fill: 'forwards' }).onfinish = () => s.remove();
    } else s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' }).onfinish = () => s.remove();
  }
  /* nouvelle page : tout est remplacé. Même page redessinée (nouvelles données, réglage, jour…) :
     on garde les blocs identiques et seuls ceux qui ont changé sont remplacés, en fondu */
  const nv = document.createElement('div');
  nv.className = `page${P.cinema ? ' page-videos' : ''}`; if (P.plein) nv.style.height = '100%';
  { const t = teinteDe(route), h = document.documentElement; if (t) h.dataset.livre = t; else delete h.dataset.livre; if (t && route.nom !== 'bible') h.dataset.fond = route.nom === 'livres' || (route.nom === 'ancien' && ANC.synopses[route.p]) ? 'livres' : ''; else delete h.dataset.fond; }
  /* les douze premières images tout de suite ; les suivantes quand on s'en approche */
  { let n = 0; nv.innerHTML = P.rendre(route.p).replace(/<img (?![^>]*loading=)/g, m => ++n > 12 ? m + 'loading="lazy" ' : m); }
  const fixes = $$('[data-fixe]', nv), fondsNv = $$('[data-fond]', nv);
  fixes.forEach(x => x.remove()); fondsNv.forEach(x => x.remove());
  const copie = nv.cloneNode(true);
  if (!(!nouvellePage && !P.plein && blocsEnFondu(copie))) {
    const zoom = fondu && etat.zoom && Date.now() - etat.zoom.t < 900 ? etat.zoom : null; etat.zoom = null;
    const retourArr = nouvellePage && !etat.avance; /* retour en arrière : la page d'avant est déjà là, seule la page quittée s'efface par-dessus */
    if (glisse && !matchMedia('(prefers-reduced-motion: reduce)').matches) [...nv.children].filter(x => !x.matches('.bib-barre')).forEach(x => x.animate([{ opacity: 0, transform: `translateX(${34 * glisse}%)` }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 220, easing: 'cubic-bezier(.16,.84,.3,1)', fill: 'backwards' }));
    else if (fondu && !zoom && !retourArr && !continu && !cadreVie) nv.classList.add('entre');
    etat.herosRetour = retourArr && route.nom === 'aujourdhui';
    nv._zoom = zoom;
    defile.innerHTML = ''; defile.appendChild(nv); RENDU.pr = copie; RENDU.map = new WeakMap(); lierRendu(copie, nv);
  }
  const sc = $('#surcouche'); sc.innerHTML = '';
  fixes.forEach(x => sc.appendChild(x));
  /* fonds de page qui restent immobiles pendant le défilement (derrière les blocs) */
  let fp = $('#fond-page'); if (!fp) { fp = document.createElement('div'); fp.id = 'fond-page'; defile.before(fp); }
  /* même fond qu'avant (ex. : changement de jour dans le calendrier) : on garde l'ancien, sans le recharger ni le refaire apparaître */
  const nvFonds = fondsNv, cle = x => x.getAttribute('src') + '|' + x.className;
  if (!nouvellePage && nvFonds.length && nvFonds.map(cle).join() === $$('[data-fond]', fp).map(cle).join()) nvFonds.forEach(x => x.remove());
  else {
    fp.innerHTML = ''; nvFonds.forEach(x => fp.appendChild(x));
    /* copie très floutée du fond : elle apparaît peu à peu quand on descend vers les blocs du bas */
    nvFonds.forEach(x => { const c = x.cloneNode(); c.removeAttribute('data-fond'); c.classList.add('fond-flou'); fp.appendChild(c); });
    flouFond();
  }
  if (P.apres) P.apres(route.p);
  if (nouvellePage) { herosTic(); } /* héros : prêt tout de suite (au retour, le même saint sans attendre) */
  radioMaj(); chargementImages(defile);
  if (etat.vue) { rendreChamps(etat.vue); rendreVue(etat.vue); }
  if (pageCont) continuerHeros(pageCont, defile.firstElementChild, quittee === 'priez');
  if (sortie) refermerDans(sortie, versBouton ? $('#defile .bib-ref-btn') : $('#fiche-epingle .fc-i'));
  if (nouvellePage) { etat.noPage = (etat.noPage || 0) + 1; etat.restaure = false; }
  if (nouvellePage && !etat.avance && positions[location.hash || '#aujourdhui']) {
    /* retour en arrière : même endroit qu'avant (on attend que la page soit posée) */
    const cible = positions[location.hash || '#aujourdhui']; etat.restaure = true;
    defile.scrollTop = cible;
    const no = etat.noPage, la = () => etat.noPage === no; /* une autre page a pu s'ouvrir entre-temps : ne pas la déplacer */
    requestAnimationFrame(() => { if (la()) defile.scrollTop = cible; setTimeout(() => { if (!la()) return; if (defile.scrollTop < cible - 2) defile.scrollTop = cible; etat.restaure = false; }, 120); });
  } else defile.scrollTop = nouvellePage ? 0 : y;
  if (nouvellePage) etat.avance = false;
  if (pageVie) { const imA = $('.heros2-imgs img.on', defile);
    if (vieRetour) herosDefilement();
    if (vieRetour && (!imA || imA.getAttribute('src') !== imVie.getAttribute('src'))) pageVie.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' }).onfinish = () => pageVie.remove(); /* le héros montre un autre saint : simple fondu */
    else continuerVie(pageVie, defile.firstElementChild, cadreVie, vieRetour); }
  /* la nouvelle page sort du bloc touché et s'agrandit jusqu'à remplir l'écran (comme les apps iOS) */
  const pz = defile.firstElementChild; if (pz && pz._zoom) { const z = pz._zoom; pz._zoom = null;
    const b = pz.getBoundingClientRect(), d = defile.getBoundingClientRect();
    const k = pz.offsetWidth / (b.width || 1); /* écran réduit (aperçu) : mesures ramenées à la taille réelle */
    const T = Math.max(0, z.r.top - b.top) * k, L = Math.max(0, z.r.left - b.left) * k, R = Math.max(0, b.right - z.r.right) * k, B = Math.max(0, b.bottom - z.r.bottom) * k;
    const Bfin = Math.max(0, b.bottom - d.bottom) * k; /* au repos : seul l'écran visible compte */
    const fondAvant = pz.style.background; if (!getComputedStyle(pz).backgroundImage.includes('gradient') && getComputedStyle(pz).backgroundColor === 'rgba(0, 0, 0, 0)') pz.style.background = 'var(--fond)'; /* opaque pendant le zoom */
    defile.style.backgroundColor = 'transparent'; /* sinon la couleur des pages de livres cacherait la page quittée, restée dessous */
    const fin = () => { pz.style.clipPath = ''; pz.style.background = fondAvant; if (defile.firstElementChild === pz || !defile.firstElementChild) defile.style.backgroundColor = ''; };
    /* la page entière grandit depuis le bloc (son contenu est réduit puis s'agrandit), coins arrondis, ombre portée */
    const ry = Math.max(z.rayon, 22), N = 24, DUREE = 620, im = [], om = [];
    const PH = b.height * k, dw = d.width * k, dh = d.height * k, rw = z.r.width * k, rh = z.r.height * k;
    const tx = (z.r.left - b.left) * k, ty = (z.r.top - b.top) * k, s0 = rw / dw;
    const pr = defile.parentElement.getBoundingClientRect(), ox = (d.left - pr.left) * k, oy = (d.top - pr.top) * k;
    const ombre = document.createElement('div'); ombre.className = 'zoom-ombre' + (z.bouton ? ' zoom-bouton' : ''); defile.before(ombre);
    pz.style.transformOrigin = '0 0'; pz.style.willChange = 'transform, clip-path';
    for (let i = 0; i <= N; i++) { const t = i / N, e = z.bouton ? 1 - Math.pow(1 - Math.pow(t, 1.35), 3.2) : 1 - Math.pow(1 - t, 4); /* rapide puis très doux à l'arrivée ; depuis un bouton, départ plus doux pour qu'on le voie s'ouvrir */
      const sc = s0 + (1 - s0) * e, X = tx * (1 - e), Y = ty * (1 - e), H = rh + (dh - rh) * e, W = dw * sc;
      const r = t < .88 ? ry + 16 * e : (ry + 16) * (1 - (t - .88) / .12);
      im.push({ transform: `translate(${X}px, ${Y}px) scale(${sc})`, clipPath: `inset(0px 0px ${Math.max(0, PH - H / sc)}px 0px round ${r / sc}px)`, opacity: z.bouton ? Math.min(1, t / .16) : 1 });
      om.push({ left: ox + X + 'px', top: oy + Y + 'px', width: W + 'px', height: H + 'px', borderRadius: r + 'px', opacity: t < .82 ? 1 : (1 - t) / .18 });
    }
    const fin2 = () => { fin(); pz.style.transform = ''; pz.style.transformOrigin = ''; pz.style.willChange = ''; };
    const an = pz.animate(im, { duration: DUREE, easing: 'linear' }); an.onfinish = fin2; an.oncancel = fin2;
    ombre.animate(om, { duration: DUREE, easing: 'linear', fill: 'forwards' }).onfinish = () => ombre.remove();
  }
  majVoile(); livresDefilement(); iphDefilement();
  if (window.dxEcran) window.dxEcran(route.nom, route.p);
  glisserSegCarte();
}
/* Sélecteurs à pastille (.seg, .seg2) : la pastille glisse de l'ancien choix vers le nouveau, comme sur la Carte.
   On retient la dernière position de chaque sélecteur (par ses libellés), même si la page est redessinée. */
const segPos = new Map(); let segPrevu = false;
function glisserSegs() {
  segPrevu = false;
  const doux = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.seg:not(.seg-carte), .seg2').forEach(s => {
    const b = s.querySelector('button[aria-pressed="true"]'); if (!b || !s.offsetWidth) return;
    s.classList.add('seg-anim');
    let p = s.querySelector(':scope > .seg-ind'); if (!p) { p = document.createElement('i'); p.className = 'seg-ind'; s.prepend(p); }
    const cle = [...s.querySelectorAll('button')].map(x => x.textContent.trim()).join('|');
    const fin = { x: b.offsetLeft, w: b.offsetWidth }, avant = segPos.get(cle), deja = p.dataset.x;
    const poser = (q, anim) => { p.style.transition = anim ? 'transform .42s cubic-bezier(.3,1.25,.4,1), width .42s cubic-bezier(.3,1.25,.4,1)' : 'none'; p.style.transform = `translateX(${q.x}px)`; p.style.width = q.w + 'px'; p.dataset.x = q.x + ',' + q.w; };
    if (deja === fin.x + ',' + fin.w) return;
    const depart = deja ? { x: +deja.split(',')[0], w: +deja.split(',')[1] } : avant;
    if (doux && depart && (depart.x !== fin.x || depart.w !== fin.w)) { poser(depart, false); void p.offsetWidth; poser(fin, true); }
    else poser(fin, false);
    segPos.set(cle, fin);
  });
}
new MutationObserver(() => { if (!segPrevu) { segPrevu = true; queueMicrotask(glisserSegs); } })
  .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed'] });
/* Carte : la pastille grise de l'onglet choisi glisse de l'ancien onglet vers le nouveau */
let segCarteAvant = null;
function glisserSegCarte() {
  const s = document.querySelector('#surcouche .seg-carte, #defile .seg-carte') || document.querySelector('.seg-carte'); if (!s) return;
  const b = s.querySelector('button[aria-pressed="true"]'); if (!b) return;
  let p = s.querySelector('.seg-ind'); if (!p) { p = document.createElement('i'); p.className = 'seg-ind'; s.prepend(p); }
  const fin = { x: b.offsetLeft, w: b.offsetWidth };
  const poser = (q, anim) => { p.style.transition = anim ? 'transform .42s cubic-bezier(.3,1.25,.4,1), width .42s cubic-bezier(.3,1.25,.4,1)' : 'none'; p.style.transform = `translateX(${q.x}px)`; p.style.width = q.w + 'px'; };
  if (segCarteAvant && (segCarteAvant.x !== fin.x || segCarteAvant.w !== fin.w) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    poser(segCarteAvant, false); void p.offsetWidth; requestAnimationFrame(() => poser(fin, true));
  } else poser(fin, false);
  segCarteAvant = fin;
}
appliquerTheme(); appliquerLangue();
route = lireHash();
rendre(true);
/* ---------- visite guidée : douze étapes en cinq parties. Un projecteur éclaire une zone, une bulle l'explique ;
   aux étapes avec « geste », la personne touche vraiment l'app (le projecteur laisse passer le doigt), puis « apres » dit ce qui vient de se passer.
   geste : [ce qu'il faut faire, sélecteur du bouton à toucher, attente avant la suite] ; une étape dont la zone n'existe pas (bloc retiré de l'accueil) est sautée ---------- */
const jean1Tuto = v => () => { surJean1(); etat.verset = v; rendre(); };
const TUTO = [
  { c: true, t: 'Bienvenue dans', it: 'Doxologie', p: 'Cinq pages à découvrir en douze étapes. Parfois, ce sera à vous de faire le geste.' },
  { g: 'Accueil', s: '.heros2', t: 'Le saint du jour', p: 'Glissez l’image pour voir les autres saints fêtés aujourd’hui.', geste: ['Touchez « Lire la vie »', '.heros2 [data-go]', 800],
    apres: { t: 'Sa vie', p: 'Chaque saint a sa page, avec son icône et le récit de sa vie.' } },
  { g: 'Accueil', s: ['[data-act="ton"]', '[data-act="jeune"]'], t: 'Le jour dans l’Église', p: 'Le ton de la semaine et le jeûne en cours : touchez-les pour en savoir plus. La prochaine fête est annoncée un peu plus bas.' },
  { g: 'Accueil', s: '.sec-verset', t: 'Le verset du jour', p: 'Une parole pour chaque jour, à copier ou à partager en image. Certains jours, il ouvre une méditation du Prologue d’Ohrid.' },
  { g: 'Accueil', s: '[data-act="perso-accueil"]', t: 'Votre accueil', p: 'Prière, radio, lectures, vidéos : choisissez vos blocs et leur ordre. Pour rechercher, tirez la page vers le bas.' },
  { g: 'Bible', page: 'bible', pre: jean1Tuto(null), s: '.bib-ref-btn', t: 'Livres et chapitres', p: 'Toute la Bible est ici. Chaque livre s’ouvre sur une icône et une introduction.' },
  { g: 'Bible', page: 'bible', pre: jean1Tuto(null), s: '.verset[data-act="verset-0"]', t: 'Choisir un verset', p: 'Chaque verset peut être gardé, annoté ou partagé.', geste: ['Touchez ce verset', '.verset[data-act="verset-0"]', 500],
    apres: { s: '.bib-sel', t: 'Vos outils', p: 'Une couleur pour surligner, un signet, une note, ou une image à partager.' } },
  { g: 'Bible', page: 'bible', pre: jean1Tuto(0), s: '[data-act="commentaires"]', t: 'Les commentaires des Pères', p: 'Pour le verset choisi, lisez ce qu’en disent saint Cyrille, saint Jean Chrysostome et les autres Pères.' },
  { g: 'Explorer', page: 'carte', pre: () => { if (etat.tiroirPlie) { etat.tiroirPlie = false; $('.carte-tiroir')?.classList.remove('plie'); } }, s: '.ti-onglets', t: 'Trois cartes en une', p: 'Les églises, les lieux de la vie des saints et les reliques à vénérer.', geste: ['Changez de carte', '.ti-onglets [data-act^="mode-"]', 700],
    apres: { s: '.ti-onglets', t: 'Près de chez vous', p: 'Touchez un repère sur la carte : sa fiche s’ouvre, avec l’itinéraire pour s’y rendre.' } },
  { g: 'Explorer', page: 'carte', s: '[data-act="journal"]', t: 'Vos pèlerinages', p: 'Dans le journal, créez votre pèlerinage, suivez ses étapes et gardez vos photos. Devant une relique, récoltez son badge.' },
  { g: 'Calendrier', page: 'calendrier', s: '.cal-grille', t: 'L’année de l’Église', p: 'Les fêtes, les carêmes et les jours de jeûne se lisent d’un coup d’œil.', geste: ['Touchez un jour', '[data-act^="jourcal-"]', 500],
    apres: { s: '.cal-fiche', t: 'Le jour choisi', p: 'Sa fête, son jeûne et son saint. Les carêmes à venir sont plus bas dans la page.' } },
  { g: 'Prières', page: 'prieres', s: '.pr-heure', t: 'Les prières du moment', p: 'Celles du matin ou du soir, selon l’heure. En dessous : à table, et les prières les plus courantes.' },
  { g: 'Prières', page: 'priez', pre: () => { if (dpFiltre !== 'toutes') { dpFiltre = 'toutes'; majDemandes(); } }, s: () => $('#dp-liste .dp-mains[aria-pressed="false"]') || $('#dp-liste .dp-mains'), t: 'Priez les uns pour les autres', p: 'Lisez une demande, priez, puis faites-le savoir.', geste: ['Touchez les mains jointes', '.dp-mains', 500],
    apres: { s: '.dp-plus', t: 'À votre tour', p: 'Demandez une prière pour un proche, vivant ou défunt.' } },
  { c: true, fin: true, t: 'À vous de', it: 'jouer', p: 'Vous pourrez revoir cette visite à tout moment dans les réglages.' }
];
const TUTO_PARTIES = [...new Set(TUTO.map(e => e.g).filter(Boolean))];
let tutoI = 0, tutoTrou = null, tutoAnim = 0, tutoNo = 0, tutoLieu = null; /* tutoNo : numéro de l'étape affichée, pour ignorer une étape dépassée ; tutoLieu : chapitre que la personne lisait avant */
/* voile sombre percé d'un trou arrondi (le trou glisse d'une zone à l'autre) */
function voileTuto(cible) {
  const t = $('#tuto'); if (!t) return;
  const p = $('.tuto-voile path', t), W = t.offsetWidth, H = t.offsetHeight;
  const dessin = q => { const [x, y, w, h, r] = q, rr = Math.max(0, Math.min(r, w / 2, h / 2));
    p.setAttribute('d', `M0 0H${W}V${H}H0Z` + (w > 0 ? `M${x + rr} ${y}H${x + w - rr}A${rr} ${rr} 0 0 1 ${x + w} ${y + rr}V${y + h - rr}A${rr} ${rr} 0 0 1 ${x + w - rr} ${y + h}H${x + rr}A${rr} ${rr} 0 0 1 ${x} ${y + h - rr}V${y + rr}A${rr} ${rr} 0 0 1 ${x + rr} ${y}Z` : '')); };
  const de = tutoTrou || [cible[0] + cible[2] / 2, cible[1] + cible[3] / 2, 0, 0, 0];
  cancelAnimationFrame(tutoAnim); tutoTrou = cible;
  if (reduced) return dessin(cible);
  const t0 = performance.now(), D = 450, ease = k => 1 - Math.pow(1 - k, 3);
  const pas = now => { const k = Math.min(1, (now - t0) / D), e = ease(k); dessin(de.map((v, i) => v + (cible[i] - v) * e)); if (k < 1) tutoAnim = requestAnimationFrame(pas); };
  tutoAnim = requestAnimationFrame(pas);
}
function lancerTuto() {
  fermerFeuille(); $('#tuto')?.remove(); tutoLieu = [...etat.lieu];
  const go = () => {
    defile.scrollTo({ top: 0 });
    const t = document.createElement('div'); t.id = 'tuto';
    t.innerHTML = `<svg class="tuto-voile" aria-hidden="true"><path fill-rule="evenodd"/></svg><div class="tuto-spot"></div><div class="tuto-carte" role="dialog" aria-live="polite"></div>`; tutoTrou = null;
    t.classList.add('naissant'); app.appendChild(t); document.documentElement.classList.add('tuto-on'); tutoI = 0; etapeTuto();
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.remove('naissant')));
    t.addEventListener('click', e => {
      const b = e.target.closest('[data-tuto]'); if (!b) return;
      const a = b.dataset.tuto;
      if (a === 'fin') return finTuto();
      if (a.startsWith('partie-')) { tutoI = TUTO.findIndex(x => x.g === TUTO_PARTIES[+a.slice(7)]); return etapeTuto(); }
      const pas = a === 'suiv' ? 1 : -1; tutoI = Math.max(0, tutoI + pas); etapeTuto(false, pas);
    });
  };
  if (route.nom !== 'aujourdhui') { aller('aujourdhui'); setTimeout(go, 450); } else go();
}
function finTuto() {
  const fini = TUTO[tutoI].fin, t = $('#tuto'); tutoNo++;
  ecrire('tuto', true); document.documentElement.classList.remove('tuto-on'); if (IN.actif && route.nom === 'priez') { majDemandes(); chargerDemandes(); }
  if (tutoLieu) { etat.lieu = tutoLieu; ecrire('lieu', tutoLieu); tutoLieu = null; } /* la Bible se rouvre là où la personne lisait */
  etat.memOnglets = {}; etat.verset = null;
  if (fini && route.nom !== 'aujourdhui') aller('aujourdhui'); else if (route.nom === 'bible') rendre();
  if (!t) return;
  t.classList.remove('geste'); t.classList.add('sort'); setTimeout(() => t.remove(), 320);
}
/* geste de la visite : le bouton éclairé agit pour de vrai, puis la bulle raconte la suite */
document.addEventListener('click', e => {
  const E = TUTO[tutoI], t = $('#tuto.geste'); if (!t || !E.geste || t.contains(e.target) || !e.target.closest(E.geste[1])) return;
  const no = tutoNo; t.classList.remove('geste'); t.classList.add('bouge'); $('.tuto-carte', t).classList.add('cache');
  setTimeout(() => { if (no === tutoNo) etapeTuto(true); }, E.geste[2]);
}, true);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* attend que la page ait fini de défiler (sinon la zone éclairée serait mesurée trop tôt) */
function finDefil(cible) {
  /* on attend que la page soit arrivée à sa position (ou ne bouge plus), au plus 1,4 s */
  const max = defile.scrollHeight - defile.clientHeight, but = cible == null ? null : Math.max(0, Math.min(max, cible));
  const t0 = performance.now(); let avant = -1, calme = 0;
  return new Promise(ok => { const voir = () => {
    const y = defile.scrollTop, dt = performance.now() - t0; calme = Math.abs(y - avant) < 1 ? calme + 1 : 0; avant = y;
    if (but != null ? Math.abs(y - but) < 2 && calme >= 1 : calme >= 3 && dt > 200) return ok();
    if (dt > 1400) return ok();
    setTimeout(voir, 40); }; voir(); });
}
async function etapeTuto(fait = false, sens = 1) {
  const t = $('#tuto'); if (!t) return;
  const no = ++tutoNo, perime = () => no !== tutoNo || !t.isConnected;
  const E = TUTO[tutoI], Z = fait ? E.apres : E, spot = $('.tuto-spot', t), carte = $('.tuto-carte', t);
  const A = app.getBoundingClientRect();
  t.classList.remove('geste');
  /* la page suit la visite ; après un geste, on reste où il a mené */
  const pg = E.page || 'aujourdhui';
  if (!fait && route.nom !== pg) {
    t.classList.add('bouge'); carte.classList.add('cache');
    aller(pg); await new Promise(z => setTimeout(z, 800));
    if (perime()) return;
    if (pg === 'aujourdhui') defile.scrollTo({ top: 0 });
  }
  t.classList.toggle('sur-page', !!E.page);
  if (!fait && E.pre) { E.pre(); await new Promise(z => setTimeout(z, 160)); if (perime()) return; }
  let r = null, zone = null, elu = null;
  if (Z.s) {
    const els = (typeof Z.s === 'function' ? [Z.s()] : [].concat(Z.s).map(x => $(x))).filter(Boolean);
    if (!els.length && !fait) { tutoI += sens; return etapeTuto(false, sens); } /* zone absente : étape suivante (ou précédente) */
    if (els.length) {
      /* faire venir dans l'écran ce qui est plus bas dans la page */
      const b0 = els[0].getBoundingClientRect(), dedans = defile.contains(els[0]);
      const cible = !dedans ? (fait ? null : 0) : b0.top < A.top + 90 || b0.bottom > A.bottom - 200 ? Math.max(0, defile.scrollTop + b0.top - A.top - 120) : null;
      if (cible != null && Math.abs(defile.scrollTop - cible) > 10) {
        t.classList.add('bouge'); defile.scrollTo({ top: cible, behavior: reduced ? 'auto' : 'smooth' });
        await finDefil(cible); if (perime()) return;
      }
      if (dedans) elu = els[0];
      zone = () => { const R = els.map(e => e.getBoundingClientRect()); return { l: Math.max(8, Math.min(...R.map(x => x.left)) - A.left), t: Math.max(8, Math.min(...R.map(x => x.top)) - A.top), r: Math.min(A.width - 8, Math.max(...R.map(x => x.right)) - A.left), b: Math.min(A.height - 8, Math.max(...R.map(x => x.bottom)) - A.top) }; };
      r = zone();
    }
  }
  const marge = 6;
  const eclairer = () => {
    if (!r) { spot.style.opacity = 0; return voileTuto([A.width / 2, A.height / 2, 0, 0, 0]); }
    const h = r.b - r.t, rayon = Math.min(26, h / 2 + marge);
    Object.assign(spot.style, { left: r.l - marge + 'px', top: r.t - marge + 'px', width: r.r - r.l + marge * 2 + 'px', height: h + marge * 2 + 'px', borderRadius: rayon + 'px', opacity: 1 });
    voileTuto([r.l - marge, r.t - marge, r.r - r.l + marge * 2, h + marge * 2, rayon]);
  };
  eclairer();
  const geste = !fait && E.geste;
  t.classList.toggle('centre', !!E.c); t.classList.toggle('libre', !r && !E.c); t.classList.toggle('geste', !!geste);
  const k = TUTO_PARTIES.indexOf(E.g);
  /* les cinq parties : chacune se remplit à mesure ; toucher un nom y mène tout de suite */
  const parties = () => `<div class="tuto-parties">${TUTO_PARTIES.map((g, i) => { const l = TUTO.filter(x => x.g === g), f = i < k ? 1 : i > k ? 0 : (l.indexOf(E) + 1) / l.length;
    return `<button data-tuto="partie-${i}"${i === k ? ' aria-current="step"' : ''}><i><u style="width:${Math.round(f * 100)}%"></u></i><span>${g}</span></button>`; }).join('')}</div>`;
  carte.innerHTML = E.c
    ? `${E.fin ? `<span class="tuto-ok">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 30)}</span>` : '<img class="tuto-logo" src="v/logo-couleur.svg" alt="">'}
       <h2 class="titre2"><span class="l1">${E.t}</span><span class="l2">${E.it}</span></h2><p>${E.p}</p>
       ${E.fin ? `<button class="tuto-btn" data-tuto="fin">Commencer</button>` : `<button class="tuto-btn" data-tuto="suiv">Faire la visite</button><button class="tuto-passer" data-tuto="fin">Plus tard</button>`}`
    : `${parties()}<h3>${Z.t}</h3><p>${Z.p}</p>
       ${geste ? `<p class="tuto-geste">${sv('<path d="M9 11.5V5.2a1.7 1.700 0 0 1 3.400 0v5.300l4.700.9a2.200 2.200 0 0 1 1.800 2.500l-.6 3.900a3.400 3.400 0 0 1-3.400 2.900h-2.700a3.400 3.400 0 0 1-2.700-1.300l-3.900-5a1.600 1.600 0 0 1 2.400-2.100z"/>', 22)}<span>${geste[0]}</span></p>` : ''}
       <div class="tuto-bas"><button class="tuto-x" data-tuto="fin">Quitter</button><span>${tutoI > 1 ? `<button class="tuto-prec" data-tuto="prec" aria-label="Précédent">${sv('<path d="M15 6l-6 6 6 6"/>', 18)}</button>` : ''}<button class="tuto-btn${geste ? ' tuto-doux' : ''}" data-tuto="suiv">${TUTO[tutoI + 1].fin && !geste ? 'Terminer' : 'Suivant'}</button></span></div>`;
  /* la bulle se place au-dessous de la zone éclairée, sinon au-dessus, sinon en bas de l'écran */
  const placer = () => {
    if (E.c) return void (carte.style.top = carte.style.bottom = '');
    carte.style.top = carte.style.bottom = '';
    const H = A.height, h = carte.offsetHeight, dessous = r ? r.b + marge + 14 : H;
    if (dessous + h + 16 < H) carte.style.top = dessous + 'px';
    else if (r && r.t - marge - 14 - h > 50) carte.style.bottom = H - (r.t - marge - 14) + 'px';
    else {
      carte.style.bottom = '24px';
      /* petit écran : ne jamais cacher le bouton « Lire la vie » que la personne doit toucher */
      const b = geste && r && E.s === '.heros2' && [...document.querySelectorAll(geste[1])].map(x => x.getBoundingClientRect()).find(x => x.width), c = carte.getBoundingClientRect();
      if (b && b.bottom > c.top && b.top < c.bottom) { carte.style.bottom = ''; carte.style.top = '64px'; }
    }
  };
  placer();
  t.classList.remove('bouge'); carte.classList.remove('cache', 'entre'); void carte.offsetWidth; carte.classList.add('entre');
  /* si la page bouge encore (image qui arrive, défilement qui finit), la zone et la bulle suivent */
  if (zone) (async () => { let recale = false; for (let i = 0; i < 14; i++) {
    await new Promise(z => setTimeout(z, 200)); if (perime() || t.classList.contains('bouge')) return;
    const n = zone(); if (n.b - n.t > 4 && Math.abs(n.t - r.t) + Math.abs(n.b - r.b) + Math.abs(n.l - r.l) > 3) { r = n; eclairer(); placer(); }
    /* la page s'est allongée après coup : la zone est passée sous la barre du haut, on la ramène une fois */
    else if (elu && !recale && defile.scrollTop > 10) { const y = elu.getBoundingClientRect().top - A.top; if (y < 80) { recale = true; defile.scrollTo({ top: Math.max(0, defile.scrollTop + y - 120), behavior: reduced ? 'auto' : 'smooth' }); } }
  } })();
}

/* ---------- Didacticiels : « Bienvenue » (première ouverture) et « Nouveautés » (une fois par version), revus dans le style de l'app ---------- */
const NOUV_VERSION = '2026-11';
const onbIco = {
  livre: '<path d="M12 6.4C9.9 5 7.2 4.5 3.8 4.8v13.5c3.4-.3 6.1.2 8.2 1.6zM12 6.4c2.1-1.4 4.8-1.9 8.2-1.6v13.5c-3.4-.3-6.1.2-8.2 1.6z"/>',
  croix: '<path d="M12 3v18M7.5 7.5h9M8.5 15.5l7-2"/>',
  carte: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  lune: '<path d="M19 14.5A7.5 7.5 0 019.5 5a7.5 7.5 0 109.5 9.5z"/>',
  soleil: '<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
  plan: '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 14h3"/>',
  marque: '<path d="M7 3.5h10v17l-5-3.6-5 3.6z"/>',
  table: '<path d="M7 3.5v7a2.5 2.5 0 005 0v-7M9.5 3.5V21M16.5 21V3.5c-2 1-3 3.5-3 7h3"/>',
  coeur: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.3a4.3 4.3 0 017.5 2.5C19.5 15.4 12 20 12 20z"/>',
  saint: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/><path d="M8 4.2a6 6 0 018 0"/>',
  reliques: '<path d="M6 21V10l6-5 6 5v11M3.5 21h17M10 21v-4h4v4"/>',
  loupe: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  theme: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 000 16z" fill="currentColor"/>',
  cloche: '<path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 2h-15zM10 20.5a2 2 0 004 0"/>',
  video: '<rect x="3.5" y="6" width="17" height="12" rx="3"/><path d="M10.5 9.5v5l4.2-2.5z" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>'
};
const onbFl = sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 18);
const onbCoche = sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 14);
function onbOuvrir(html, cls, pret) {
  let o = $('#onb');
  const poser = () => {
    o.className = 'onb ' + (cls || '') + (o.dataset.vu ? ' on' : ''); o.setAttribute('role', 'dialog'); o.innerHTML = html;
    [...o.querySelectorAll('.onb-anim > *')].forEach((x, i) => x.style.setProperty('--i', i));
    if (!o.dataset.vu) requestAnimationFrame(() => requestAnimationFrame(() => { o.classList.add('on'); o.dataset.vu = 1; }));
    if (pret) pret(o);
  };
  /* changement d'étape : le contenu actuel s'efface en douceur, puis le suivant apparaît */
  if (o && o.dataset.vu && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (o.dataset.transit) return o;
    o.dataset.transit = 1; o.classList.add('onb-change');
    setTimeout(() => { delete o.dataset.transit; poser(); }, 300);
    return o;
  }
  if (!o) { o = document.createElement('div'); o.id = 'onb'; app.appendChild(o); }
  poser();
  return o;
}
function onbFermer(apres) { const o = $('#onb'); if (!o) return; o.classList.remove('on'); o.classList.add('sort'); setTimeout(() => { o.remove(); if (apres) apres(); }, 420); }

/* Bienvenue : accueil + 6 étapes (compte ou invité, confession, église, saint patron, calendrier, notifications) */
const BV = { k: 0, mode: '' };
const BV_N = 6;
const PATRONS_PROPOSES = [['Séraphim de Sarov', 'Saint Séraphim de Sarov', 'Moine · fêté le 2 janvier', 'v/m-seraphim.webp'], ['Nicolas de Myre', 'Saint Nicolas de Myre', 'Évêque · fêté le 6 décembre', 'v/m-nicolas.webp'], ['Geneviève', 'Sainte Geneviève de Paris', 'Vierge · fêtée le 3 janvier', 'v/g-genevieve.webp'], ['Martin de Tours', 'Saint Martin de Tours', 'Évêque · fêté le 11 novembre', 'v/g-martin.webp']];
function patronActuel() { return (etat.compte && etat.compte.patron) || lire('patron', ''); }
function bienvenue(k = 0, mode = '') {
  BV.k = k; BV.mode = mode;
  if (k === 0) return onbOuvrir(`<div class="onb-plein"><img class="onb-fond" src="v/bienvenue-martin.webp?2" alt="">
    <div class="onb-bas onb-anim"><img class="onb-logo" src="v/logo-couleur.svg" alt="">
      <h1 class="onb-t1">Bienvenue<em>sur Doxologie</em></h1>
      <p class="onb-p">Les saints du jour, les Écritures, les prières et nos vidéos : la foi orthodoxe au quotidien, en français.</p>
      <button class="onb-cta" data-onb="suite">Commencer${onbFl}</button>
      <button class="onb-lien" data-onb="fin">Plus tard</button></div></div>`, 'onb-bv');
  const opt = (v, t, st, val, img) => `<button class="onb-opt" data-onb-v="${esc(v)}" aria-pressed="${val === v}">${img === undefined ? '' : img ? `<img src="${img}" alt="">` : `<span class="onb-init">${esc(t.replace(/^(Saint|Sainte)\s+/, '')[0])}</span>`}<span><b>${esc(t)}</b>${st ? `<small>${esc(st)}</small>` : ''}</span><i class="onb-coche">${onbCoche}</i></button>`;
  /* étape 1 : créer un compte, se connecter, ou continuer en invité */
  const cpBoutons = `<div class="cp-boutons onb-cp">
      <button class="cp-btn cp-apple" data-onb="cp-apple">${ICO_APPLE}<span>Continuer avec Apple</span></button>
      <button class="cp-btn cp-google" data-onb="cp-google">${ICO_GOOGLE}<span>Continuer avec Google</span></button>
      <button class="cp-btn cp-mail" data-onb="cp-email">${sv('<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/>', 18)}<span>Continuer avec un e-mail</span></button></div>
    <p class="cp-deja">Déjà un compte ? <button data-onb="cp-connexion">Se connecter</button></p>`;
  const cx = mode === 'connexion';
  const cpForm = `<form class="cp-form onb-form" novalidate>
      ${cx ? '' : '<label class="cp-champ"><span>Prénom</span><input name="prenom" autocomplete="given-name" placeholder="Séraphim"></label>'}
      <label class="cp-champ"><span>E-mail</span><input name="email" type="email" autocomplete="email" inputmode="email" placeholder="nom@exemple.fr"></label>
      <label class="cp-champ"><span>Mot de passe</span><input name="mdp" type="password" autocomplete="${cx ? 'current-password' : 'new-password'}" placeholder="${cx ? '' : '8 caractères minimum'}"></label>
      <p class="cp-erreur" hidden></p>
      <button class="cp-btn cp-plein" type="submit"><span>${cx ? 'Se connecter' : 'Créer mon compte'}</span></button></form>
    <p class="cp-legal">Démo : aucune donnée n’est envoyée, le mot de passe n’est pas gardé.</p>`;
  const cpDeja = etat.compte ? `<div class="onb-connecte">${avatarCompte()}<span><b>${esc(etat.compte.prenom)}</b><small>${etat.compte.via === 'apple' ? 'Compte Apple' : etat.compte.via === 'google' ? 'Compte Google' : esc(etat.compte.email || 'Compte Doxologie')}</small></span><i class="onb-coche">${onbCoche}</i></div>` : '';
  const E = {
    1: mode ? [cx ? 'Bon' : 'Vos', cx ? 'retour' : 'informations', cx ? 'Retrouvez vos favoris, vos notes et vos réglages.' : 'Votre compte est gratuit. Il garde tout ce qui compte pour vous, d’un appareil à l’autre.', cpForm, '']
      : etat.compte ? ['Votre', 'compte', IN.actif ? 'Vous êtes connecté.' : 'Vous êtes connecté. Vos choix seront enregistrés sur votre compte.', cpDeja, '']
      : ['Votre', 'compte', IN.actif ? 'Gratuit. Le même compte marche sur doxologie.fr.' : 'Gratuit. Gardez vos saints, vos versets, vos notes et vos réglages d’un appareil à l’autre.', cpBoutons, ''],
    2: ['Votre', 'confession', 'Pour vous proposer les contenus les plus adaptés à votre chemin.',
      [['orthodoxe', 'Orthodoxe', 'Baptisé(e) dans l’Église orthodoxe'], ['catechumene', 'Catéchumène', 'En chemin vers le baptême'], ['observateur', 'Observateur', 'Je découvre l’orthodoxie']].map(([v, t, st]) => opt(v, t, st, lire('confession', ''))).join(''), ''],
    3: ['Votre', 'église', 'Retrouvez ses offices, ses horaires et ses annonces.',
      D.PAROISSES.map(p => opt(p.nom, p.nom, p.adresse.split(' · ')[0], etat.paroisse, p.image)).join(''), `<button class="onb-lien" data-onb-v="" data-onb-aucun>Je n’ai pas d’église</button>`],
    4: ['Votre', 'saint patron', 'Nous vous rappellerons le jour de sa fête et vous ferons découvrir sa vie.',
      PATRONS_PROPOSES.map(([v, t, st, im]) => opt(v, t, st, patronActuel(), im)).join(''), `<button class="onb-lien" data-onb-v="" data-onb-aucun>Je n’en ai pas</button>`],
    5: ['Votre', 'calendrier', 'Il fixe les dates des fêtes, des saints et des jeûnes.',
      [['revise', 'Julien révisé', 'Nouveau calendrier · Nativité le 25 décembre'], ['julien', 'Julien', 'Ancien calendrier · Nativité le 7 janvier']].map(([v, t, st]) => opt(v, t, st, etat.calendrier)).join(''),
      `<p class="onb-note">${sv(onbIco.info, 18)}<span>Pâques est fêtée le même jour dans les deux calendriers. Vous pourrez changer ce choix dans les Réglages.</span></p>`],
    6: ['Vos', 'notifications', 'Un rappel discret pour le verset et le saint du jour, les lectures et les prières, à l’heure que vous choisissez.',
      `<div class="onb-notifs"><div class="onb-notif"><img src="v/icones-app/icone-notif.png" alt=""><span><small>Doxologie · 6 h 00</small><b>Saint du jour</b>Découvrez la vie du saint fêté aujourd’hui.</span></div>
       <div class="onb-notif"><img src="v/icones-app/icone-notif.png" alt=""><span><small>Doxologie · 18 h 00</small><b>Prières du soir</b>« Que ma prière monte devant toi comme l’encens »</span></div></div>`, '']
  }[k];
  /* une image en tête de chaque étape, comme dans « Nouveautés » */
  const HERO = { 1: ['v/nicon-mosaique.webp', '50% 24%'], 2: ['v/fetes/theophanie.webp', '50% 30%'], 3: ['v/p-nevsky.webp', '50% 40%'], 4: ['v/irenee-grec.webp', '50% 22%'], 5: ['v/cal-coupole2.webp', '50% 45%'], 6: ['v/notre-pere.webp', '50% 30%'] }[k];
  const dernier = k === BV_N, invite = k === 1 && !mode && !etat.compte;
  onbOuvrir(`<div class="onb-page a-hero">
    <div class="onb-hero"><img src="${HERO[0]}" alt="" style="object-position:${HERO[1]}"></div>
    <div class="onb-tete">${k > 1 || mode ? `<button class="onb-retour" data-onb="retour" aria-label="Retour">${sv('<path d="M15 5l-7 7 7 7"/>', 20)}</button>` : '<span></span>'}<span class="onb-etape">Étape ${k} sur ${BV_N}</span>${k === 1 ? '<span></span>' : `<button class="onb-passer" data-onb="${dernier ? 'fin' : 'suite'}">Passer</button>`}</div>
    <div class="onb-barre"><i style="width:${(k - 1) * 100 / BV_N}%"></i></div>
    <div class="onb-anim onb-corps">
      <h1 class="onb-t">${E[0] ? E[0] + '<em>' + E[1] + '</em>' : E[1]}</h1>
      <p class="onb-p">${E[2]}</p>
      <div class="onb-choix">${E[3]}</div>${E[4]}
    </div>
    <div class="onb-pied">${dernier ? `<button class="onb-cta" data-onb="notifs">Activer les notifications</button><button class="onb-lien" data-onb="fin">Plus tard</button>`
      : invite ? `<button class="onb-cta onb-cta2" data-onb="invite">Continuer en invité</button><p class="onb-invite">Sans compte, vos réglages restent sur cet appareil. Vous pourrez en créer un à tout moment dans les Réglages.</p>`
      : mode ? '' : `<button class="onb-cta" data-onb="suite">Continuer${onbFl}</button>`}</div>
  </div>`, 'onb-bv', o => {
    const b = $('.onb-barre i', o); if (b && !mode) setTimeout(() => b.style.width = k * 100 / BV_N + '%', 120);
    const form = $('.onb-form', o);
    if (form) form.onsubmit = e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form)), err = $('.cp-erreur', o);
      const faute = !cx && !d.prenom.trim() ? 'Indiquez votre prénom.' : !/^\S+@\S+\.\S+$/.test(d.email) ? 'Cette adresse e-mail ne semble pas valide.' : (d.mdp || '').length < (cx ? 1 : 8) ? (cx ? 'Indiquez votre mot de passe.' : 'Le mot de passe doit faire au moins 8 caractères.') : '';
      if (faute) { err.textContent = faute; err.hidden = false; err.classList.remove('secoue'); void err.offsetWidth; err.classList.add('secoue'); return; }
      const pr = cx ? (d.email.split('@')[0].split(/[._-]/)[0] || 'Ami') : d.prenom.trim();
      bienvenueCompte({ prenom: pr[0].toUpperCase() + pr.slice(1), email: d.email.trim(), via: 'email' }, cx);
    };
  });
}
/* compte créé (ou retrouvé) pendant l'accueil : on garde le saint patron déjà choisi, puis on passe à l'étape suivante */
function bienvenueCompte(c, connexion) {
  etat.compte = { prenom: c.prenom, email: c.email, patron: lire('patron', ''), via: c.via }; ecrire('compte', etat.compte); barreHaut(PAGES[route.nom]);
  dire(connexion ? 'Bon retour, ' + c.prenom : 'Compte créé · bienvenue, ' + c.prenom);
  bienvenue(2);
}
function bienvenueChoix(v) {
  const k = BV.k;
  if (k === 2) ecrire('confession', v);
  if (k === 3) { etat.paroisse = v || null; ecrire('paroisse', etat.paroisse); }
  if (k === 4) { if (etat.compte) { etat.compte.patron = v; ecrire('compte', etat.compte); barreHaut(PAGES[route.nom]); } else ecrire('patron', v); }
  if (k === 5 && v) { etat.calendrier = v; ecrire('calendrier', v); }
}
function bienvenueFin() {
  ecrire('bienvenue', true); ecrire('nouv', NOUV_VERSION);   /* nouvel utilisateur : les nouveautés n'ont pas lieu d'être */
  onbFermer(() => { if (route.nom === 'aujourdhui') rendre(); if (!lire('tuto', false) && route.nom === 'aujourdhui') setTimeout(lancerTuto, 500); });
}

/* Nouveautés : 5 écrans qu'on fait glisser */
const NOUV = [
  { img: 'v/bienvenue-martin.webp?2', pos: '50% 3%', eb: 'Nouvelle version', t1: 'Doxologie', t2: 'se renouvelle', p: 'Une application repensée pour prier, lire et suivre l’année liturgique, chaque jour.',
    it: [['theme', 'Un nouveau visage', 'Plus claire, plus légère, avec les modes sombre et noir'], ['livre', 'La Bible repensée', 'Tous les livres, illustrés d’icônes'], ['saint', 'Les saints de nos terres', 'Leurs vies, leurs fêtes, leurs reliques']] },
  { img: 'v/jean-manuscrit.webp', pos: '50% 40%', eb: 'Lire', t1: 'La Bible', t2: 'repensée', p: 'Tous les livres, classés comme dans l’Église et illustrés d’icônes, dans un nouveau design.',
    it: [['marque', 'Reprendre où vous en étiez', 'Le chapitre en cours, toujours en haut'], ['croix', 'Grec, slavon, latin', 'Sous chaque verset, à côté du français'], ['coeur', 'Signets, notes, surlignage', 'Gardez les versets qui vous parlent']] },
  { img: 'v/notre-pere.webp', pos: '50% 35%', eb: 'Prier', t1: 'Prier', t2: 'au fil du jour', p: 'Une règle de prière simple, qui vous accompagne à chaque heure.',
    it: [['soleil', 'Matin et soir', 'La prière proposée à l’heure que vous choisissez'], ['table', 'À table', 'Avant et après le repas'], ['lune', 'Et bien d’autres', 'Pour la route, le Credo, le psaume 50…']] },
  { img: 'v/gaules-carte.webp', pos: '72% 24%', eb: 'Saints', t1: 'Les saints', t2: 'de nos terres', p: 'La collection des saints occidentaux, ceux qui ont prié sur notre sol.',
    it: [['saint', 'Leurs vies', 'Racontées simplement, à lire en quelques minutes'], ['plan', 'Leur fête au calendrier', 'Chaque jour, les saints fêtés par l’Église'], ['carte', 'Églises et reliques', 'Où les vénérer, près de chez vous']] },
  { img: 'v/david.webp', pos: '50% 18%', eb: 'Et aussi', t1: 'Encore plus', t2: 'simple', p: 'De petits gestes pour aller plus vite, partout dans l’application.',
    it: [['loupe', 'Tirez l’accueil vers le bas', 'La recherche s’ouvre en un instant'], ['cloche', 'Notifications à votre heure', 'Matin, soir, jeûnes et fêtes'], ['video', 'Radio et vidéos', 'Les chants et l’enseignement de l’Église']] }
];
function nouveautes() {
  const o = onbOuvrir(`<div class="onb-nv">
    <button class="onb-passer nv-passer" data-onb="nv-fin">Passer</button>
    <div class="nv-piste">${NOUV.map((n, i) => `<section class="nv-s" data-i="${i}">
      <div class="nv-img"><img src="${n.img}" alt="" style="object-position:${n.pos}"></div>
      <p class="nv-eb">${n.eb}</p><h1 class="onb-t">${n.t1}<em>${n.t2}</em></h1><p class="onb-p">${n.p}</p>
      <div class="nv-items">${n.it.map(([ic, t, st]) => `<div class="nv-it"><span class="nv-ic">${sv(onbIco[ic], 20)}</span><span><b>${t}</b><small>${st}</small></span></div>`).join('')}</div>
    </section>`).join('')}</div>
    <div class="nv-bas"><div class="nv-pts">${NOUV.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div><button class="onb-cta" data-onb="nv-suite">Suivant${onbFl}</button></div>
  </div>`, 'onb-nouv');
  const piste = $('.nv-piste', o), pts = $$('.nv-pts i', o), cta = $('[data-onb="nv-suite"]', o);
  const maj = () => { const i = Math.round(piste.scrollLeft / piste.clientWidth); pts.forEach((p, k) => p.classList.toggle('on', k === i)); cta.innerHTML = i === NOUV.length - 1 ? 'C’est parti' : 'Suivant' + onbFl; o.dataset.i = i; };
  piste.addEventListener('scroll', () => requestAnimationFrame(maj), { passive: true });
}
function nouveautesFin() { ecrire('nouv', NOUV_VERSION); onbFermer(); }

document.addEventListener('click', e => {
  const o = e.target.closest('#onb'); if (!o) return;
  const v = e.target.closest('[data-onb-v]');
  if (v) { $$('[data-onb-v]', o).forEach(b => b.setAttribute('aria-pressed', b === v && !v.hasAttribute('data-onb-aucun'))); bienvenueChoix(v.dataset.onbV); if (v.hasAttribute('data-onb-aucun')) setTimeout(() => bienvenue(Math.min(BV_N, BV.k + 1)), 180); return; }
  const b = e.target.closest('[data-onb]'); if (!b) return;
  const a = b.dataset.onb;
  if (a === 'suite') return BV.k >= BV_N ? bienvenueFin() : bienvenue(BV.k + 1);
  if (a === 'retour') return BV.mode ? bienvenue(1) : bienvenue(Math.max(1, BV.k - 1));
  if (a === 'invite') return bienvenue(2);
  if (IN.actif && a.startsWith('cp-')) return feuilleConnexionDp(null, a === 'cp-connexion' ? 'connexion' : 'creer');
  if (a === 'cp-email') return bienvenue(1, 'email');
  if (a === 'cp-connexion') return bienvenue(1, 'connexion');
  /* Apple et Google : dans l'app réelle, la feuille du système ; ici on simule un compte */
  if (a === 'cp-apple' || a === 'cp-google') return bienvenueCompte({ prenom: 'Séraphim', email: a === 'cp-apple' ? 'Masqué par Apple' : 'Compte Google', via: a.slice(3) });
  if (a === 'fin') return bienvenueFin();
  if (a === 'notifs') { ['matin', 'verset', 'soir', 'fetes', 'annonces'].forEach(k => etat.notifs[k] = true); ecrire('notifs', etat.notifs); dire('Notifications activées'); return bienvenueFin(); }
  if (a === 'nv-fin') return nouveautesFin();
  if (a === 'nv-suite') { const p = $('.nv-piste', o), i = Math.round(p.scrollLeft / p.clientWidth); if (i >= NOUV.length - 1) return nouveautesFin(); if (o.dataset.transit) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return p.scrollTo({ left: (i + 1) * p.clientWidth });
    o.dataset.transit = 1; o.classList.add('nv-fondu');
    setTimeout(() => {
      p.style.scrollSnapType = 'none'; p.scrollLeft = (i + 1) * p.clientWidth; p.style.scrollSnapType = '';
      const sec = $$('.nv-s', o)[i + 1]; sec?.classList.remove('nv-entre'); void sec?.offsetWidth; sec?.classList.add('nv-entre');
      o.classList.remove('nv-fondu'); delete o.dataset.transit;
    }, 320); }
});
/* à l'ouverture : « Bienvenue » la toute première fois, sinon « Nouveautés » une fois par version, quand le logo a fini son envol */
{
  let essais = 0;
  const att = setInterval(() => {
    const l = document.getElementById('lancement');
    if ((!l || l.classList.contains('part')) && !$('#fe') && !$('#onb') && route.nom === 'aujourdhui') {
      clearInterval(att);
      setTimeout(() => { if ($('#onb') || $('#tuto')) return; if (!lire('bienvenue', false)) bienvenue(0); else if (lire('nouv', '') !== NOUV_VERSION) nouveautes(); }, 900);
    }
    if (++essais > 60) clearInterval(att);
  }, 300);
}
/* première ouverture : la visite commence quand l'animation du logo est terminée */
if (!lire('tuto', false)) {
  let essais = 0;
  const attendre = setInterval(() => {
    const l = document.getElementById('lancement');
    if ((!l || getComputedStyle(l).opacity === '0' || l.style.display === 'none') && !$('#fe') && !$('#onb') && lire('bienvenue', false)) { clearInterval(attendre); if (route.nom === 'aujourdhui' && !$('#tuto')) setTimeout(lancerTuto, 500); }
    if (++essais > 60) clearInterval(attendre);
  }, 400);
}


/* ---------- pression : les blocs (cartes de l'accueil, des prières…) s'enfoncent un peu sous le doigt ---------- */
(() => {
  /* retour haptique : vibreur sur Android ; sur iPhone (iOS 18+), petit « tic » via un interrupteur caché */
  const sw = document.createElement('label'); sw.setAttribute('aria-hidden', 'true');
  sw.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none';
  sw.innerHTML = '<input type="checkbox" switch tabindex="-1">'; document.body.appendChild(sw);
  const tic = (ms = 8) => { try { if (navigator.vibrate) navigator.vibrate(ms); else sw.click(); } catch (e) {} };
  etat.tic = tic;
  /* retour haptique quand on active ou désactive un réglage (interrupteurs, choix des sélecteurs, menus déroulants, heure) */
  document.addEventListener('click', e => { if (e.target.closest('.inter, [role="switch"], .seg button, .seg [role="radio"]')) tic(); }, true);
  /* Bible, verset choisi : retour haptique pour copier, mettre en signet, écrire une note, partager */
  document.addEventListener('click', e => { if (e.target.closest('[data-act="copier-verset"], [data-act="signet"], [data-act="note"], [data-act="partager"], [data-act="partager-versets"], [data-act="vj-copier"], [data-act="vj-partager"], [data-act^="vieph-"], [data-act^="viesurl-"], [data-act="viecom"], [data-act="viecopier"]')) tic(); }, true);
  document.addEventListener('change', e => { if (e.target.matches('select, input[type="time"]')) tic(); }, true);
  let el = null, x0 = 0, y0 = 0, t0 = 0, anim = null;
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let k = .965;
  const enfoncer = b => { if (reduit) return; anim = b.animate([{ transform: 'scale(1)', filter: 'brightness(1)' }, { transform: `scale(${k})`, filter: 'brightness(.94)' }], { duration: 120, easing: 'ease-out', fill: 'forwards' }); };
  const relever = (b, a, k) => { if (!a) return; const d = Math.max(0, 110 - (performance.now() - t0));
    setTimeout(() => { a.cancel(); b.animate([{ transform: `scale(${k})`, filter: 'brightness(.94)' }, { transform: 'scale(1)', filter: 'brightness(1)' }], { duration: 380, easing: 'cubic-bezier(.2,1.6,.4,1)' }); }, d); };
  const lacher = () => { if (!el) return; relever(el, anim, k); el = null; anim = null; };
  /* Bible : tous les boutons (barre du haut, menu du verset, commentaires, fenêtres) s'enfoncent un peu, avec un petit retour haptique */
  const surBible = b => (PAGES[route.nom] || {}).onglet === 'bible' && b.closest('#defile, #surcouche, #fe');
  document.addEventListener('pointerdown', e => {
    let b = e.target.closest('button, a, [data-go]'); if (!b) return;
    /* accueil, saints en ronds : aucun rebond (consigne), seulement le petit retour haptique */
    if (b.matches('.st-saint')) { el = b; anim = null; x0 = e.clientX; y0 = e.clientY; return; }
    const bib = surBible(b), r = b.getBoundingClientRect(), petit = r.width < 90 || r.height < 56;
    /* toutes les icônes de l'app (compte, recherche, retour, fermer, onglets, flèches…) rebondissent aussi */
    const icone = b.matches('.ib, .fermer, .retour, .cal-nav, .bib-fl, .logo, .rond-couleur') || !!b.closest('#haut, #onglets, .bib-outils, .bib-bt');
    if (!bib && !icone && (!defile.contains(b) || b.closest('.cal-liste, .cal-cars, .cal-grille') || petit)) return;
    k = petit ? .9 : .965;
    el = b; x0 = e.clientX; y0 = e.clientY; t0 = performance.now(); enfoncer(b);
  }, { passive: true });
  document.addEventListener('pointermove', e => { if (el && Math.hypot(e.clientX - x0, e.clientY - y0) > 8) lacher(); }, { passive: true });
  document.addEventListener('pointerup', () => { if (el) tic(); lacher(); });
  document.addEventListener('pointercancel', lacher);
  document.addEventListener('scroll', lacher, { passive: true, capture: true });
})();

/* ---------- accueil : tirer la page vers le bas depuis le haut et tenir 0,5 s ouvre la recherche ----------
   pendant qu'on tire, la loupe descend au milieu en haut et l'arrière-plan se floute ;
   une fois tirée assez loin, un anneau (blanc en sombre, noir en clair) fait le tour de la loupe en 0,5 s, puis la recherche s'ouvre */
(() => {
  const SEUIL = 80, DUREE = 500;
  const el = document.createElement('div'); el.id = 'tire-rech'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="tr-voile"></div><div class="tr-rond"><svg viewBox="0 0 64 64"><circle class="tr-fond" cx="32" cy="32" r="29"/><circle class="tr-arc" cx="32" cy="32" r="29" pathLength="1" stroke-dasharray="0 1"/></svg><span class="tr-loupe">${I.loupe}</span></div>`;
  app.appendChild(el);
  const arc = el.querySelector('.tr-arc');
  let y0 = null, x0 = 0, sens = '', t0 = 0, raf = 0, p = 0;
  const poser = (tire, k) => { el.style.setProperty('--tire', tire.toFixed(3)); arc.setAttribute('stroke-dasharray', `${k.toFixed(4)} 1`); };
  const fin = () => { y0 = null; sens = ''; t0 = 0; cancelAnimationFrame(raf); raf = 0; el.classList.remove('on', 'pret'); poser(0, 0); };
  const tourne = () => {
    if (!t0) return;
    const k = Math.min(1, (performance.now() - t0) / DUREE); poser(p, k);
    if (k >= 1) { try { navigator.vibrate && navigator.vibrate(10); } catch (e) {} fin(); feuilleRecherche(); return; }
    raf = requestAnimationFrame(tourne);
  };
  defile.addEventListener('touchstart', e => {
    const pg = PAGES[route.nom]; if (!pg || ['bible', 'carte'].includes(pg.onglet) || defile.scrollTop > 0 || e.touches.length > 1 || document.querySelector('.feuille, #tuto')) return;
    y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; sens = '';
  }, { passive: true });
  defile.addEventListener('touchmove', e => {
    if (y0 == null) return;
    const dy = e.touches[0].clientY - y0, dx = e.touches[0].clientX - x0;
    /* partout sauf dans la Bible et la carte ; geste horizontal (carrousel, onglets…) : la loupe n'apparaît pas */
    if (!sens) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; sens = Math.abs(dx) > Math.abs(dy) * .8 ? 'h' : 'v'; }
    if (sens === 'h') return fin();
    if (dy <= 0 || defile.scrollTop > 2) { if (dy < -10) fin(); else { el.classList.remove('on'); poser(0, 0); t0 = 0; } return; }
    p = Math.min(1, dy / SEUIL); el.classList.add('on');
    if (p >= 1) { el.classList.add('pret'); if (!t0) { t0 = performance.now(); raf = requestAnimationFrame(tourne); } }
    else { el.classList.remove('pret'); t0 = 0; cancelAnimationFrame(raf); poser(p, 0); }
    if (!t0) poser(p, 0);
  }, { passive: true });
  defile.addEventListener('touchend', fin, { passive: true });
  defile.addEventListener('touchcancel', fin, { passive: true });
})();
/* Commentaires : glisser à gauche / à droite change de verset */
{ let x0 = 0, y0 = 0, ok = false;
  defile.addEventListener('touchstart', e => { ok = route.nom === 'commentaires' && !route.p?.includes(',') && e.touches.length === 1; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  defile.addEventListener('touchend', e => { if (!ok) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; ok = false;
    if (Math.abs(dx) > 80 && Math.abs(dy) < 40) document.querySelector(`[data-act="com-v-${+route.p + (dx < 0 ? 1 : -1)}"]`)?.click(); }, { passive: true }); }
/* panneau replié : toucher la recherche le redéplie */
document.addEventListener('focusin', e => { if (e.target.closest && e.target.closest('.carte-tiroir.plie .ti-cherche') && etat.tiroirPlie) { etat.tiroirPlie = false; $('.carte-tiroir')?.classList.remove('plie'); } });

/* Bible : glisser la page à gauche / à droite change de chapitre (sauf depuis le bord, réservé au retour de l'iPhone) */
{ let x0 = 0, y0 = 0, ok = false;
  defile.addEventListener('touchstart', e => { const t = e.touches[0]; ok = route.nom === 'bible' && etat.verset == null && e.touches.length === 1 && t.clientX > 28 && !e.target.closest('.bib-barre'); x0 = t.clientX; y0 = t.clientY; }, { passive: true });
  defile.addEventListener('touchend', e => { if (!ok) return; ok = false; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
    if (Math.abs(dx) > 80 && Math.abs(dy) < 45) chapVoisin(dx < 0 ? 1 : -1); }, { passive: true }); }
})();

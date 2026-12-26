/* « Priez les uns pour les autres » : lien avec le serveur (Supabase) qui partage les demandes de prière.
   Tant que « url » est vide, rien n'est envoyé nulle part : l'app garde ses exemples et les demandes restent sur le téléphone.
   Les trois valeurs ci-dessous sont publiques (elles se voient dans toute page web). La clé secrète et la clé de l'IA ne vont JAMAIS ici.
   Marche à suivre : intentions-serveur/LISEZMOI.md. Utilisé par app.js et par relecture.html (la page de l'équipe). */
(() => {
'use strict';
const REGLAGES = {
  url: 'https://ouarccomcbxixiscgqcf.supabase.co',
  cle: 'sb_publishable_yPgEz3OZpSi9raULa8e1lQ_TEBr7WLy', /* clé publique : sb_publishable_… */
  fonction: 'clever-worker', /* adresse de la fonction « deposer-intention » : Supabase garde le nom donné automatiquement à sa création */
  captcha: '0x4AAAAAAGWSdovB6i6_w48s', /* clé publique du site Turnstile (Cloudflare), si elle est active dans Supabase */
  ia: false     /* true quand une clé d'IA est posée dans Supabase : l'accord doit alors le dire (et changer de version, voir LISEZMOI.md) */
};
const VERSION_ACCORD = '2026-12'; /* la même que intentions_version_accord() dans base.sql */
const CLE = 'dx2-intentions-session', CLE_GOOGLE = 'dx2-intentions-google';
const lire = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const ecrire = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const actif = !!(REGLAGES.url && REGLAGES.cle);
let session = actif ? lire(CLE) : null, renouvellement = null, accord = null, equipe = null;

const erreur = (code, plus) => Object.assign(new Error(code), { code }, plus);
async function envoyer(chemin, corps, jeton, method = 'POST') {
  let r;
  try {
    r = await fetch(REGLAGES.url + chemin, { method, signal: AbortSignal.timeout(65000), body: JSON.stringify(corps || {}),
      headers: { apikey: REGLAGES.cle, 'content-type': 'application/json', ...(jeton ? { authorization: 'Bearer ' + jeton } : {}) } });
  } catch (e) { throw erreur('reseau'); }
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
  if (!r.ok) throw erreur((j && (j.erreur || j.error_code || j.message || j.code)) || 'serveur', { status: r.status });
  return j;
}
function garder(j) {
  if (!j || !j.access_token) throw erreur('serveur');
  const u = j.user || {}, m = u.user_metadata || {}, via = (u.app_metadata || {}).provider;
  session = { a: j.access_token, r: j.refresh_token, fin: Date.now() + (j.expires_in || 3600) * 1000,
    email: u.email || (session && session.email) || '', via: via || (session && session.via) || 'email', prenom: m.prenom || m.pseudo || m.given_name || (m.full_name || m.name || '').split(' ')[0] || (session && session.prenom) || '' };
  ecrire(CLE, session); return session;
}
function oublier() { session = null; accord = equipe = null; ecrire(CLE, null); }
/* jeton encore valable, renouvelé au besoin (une seule fois à la fois : un jeton de renouvellement ne sert qu'une fois) */
async function jeton() {
  if (!session) return null;
  if (session.fin - Date.now() > 60000) return session.a;
  renouvellement = renouvellement || envoyer('/auth/v1/token?grant_type=refresh_token', { refresh_token: session.r }).then(garder)
    .catch(e => { if (e.status >= 400 && e.status < 500 && e.status !== 429) { oublier(); throw erreur('non_connecte'); } throw e; })
    .finally(() => { renouvellement = null; });
  return (await renouvellement).a;
}
async function appeler(nom, args) {
  const j = await jeton();
  try { return await envoyer('/rest/v1/rpc/intentions_' + nom, args, j); }
  catch (e) { if (e.status === 401 && j) { oublier(); throw erreur('non_connecte'); } throw e; }
}
/* accord donné ? membre de l'équipe de relecture ? (le serveur vérifie de toute façon à chaque action) */
async function monEtat() { exiger(); const e = ((await appeler('mon_etat')) || [])[0] || {}; accord = !!e.accord; equipe = !!e.equipe; }
const exiger = () => { if (!session) throw erreur('non_connecte'); };
/* dépôt et signalement passent par la fonction du serveur, qui filtre et prévient l'équipe */
async function fonction(corps) {
  exiger(); const j = await jeton();
  try { return await envoyer('/functions/v1/' + REGLAGES.fonction, corps, j); }
  catch (e) { if (e.status === 401) oublier(); if (e.code === 'accord') accord = false; throw e; }
}

/* captcha de Cloudflare : chargé seulement quand on se connecte par e-mail. Il reste caché (« interaction-only ») :
   la case n'apparaît que si Cloudflare a un doute, et surCase(true) prévient alors la page. */
let chargement = null;
function captcha(boite, surJeton, surCase = () => {}) {
  if (!REGLAGES.captcha) return { refaire() {} };
  let id = null;
  const voir = oui => { boite.classList.toggle('dp-case', oui); surCase(oui); };
  const lancer = () => {
    chargement = chargement || new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.onload = ok; s.onerror = () => { chargement = null; ko(); }; document.head.appendChild(s); });
    chargement.then(() => { if (id == null && boite.isConnected) id = window.turnstile.render(boite, { sitekey: REGLAGES.captcha, appearance: 'interaction-only', theme: /sombre|profond/.test(document.documentElement.dataset.dx || '') ? 'dark' : 'light',
      callback: j => { voir(false); surJeton(j); }, 'expired-callback': () => surJeton(''), 'error-callback': () => surJeton(''), 'before-interactive-callback': () => voir(true) }); }).catch(() => surJeton(''));
  };
  lancer();
  return { refaire() { surJeton(''); if (id != null) window.turnstile.reset(id); else lancer(); } };
}

const b64 = o => btoa(String.fromCharCode(...new Uint8Array(o))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
/* accord sur les données du compte (RGPD, article 9) : mêmes texte et version que l'inscription du site, « ACCORD_VERSION » dans lib/supabase.ts */
const accordCompte = () => ({ version: '2026-12', le: new Date().toISOString() });
const ici = () => location.origin + location.pathname;
/* connexion par Google ou Apple : même aller-retour, seul le nom du service change */
async function parService(service, accepte) {
  const secret = b64(crypto.getRandomValues(new Uint8Array(48))), defi = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret)));
  ecrire(CLE_GOOGLE, { secret, hash: location.hash, accepte: accepte === true });
  location.href = REGLAGES.url + '/auth/v1/authorize?' + new URLSearchParams({ provider: service, redirect_to: ici(), code_challenge: defi, code_challenge_method: 's256' });
}
/* retour de Google ou d'Apple : ?code=… ; on nettoie l'adresse tout de suite et on revient sur la page quittée */
const q = new URLSearchParams(location.search), g = actif && lire(CLE_GOOGLE);
let retourGoogle = Promise.resolve(null);
if (g && (q.has('code') || q.has('error'))) {
  ecrire(CLE_GOOGLE, null);
  history.replaceState(null, '', location.pathname + (g.hash || ''));
  retourGoogle = q.has('code') ? envoyer('/auth/v1/token?grant_type=pkce', { auth_code: q.get('code'), code_verifier: g.secret }).then(garder)
    .then(() => { if (g.accepte) envoyer('/auth/v1/user', { data: { accord: accordCompte() } }, session.a, 'PUT').catch(() => {}); return true; }, () => false) : Promise.resolve(false);
}
/* retour du lien de confirmation reçu par e-mail (#access_token=… ou #error=…) : on nettoie l'adresse sans garder le jeton, la personne se connecte ensuite elle-même */
let retourMail = null, recup = null;
if (actif && /^#(.*&)?(access_token|error_code)=/.test(location.hash)) {
  const h = new URLSearchParams(location.hash.slice(1));
  retourMail = h.get('type') === 'recovery' && h.has('access_token') ? 'mdp' : h.has('access_token') ? 'ok' : 'expire';
  if (retourMail === 'mdp') recup = { access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: +h.get('expires_in') || 3600 }; /* lien « mot de passe oublié » : gardé en mémoire seulement, le temps de choisir le nouveau */
  history.replaceState(null, '', location.pathname);
}

/* relecture par l'équipe (app et relecture.html) : ce que le filtre a remarqué, et les raisons des signalements */
const motifs = { haine: 'Propos haineux ?', moquerie: 'Moquerie ?', vulgaire: 'Grossier ?', publicite: 'Publicité ?', argent: 'Appel aux dons ?', nom_de_famille: 'Nom de famille ?', coordonnees: 'Coordonnées ?', detail_medical: 'Détail médical ?', accusation: 'Accusation ?', hors_sujet: 'Hors sujet ?', detresse: 'Danger possible : à lire d’abord', doute: 'Le filtre a un doute, ou il était en panne' };
const raisons = { offensant: 'propos offensants', vie_privee: 'vie privée', publicite: 'publicité', autre: 'autre raison' };
window.INTENTIONS = {
  motifs, raisons,
  actif, ia: REGLAGES.ia, captcha, google: accepte => parService('google', accepte), apple: accepte => parService('apple', accepte), retourGoogle, retourMail, avecCaptcha: !!REGLAGES.captcha,
  connecte: () => !!session,
  moi: () => session && { email: session.email, prenom: session.prenom, via: session.via },
  async connexion(email, password, captcha_token) { garder(await envoyer('/auth/v1/token?grant_type=password', { email, password, gotrue_meta_security: { captcha_token } })); accord = equipe = null; },
  /* crée le compte ; renvoie true si la personne est déjà connectée, false s'il faut d'abord confirmer l'adresse.
     Une adresse déjà inscrite donne la même réponse qu'une nouvelle : ne jamais révéler qui a un compte. */
  async inscription(prenom, email, password, captcha_token) {
    let j;
    try { j = await envoyer('/auth/v1/signup?' + new URLSearchParams({ redirect_to: ici() }), { email, password, data: { pseudo: prenom, langue: 'fr', accord: accordCompte() }, gotrue_meta_security: { captcha_token } }); }
    catch (e) { if (/already|email_exists/.test(e.code)) return false; throw e; }
    if (!j || !j.access_token) return false;
    garder(j); accord = equipe = null; return true;
  },
  renvoyerMail: (email, captcha_token) => envoyer('/auth/v1/resend?' + new URLSearchParams({ redirect_to: ici() }), { type: 'signup', email, gotrue_meta_security: { captcha_token } }),
  /* mot de passe oublié : le lien reçu par e-mail ramène dans l'app, qui demande le nouveau (la page du site n'accepte que les liens demandés depuis le site) */
  oubliMdp: (email, captcha_token) => envoyer('/auth/v1/recover?' + new URLSearchParams({ redirect_to: ici() }), { email, gotrue_meta_security: { captcha_token } }),
  async nouveauMdp(password) { if (!recup) throw erreur('non_connecte'); const user = await envoyer('/auth/v1/user', { password }, recup.access_token, 'PUT'); garder({ ...recup, user }); recup = accord = equipe = null; },
  async supprimerCompte() {
    exiger(); const j = await jeton();
    const id = JSON.parse(atob(j.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub;
    await envoyer('/storage/v1/object/avatars', { prefixes: [id + '/photo.jpg'] }, j, 'DELETE').catch(() => {}); /* photo déposée sur le site, s'il y en a une */
    await envoyer('/rest/v1/rpc/supprimer_mon_compte', {}, j); oublier();
  },
  async deconnexion() { const s = session; oublier(); if (s) await envoyer('/auth/v1/logout?scope=local', {}, s.a).catch(() => {}); },
  async aAccord() { exiger(); if (accord == null) await monEtat(); return accord; },
  async estEquipe() { if (!session) return false; if (equipe == null) await monEtat(); return equipe; },
  async accorder() { exiger(); await appeler('accorder', { p_version: VERSION_ACCORD }); accord = true; },
  async retirerAccord() { exiger(); await appeler('retirer_accord'); accord = false; },
  publiees: () => appeler('publiees'),
  async miennes() { exiger(); return appeler('miennes'); },
  deposer: d => fonction(d),
  async prier(id, oui) { exiger(); return appeler('prier', { p_id: id, p_oui: oui }); },
  signaler: (id, raison) => fonction({ signaler: id, raison }),
  async retirer(id) { exiger(); return appeler('retirer', { p_id: id }); },
  async aRelire() { exiger(); return appeler('a_relire'); },
  async decider(id, decision) { exiger(); return appeler('decider', { p_id: id, p_decision: decision }); }
};
})();

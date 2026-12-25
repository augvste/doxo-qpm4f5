/* La Gaule s’illumine : on avance dans le temps, chaque saint allume sa région. */
(() => {
const $ = s => document.querySelector(s), root = document.documentElement, S = LUM.saints, F = FOND;
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FIN = 680, DEBUT = 30, AUJ = 640, APLAT = .93; // après 640 : aujourd’hui ; APLAT = carte vue légèrement de biais
const borne = (x, a, b) => Math.min(b, Math.max(a, x)), doux = x => x * x * (3 - 2 * x);
const proj = (la, lo) => [(lo - F.lon0) * F.k * F.c, (F.lat0 - la) * F.k];
S.forEach(s => { [s.x, s.y] = proj(s.la, s.lo); s.f = 0; s.ph = Math.random() * 9; });
const parId = i => S.find(s => s.i === i);
const pF = new Path2D(F.france), pV = new Path2D(F.voisins), pR = new Path2D(F.fleuves);
// églises d’aujourd’hui : positions approximatives autour des villes
let g = 7; const alea = () => (g = (g * 16807) % 2147483647) / 2147483647;
const EGL = []; LUM.villes.forEach(([la, lo, n]) => { for (let i = 0; i < n; i++) { const [x, y] = proj(la, lo), a = alea() * 6.283, r = i ? 5 + alea() * 15 : 0; EGL.push([x + Math.cos(a) * r, y + Math.sin(a) * r, alea()]); } });

const cv = $('#c'), cx = cv.getContext('2d'), masque = document.createElement('canvas'), mx = masque.getContext('2d');
const rv = $('#r'), rx = rv.getContext('2d');
let W, H, dpr, base, eveil, nuit = root.dataset.nuit === '1';
const T = () => nuit ? { mer: '#0a1330', onde: '#2a3f7e', vois: '#0d1738', terre: '#1c2a58', cote: '#5d74b8', eau: '#33498a', tranche: '#060b1e', l1: '#c9803a', l2: '#8f4527', lEau: '#ffdf9e', lCote: '#ffe2ab', enc: '#fff', dx: '#b3bdd6' }
                       : { mer: '#e9eef1', onde: '#b3c5cd', vois: '#dfe5e8', terre: '#fbfcfc', cote: '#4b5563', eau: '#c0d0d8', tranche: '#98a6ae', l1: '#f3b567', l2: '#e0884a', lEau: '#1f6f8b', lCote: '#7a3413', enc: '#111318', dx: '#565c6b' };

/* ---- fonds dessinés une fois ---- */
const Q = 2, M = 60;
function couche(peindre) {
  const c = document.createElement('canvas'); c.width = (F.w + M * 2) * Q; c.height = (F.h + M * 2) * Q;
  const k = c.getContext('2d'); k.setTransform(Q, 0, 0, Q, M * Q, M * Q); k.lineJoin = k.lineCap = 'round'; peindre(k); return c;
}
function preparer() {
  const t = T();
  base = couche(k => {
    k.fillStyle = t.mer; k.fillRect(-M, -M, F.w + M * 2, F.h + M * 2);
    // ondes gravées le long des côtes, comme sur les cartes anciennes
    for (let i = 9; i > 0; i--) { const w = i * i * .75 + i * 6; k.globalAlpha = 1 - i * .095; k.strokeStyle = t.onde; for (const p of [pV, pF]) { k.lineWidth = w + 1.5; k.stroke(p); } k.globalAlpha = 1; k.strokeStyle = t.mer; for (const p of [pV, pF]) { k.lineWidth = w; k.stroke(p); } }
    k.fillStyle = t.vois; k.fill(pV);
    k.fillStyle = t.tranche; for (let d = 13; d > 0; d--) { k.save(); k.translate(0, d); k.fill(pF); k.restore(); }
    k.fillStyle = t.terre; k.fill(pF);
    k.save(); k.clip(pF); k.strokeStyle = t.eau; k.lineWidth = 1.5; k.stroke(pR); k.restore();
    k.strokeStyle = t.cote; k.lineWidth = 1.1; k.stroke(pF);
    // bords fondus dans la mer
    k.setTransform(1, 0, 0, 1, 0, 0); const X = k.canvas.width, Y = k.canvas.height, b = 330; k.globalCompositeOperation = 'destination-out';
    for (const [x0, y0, x1, y1, r] of [[0, 0, b, 0, [0, 0, b, Y]], [X, 0, X - b, 0, [X - b, 0, b, Y]], [0, 0, 0, b * .7, [0, 0, X, b]], [0, Y, 0, Y - b * .7, [0, Y - b, X, b]]]) { const d = k.createLinearGradient(x0, y0, x1, y1); d.addColorStop(0, '#000'); d.addColorStop(.2, '#000'); d.addColorStop(.45, 'rgba(0,0,0,.62)'); d.addColorStop(.72, 'rgba(0,0,0,.2)'); d.addColorStop(1, 'transparent'); k.fillStyle = d; k.fillRect(...r); }
  });
  eveil = couche(k => {
    const d = k.createLinearGradient(200, 0, 700, 1060); d.addColorStop(0, t.l1); d.addColorStop(1, t.l2); k.fillStyle = d; k.fill(pF);
    k.save(); k.clip(pF);
    // terre peinte : touches de pinceau
    for (let i = 0; i < 2600; i++) { const x = alea() * F.w, y = alea() * F.h, l = 8 + alea() * 34; k.globalAlpha = .06 + alea() * .09; k.strokeStyle = alea() > .5 ? '#fff3d6' : '#5a1f10'; k.lineWidth = 1 + alea() * 5; k.beginPath(); k.moveTo(x, y); k.quadraticCurveTo(x + l / 2, y - 5, x + l, y + alea() * 5); k.stroke(); }
    k.globalAlpha = 1; k.strokeStyle = t.lEau; k.lineWidth = 1.8; k.stroke(pR); k.restore();
    k.strokeStyle = t.lCote; k.lineWidth = 1.8; k.stroke(pF);
  });
}

/* ---- caméra ---- */
const cam = { x: 577, y: 540, z: 1 }, but = { x: 577, y: 540, z: 1 };
let choisi = null, an = 40, anBut = 40, joue = false, sale = true;
const large = () => W >= 900;
const ech0 = () => large() ? Math.min((H - 150) / (1000 * APLAT), W / 1500) : Math.min(W / 1008, (H - 330) / (1000 * APLAT));
const centre = () => large() ? [choisi ? (W - 400) / 2 : W / 2, H * .46] : [W / 2, choisi ? H * .25 : H * .49];
let oc = null;
function versEcran(x, y) { const e = ech0() * cam.z; return [oc[0] + (x - cam.x) * e, oc[1] + (y - cam.y) * e * APLAT]; }
function vue() { Object.assign(but, { x: 577, y: 540, z: 1 }); }

function taille() {
  W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
  for (const c of [cv, masque]) { c.width = W * dpr; c.height = H * dpr; }
  const b = rv.getBoundingClientRect(); rv.width = b.width * dpr; rv.height = b.height * dpr; sale = true;
}

/* ---- dessin ---- */
function flamme(x, y, h, t, ph) {
  const v = calme ? 0 : Math.sin(t * 5.1 + ph) * .5 + Math.sin(t * 8.7 + ph * 2) * .3, w = h * .3, p = x + v * h * .1;
  const goutte = (a, b, coul) => { cx.fillStyle = coul; cx.beginPath(); cx.moveTo(p, y - b); cx.bezierCurveTo(x + a * .35, y - b * .62, x + a, y - b * .42, x + a * .8, y - b * .16); cx.bezierCurveTo(x + a * .6, y + b * .05, x - a * .6, y + b * .05, x - a * .8, y - b * .16); cx.bezierCurveTo(x - a, y - b * .42, x - a * .25, y - b * .6, p, y - b); cx.fill(); };
  goutte(w, h * (1 + v * .06), nuit ? '#ff9a3d' : '#d9531e'); goutte(w * .55, h * .6, nuit ? '#fff6dc' : '#ffd98a');
}
function dessiner(t) {
  const e = ech0() * cam.z, c = T(), auj = doux(borne((an - 610) / 60, 0, 1));
  const poser = k => { k.setTransform(dpr * e / Q, 0, 0, dpr * e * APLAT / Q, dpr * (oc[0] + (-M - cam.x) * e), dpr * (oc[1] + (-M - cam.y) * e * APLAT)); };
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = c.mer; cx.fillRect(0, 0, cv.width, cv.height);
  poser(cx); cx.drawImage(base, 0, 0);
  // la terre s’éveille autour de chaque flamme
  mx.globalCompositeOperation = 'source-over'; mx.setTransform(1, 0, 0, 1, 0, 0); mx.clearRect(0, 0, masque.width, masque.height);
  mx.setTransform(dpr, 0, 0, dpr * APLAT, 0, 0);
  for (const s of S) if (s.f > .01) {
    const [x, y] = versEcran(s.x, s.y), r = (62 + 92 * doux(borne((an - s.an) / 130, 0, 1))) * s.f * e * (calme ? 1 : 1 + Math.sin(t * 1.7 + s.ph) * .02);
    const d = mx.createRadialGradient(x, y / APLAT, 0, x, y / APLAT, r); for (const [a, u, o] of [[0, .4, .96], [.41, .68, .6], [.69, .985, .3]]) { d.addColorStop(a, `rgba(0,0,0,${o})`); d.addColorStop(u, `rgba(0,0,0,${o})`); } d.addColorStop(1, 'transparent'); mx.fillStyle = d; // mandorle : trois bandes de lumière, comme sur les icônes
    mx.fillRect(x - r, y / APLAT - r, r * 2, r * 2);
  }
  if (auj > 0) { mx.setTransform(1, 0, 0, 1, 0, 0); mx.fillStyle = `rgba(0,0,0,${auj * .9})`; mx.fillRect(0, 0, masque.width, masque.height); }
  mx.globalCompositeOperation = 'source-in'; poser(mx); mx.drawImage(eveil, 0, 0);
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(masque, 0, 0);
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // la flamme se transmet
  for (const s of S) if (s.de >= 0 && s.f > .01) {
    const o = parId(s.de), a = versEcran(o.x, o.y), b = versEcran(s.x, s.y), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - Math.hypot(a[0] - b[0], a[1] - b[1]) * .38 - 14], on = choisi === s || choisi === o;
    const q = u => [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * m[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * m[1] + u * u * b[1]];
    cx.globalAlpha = (on ? 1 : .6) * (1 - auj); cx.strokeStyle = nuit ? '#ffe2ab' : '#8a2f12'; cx.lineWidth = on ? 2.4 : 1.4; cx.lineCap = 'round'; cx.beginPath();
    for (let i = 0; i <= 28; i++) { const p = q(i / 28 * s.f); i ? cx.lineTo(...p) : cx.moveTo(...p); } cx.stroke();
    if (!calme) { const p = q(((t * .35 + s.ph) % 1) * s.f); cx.fillStyle = nuit ? '#fff' : '#d9531e'; cx.beginPath(); cx.arc(p[0], p[1], on ? 3.6 : 2.4, 0, 7); cx.fill(); }
    cx.globalAlpha = 1;
  }
  // églises d’aujourd’hui
  if (auj > 0) for (const [x, y, k] of EGL) { const a = borne(auj * 2.2 - k * 1.2, 0, 1); if (!a) continue; const p = versEcran(x, y); cx.globalAlpha = a * (calme ? 1 : .75 + .25 * Math.sin(t * 2 + k * 40)); cx.fillStyle = nuit ? '#fffbe9' : '#7a1016'; cx.beginPath(); cx.arc(p[0], p[1], 2.1 * Math.sqrt(cam.z), 0, 7); cx.fill(); } cx.globalAlpha = 1;
  const ordre = [...S].sort((a, b) => a.y - b.y);
  for (const s of ordre) {
    const [x, y] = versEcran(s.x, s.y); s.b.style.transform = `translate(${x}px,${y}px)`;
    if (s.f < .02) { cx.globalAlpha = .5; cx.strokeStyle = c.dx; cx.lineWidth = 1.2; cx.beginPath(); cx.arc(x, y, 2.4, 0, 7); cx.stroke(); cx.globalAlpha = 1; continue; }
    const h = (s === choisi ? 34 : 19) * Math.sqrt(cam.z) * s.f * (1 - auj * .35);
    if (nuit) { cx.globalCompositeOperation = 'lighter'; const d = cx.createRadialGradient(x, y - h * .4, 0, x, y - h * .4, h * 1.25); d.addColorStop(0, 'rgba(255,170,80,.5)'); d.addColorStop(1, 'rgba(255,120,40,0)'); cx.fillStyle = d; cx.fillRect(x - h * 3, y - h * 3, h * 6, h * 6); cx.globalCompositeOperation = 'source-over'; }
    flamme(x, y, h, t, s.ph);
  }
}
const PX = 3; // pixels par année sur la règle
function regle() {
  const w = rv.width / dpr, h = rv.height / dpr, c = T(); rx.setTransform(dpr, 0, 0, dpr, 0, 0); rx.clearRect(0, 0, w, h); rx.textAlign = 'center'; rx.font = '600 12px Inter,system-ui,sans-serif';
  for (let a = 0; a <= 600; a += 10) { const x = w / 2 + (a - an) * PX; if (x < -40 || x > w + 40) continue; const s = a % 100 === 0; rx.fillStyle = s ? c.enc : c.dx; rx.globalAlpha = s ? 1 : .4; rx.fillRect(x - .75, h - (s ? 32 : 25), 1.5, s ? 15 : 8); if (s && a) { rx.fillText(a, x, h - 4.5); } }
  rx.globalAlpha = 1; rx.fillStyle = c.enc; rx.font = '600 13px Inter,system-ui,sans-serif'; rx.fillText('Aujourd’hui', w / 2 + (FIN - an) * PX, h - 11);
  for (const s of S) { const x = w / 2 + (s.an - an) * PX; if (x < -9 || x > w + 9) continue; rx.fillStyle = s.an <= an + .5 ? (nuit ? '#ff9a3d' : '#d9531e') : c.dx; rx.globalAlpha = s.an <= an + .5 ? 1 : .55; rx.beginPath(); rx.arc(x, 20, s === choisi ? 6 : 4, 0, 7); rx.fill(); } rx.globalAlpha = 1;
}
const ROM = ['Ier', 'IIe', 'IIIe', 'IVe', 'Ve', 'VIe', 'VIIe']; let dernier = '';
function texte() {
  const auj = an > AUJ, a = Math.round(borne(an, DEBUT, 600)), n = S.filter(s => s.an <= an + .5).length;
  const cle = auj ? 'x' : a + '|' + n; if (cle === dernier) return; dernier = cle;
  $('#an').textContent = auj ? 'Aujourd’hui' : a; $('#an').classList.toggle('mot', auj);
  $('#siecle').textContent = auj ? '319 églises orthodoxes en France' : ROM[Math.floor((a - 1) / 100)] + ' siècle' + (n ? ` · ${n} flamme${n > 1 ? 's' : ''}` : '');
  const r = $('#regle'); r.setAttribute('aria-valuenow', Math.round(an)); r.setAttribute('aria-valuetext', auj ? 'Aujourd’hui' : 'Année ' + a);
}

/* dernier saint allumé, à toucher pour lire sa vie */
let vu = null;
function apercu() {
  const l = an > AUJ || choisi ? null : [...S].reverse().find(s => s.an <= an + .5) || null; if (l === vu) return; vu = l; const b = $('#dernier'); b.classList.toggle('la', !!l); b.tabIndex = l ? 0 : -1; if (!l) return;
  const im = l.icone || l.photo; b.innerHTML = `${im ? `<img src="${im}" alt="">` : ''}<span><small>${l.lieu}, ${l.date}</small><b>${l.n}</b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`;
  if (!calme) b.animate([{ opacity: 0, transform: 'translate(-50%,10px)' }, { opacity: 1, transform: 'translate(-50%,0)' }], { duration: 420, easing: 'cubic-bezier(.22,1,.3,1)' });
}
$('#dernier').onclick = () => vu && choisir(vu);
/* ---- boucle ---- */
let av = performance.now(), dit = null;
function avancer(dt) {
  if (joue) { const proche = S.some(s => s.an > an && s.an - an < 7) || S.some(s => an >= s.an && an - s.an < 5); anBut = an + dt * (an > 600 ? 40 : proche ? 13 : 42); if (anBut >= FIN) { anBut = FIN; arreter(); } an = anBut; }
  else an += (anBut - an) * (calme ? 1 : 1 - Math.exp(-dt * 9));
  const v = calme ? 1 : 1 - Math.exp(-dt * 4.2); for (const k of ['x', 'y', 'z']) cam[k] += (but[k] - cam[k]) * v;
  const c = centre(); oc = oc ? oc.map((o, i) => o + (c[i] - o) * v) : c;
  let d = null;
  for (const s of S) { const on = an >= s.an - .5; s.f += ((on ? 1 : 0) - s.f) * (calme ? 1 : 1 - Math.exp(-dt * (on ? 3 : 7))); s.b.classList.toggle('vif', on); s.b.tabIndex = on ? 0 : -1; if (on && an - s.an < 24) d = s; }
  if (choisi) d = null; if (d !== dit) { dit && dit.b.classList.remove('dit'); d && d.b.classList.add('dit'); dit = d; }
}
function image(m) {
  avancer(Math.min(.1, (m - av) / 1000)); av = m;
  dessiner(m / 1000); regle(); texte(); apercu(); requestAnimationFrame(image);
}

/* ---- fiche ---- */
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const favs = () => { try { return JSON.parse(localStorage.getItem('dx2-favs')) || {}; } catch (e) { return {}; } };
function choisir(s) {
  arreter(); choisi = s; const f = $('#fiche'); document.body.classList.toggle('ouverte', !!s); f.hidden = !s; if (!s) return vue();
  anBut = Math.max(s.an, 0); if (Math.abs(an - anBut) > 200) an = anBut + Math.sign(an - anBut) * 200;
  Object.assign(but, { x: s.x, y: s.y, z: large() ? 1.7 : 2.3 });
  const k = S.indexOf(s), o = s.de >= 0 ? parId(s.de) : null, suite = S.filter(x => x.de === s.i)[0], im = s.icone || s.photo;
  f.innerHTML = `<div class="tete">${im ? `<div class="vue"><img src="${im}" alt="${s.icone ? 'Icône : ' + s.n : s.lieu}"></div>` : ''}<div class="qui"><small>${s.lieu}, ${s.date}</small><h2>${s.n}</h2><p>${s.t}</p></div><button class="x" data-x aria-label="Fermer">${ic('<path d="M6 6l12 12M18 6L6 18"/>')}</button></div>
  <p class="vie">${s.v}</p>${o || suite ? `<button class="lien" data-vers="${(o || suite).i}">${ic('<path d="M12 3c3.5 4 5.5 6.6 5.5 10a5.5 5.5 0 01-11 0c0-2 1-3.600 2.300-5 .3 1.500 1 2.300 1.900 2.600C10.400 8 10.900 5 12 3z"/>')}<span>${o ? s.lien : suite.lien}</span></button>` : ''}
  <div class="acts"><button class="carre" data-pas="-1" aria-label="Saint précédent" ${k ? '' : 'disabled'}>${ic('<path d="M15 5l-7 7 7 7"/>')}</button><button class="carre" data-fav aria-pressed="${!!favs()['s:' + s.i]}" aria-label="Ajouter aux favoris">${ic('<path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0112 7.200a4.300 4.300 0 017.500 2.600C19.500 15.400 12 20 12 20z"/>')}</button><a class="iti" href="https://maps.apple.com/?daddr=${s.la},${s.lo}" target="_blank" rel="noopener">Itinéraire</a><button class="carre" data-pas="1" aria-label="Saint suivant" ${k < S.length - 1 ? '' : 'disabled'}>${ic('<path d="M9 5l7 7-7 7"/>')}</button></div>`;
  f.scrollTop = 0;
}
$('#fiche').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if ('x' in d) return choisir(null); if (d.vers) return choisir(parId(+d.vers)); if (d.pas) return choisir(S[S.indexOf(choisi) + +d.pas]);
  if ('fav' in d) { const f = favs(), k = 's:' + choisi.i; f[k] ? delete f[k] : f[k] = true; try { localStorage.setItem('dx2-favs', JSON.stringify(f)); } catch (x) {} b.setAttribute('aria-pressed', !!f[k]); }
};
S.forEach(s => { const b = document.createElement('button'); b.setAttribute('aria-label', s.n); b.innerHTML = `<span>${s.n}</span>`; b.onclick = () => { if (!bouge) choisir(s); }; $('#cibles').append(b); s.b = b; });

/* ---- gestes ---- */
const doigts = new Map(); let ecart = 0, bouge = false;
const debut = e => { doigts.set(e.pointerId, [e.clientX, e.clientY]); if (doigts.size === 1) bouge = false; ecart = 0; };
const suit = e => {
  const p = doigts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (!bouge && Math.hypot(dx, dy) < 5) return; bouge = true; doigts.set(e.pointerId, [e.clientX, e.clientY]);
  const k = ech0() * cam.z * doigts.size; but.x = borne(but.x - dx / k, 60, 1080); but.y = borne(but.y - dy / k / APLAT, 40, 1040); cam.x = but.x; cam.y = but.y;
  if (doigts.size === 2) { const [a, b] = [...doigts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (ecart) cam.z = but.z = borne(but.z * d / ecart, .8, 5); ecart = d; }
};
const fin = e => { doigts.delete(e.pointerId); ecart = 0; };
cv.addEventListener('pointerdown', debut); $('#cibles').addEventListener('pointerdown', debut); addEventListener('pointermove', suit); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
cv.addEventListener('click', () => { if (!bouge && choisi) choisir(null); });
cv.addEventListener('dblclick', vue);
cv.addEventListener('wheel', e => { e.preventDefault(); but.z = borne(but.z * Math.exp(-e.deltaY * .0016), .8, 5); }, { passive: false });
const R = $('#regle'); let rg = null;
R.addEventListener('pointerdown', e => { arreter(); if (choisi) choisir(null); R.setPointerCapture(e.pointerId); rg = { x: e.clientX, a: anBut, v: 0, t: e.timeStamp, d: e.clientX }; });
R.addEventListener('pointermove', e => { if (!rg) return; anBut = borne(rg.a - (e.clientX - rg.x) / PX, DEBUT, FIN); const q = Math.max(1, e.timeStamp - rg.t); rg.v = .6 * rg.v + .4 * (e.clientX - rg.d) / q; rg.d = e.clientX; rg.t = e.timeStamp; });
R.addEventListener('pointerup', e => {
  if (!rg) return; const clic = Math.abs(e.clientX - rg.x) < 4 && rg.v === 0; const b = R.getBoundingClientRect();
  anBut = borne(clic ? an + (e.clientX - b.left - b.width / 2) / PX : anBut - (e.timeStamp - rg.t < 60 ? borne(rg.v * 130 / PX, -60, 60) : 0), DEBUT, FIN); rg = null;
  if (anBut > 625) anBut = FIN; else { const p = S.reduce((x, s) => Math.abs(s.an - anBut) < Math.abs(x.an - anBut) ? s : x); if (Math.abs(p.an - anBut) < 6) anBut = p.an; }
});
R.addEventListener('pointercancel', () => rg = null);
R.addEventListener('keydown', e => {
  const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d) { if (e.key === 'Home') anBut = DEBUT; if (e.key === 'End') anBut = FIN; return; }
  e.preventDefault(); arreter(); const l = d > 0 ? S.find(s => s.an > anBut + .5) : [...S].reverse().find(s => s.an < anBut - .5); anBut = l ? l.an : d > 0 ? FIN : DEBUT;
});
addEventListener('keydown', e => { if (e.key === 'Escape' && choisi) choisir(null); });
function arreter() { joue = false; document.body.classList.remove('joue'); $('#jouer').setAttribute('aria-label', 'Lancer le récit'); }
$('#jouer').onclick = () => { if (joue) { anBut = an; return arreter(); } if (choisi) choisir(null); vue(); if (an > 600) { an = anBut = DEBUT; } joue = true; document.body.classList.add('joue'); $('#jouer').setAttribute('aria-label', 'Mettre en pause'); };
$('#theme').onclick = () => { nuit = !nuit; root.dataset.nuit = nuit ? '1' : '0'; $('meta[name=theme-color]').content = T().mer; preparer(); };

addEventListener('resize', taille); $('meta[name=theme-color]').content = T().mer; preparer(); taille();
const q = new URLSearchParams(location.search); if (q.get('an')) an = anBut = +q.get('an'); if (q.get('saint')) choisir(parId(+q.get('saint')));
if (q.has('pose')) { document.body.classList.add('pose'); for (let i = 0; i < 200; i++) avancer(.05); } // état final direct, pour les captures
requestAnimationFrame(image);
if (!q.get('an') && !q.get('saint') && !calme) setTimeout(() => { if (!choisi && anBut === 40) $('#jouer').click(); }, 900);
})();

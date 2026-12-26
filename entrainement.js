/*
 * Entraînement au quotidien (facultatif) : une séance courte par jour sur les notions du trimestre
 * en cours, toutes matières. Chargé AVANT jeu.js, qui l'appelle avec ses outils (J). Contenu : AGENT_T2
 * (pack/trimestre2.js). Une séance suit le déroulement d'une mission : consigne lue, exercices,
 * rapport, chasse aux erreurs, correction.
 *
 * Adaptation, notion par notion, d'après le premier essai :
 *   80 % et plus deux fois de suite → niveau suivant (100 % sur 4 questions ou plus : tout de suite) ; au niveau 3 → maîtrisée ;
 *   entre 50 et 80 %, ou erreurs toutes réparées à la chasse → même niveau, la notion revient vite ;
 *   sous 50 % et pas réparé → un niveau de moins, et la fiche de cours est remontrée.
 * Une notion réussie revient après 2, 4 puis 7 jours, une notion maîtrisée après 7, 14 puis 30 jours.
 */
window.MODULE_ENTRAINEMENT = function (J) {
  'use strict';
  const D2 = window.AGENT_T2; if (!D2) return null;
  const { T, esc, rich, today, plural } = J;
  const NOTIONS = [], MAT = {};
  D2.MATIERES.forEach((mat, r) => { MAT[mat.id] = Object.assign(mat, { rang: r }); mat.notions.forEach((n, k) => NOTIONS.push(Object.assign(n, { mat, rang: k }))); });
  const parId = id => NOTIONS.find(n => n.id === id);
  const SEUIL = 80, BAS = 50, MAX_JOUR = 3;
  const NOM_NIV = ['', 'Découverte', 'En progrès', 'Expert'];

  /* ---------- état : S.entr (s'ajoute à la sauvegarde du jeu) ---------- */
  // n[id] : niv 1 à 3, serie de réussites, acq (maîtrisée : nombre de révisions réussies + 1), due (date),
  // h : [date, niveau, justes au 1er essai, justes après la chasse, total], fiche : à remontrer, vus : tirages.
  // pri[id] : 'oui' (vue en classe, à travailler maintenant) ou 'non' (pas encore). encours : séance interrompue.
  const E = () => { const S = J.S(); const e = S.entr && typeof S.entr === 'object' ? S.entr : (S.entr = {}); ['n', 'pri'].forEach(k => { if (!e[k] || typeof e[k] !== 'object') e[k] = {}; }); if (!Array.isArray(e.seances)) e.seances = []; return e; };
  const etat = id => E().n[id];
  const jour = (d, n) => { const [a, m, j] = d.split('-').map(Number), x = new Date(Date.UTC(a, m - 1, j + n)); return x.toISOString().slice(0, 10); };
  const pct = h => (h[4] ? Math.round(100 * h[2] / h[4]) : 0);
  const dernier = s => (s && s.h.length ? pct(s.h[s.h.length - 1]) : null);
  const commencee = s => !!(s && s.h.length);

  /* ---------- hasard reproductible ---------- */
  function hasard(graine) {
    let x = graine >>> 0 || 1;
    const f = () => { x = (x + 0x6D2B79F5) >>> 0; let t = x; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const r = { f, ent: (a, b) => a + Math.floor(f() * (b - a + 1)), un: L => L[Math.floor(f() * L.length)] };
    r.melange = L => { const a = L.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    r.tirer = (L, n) => r.melange(L).slice(0, n);
    return r;
  }

  // Dans un texte arabe, une égalité ou un signe < > se lit de gauche à droite, comme en classe : sans
  // isolement, le navigateur inverse l'ordre des nombres et retourne les signes.
  const NB = '(?:\\{\\d+\\}|\\d+|__)', CALCUL = new RegExp(`(?:×\\s*)?${NB}(?:\\s*[-+−×=<>]\\s*${NB})+|×\\s*${NB}|(?<=\\s)[<>](?=\\s)`, 'g');
  const iso = (t, rtl) => (rtl && t ? t.replace(CALCUL, x => `\u2066${x}\u2069`) : t);

  /* ---------- fabrication d'un exercice (objet simple, gardé tel quel dans la sauvegarde) ---------- */
  function fabriquer(n, niv, r, vus) {
    const def = n.niv[niv - 1], ex = { type: def.type, kind: n.mat.kind, titre: n.titre, notion: n.id, niv };
    ['consigne', 'cats', 'puce', 'vide', 'labels'].forEach(k => { if (def[k]) ex[k] = def[k]; });
    if (n.mat.rtl) ex.rtl = true;
    // Les éléments les moins vus d'abord, puis au hasard.
    const moinsVus = (L, k) => { const c = i => (vus && vus[niv + '.' + i]) || 0, ordre = r.melange(L.map((_, i) => i)).sort((a, b) => c(a) - c(b)).slice(0, k); if (vus) ordre.forEach(i => { vus[niv + '.' + i] = c(i) + 1; }); return ordre.map(i => L[i]); };
    if (def.gen) Object.assign(ex, def.gen(r));
    else if (def.variantes) Object.assign(ex, moinsVus(def.variantes, 1)[0]);
    else ex.items = r.melange(moinsVus(def.banque, def.n || 5));
    if (def.type === 'order') { if (!ex.items) ex.items = ex.a; while (ex.items.length > 1 && ex.items.every((x, i) => x === ex.a[i])) ex.items = r.melange(ex.items); }
    if (def.type === 'choice') ex.items = ex.items.map(it => Object.assign({}, it, { opts: it.fixe ? it.opts : r.melange(it.opts) }));
    if (ex.question) ex.question = Object.assign({}, ex.question, { opts: r.melange(ex.question.opts) });
    if (n.fiche.lecon) ex.lecon = n.fiche.lecon;
    if (niv < 3) ex.aide = '💡 ' + n.fiche.regles[0];
    ['consigne', 'aide', 'solution'].forEach(k => { if (ex[k]) ex[k] = iso(ex[k], ex.rtl); });
    return ex;
  }

  /* ---------- composition d'une séance ---------- */
  function ouvrables() { // par matière, la prochaine notion à découvrir : pas plus de 3 notions en chantier à la fois
    const e = E(), out = [];
    D2.MATIERES.forEach(m => {
      const neuves = m.notions.filter(n => !commencee(e.n[n.id]) && e.pri[n.id] !== 'non'), voulues = neuves.filter(n => e.pri[n.id] === 'oui');
      const chantier = m.notions.filter(n => commencee(e.n[n.id]) && !e.n[n.id].acq && e.pri[n.id] !== 'non').length;
      if (voulues.length) out.push(...voulues.slice(0, 2)); else if (neuves.length && chantier < 3) out.push(neuves[0]);
    });
    return out;
  }
  function composer(d) {
    const e = E(), neuves = ouvrables(), dejaVues = NOTIONS.filter(n => commencee(e.n[n.id]) && e.pri[n.id] !== 'non');
    const score = n => {
      const s = e.n[n.id], v = e.pri[n.id] === 'oui' ? 25 : 0;
      if (!commencee(s)) return 50 + v;
      const retard = (Date.parse(d) - Date.parse(s.due)) / 864e5;
      if (retard < 0) return -20 + retard + v / 5;                          // pas encore à revoir : seulement pour compléter
      return (s.acq ? 35 : dernier(s) < BAS ? 90 : dernier(s) < SEUIL ? 75 : 60) + Math.min(20, retard * 3) + v;
    };
    const pris = [], reste = [...dejaVues, ...neuves]; let nouv = 0;
    const compte = m => pris.filter(n => n.mat === m).length;
    const maxNouv = dejaVues.length < 3 ? 4 : 2;
    while (pris.length < (nouv >= 3 ? 4 : 5) && reste.length) {
      let mieux = -1, ms = -Infinity;
      reste.forEach((n, i) => {
        if (compte(n.mat) >= 2 || (!commencee(e.n[n.id]) && nouv >= maxNouv)) return;
        const recent = e.seances.length ? e.seances[e.seances.length - 1].ids.some(x => parId(x) && parId(x).mat === n.mat) : false;
        const v = score(n) - 45 * compte(n.mat) - (recent ? 5 : 0) + (n.mat.id === 'maths' ? 8 : 0) - n.mat.rang * .1;
        if (v > ms) { ms = v; mieux = i; }
      });
      if (mieux < 0) break;
      const n = reste.splice(mieux, 1)[0]; pris.push(n); if (!commencee(e.n[n.id])) nouv++;
    }
    // On commence par ce qu'il réussit le mieux, pour se mettre en confiance.
    const force = n => (commencee(e.n[n.id]) ? dernier(e.n[n.id]) + (e.n[n.id].acq ? 50 : 0) : 60);
    pris.sort((a, b) => force(b) - force(a));
    return pris;
  }

  /* ---------- déroulement ---------- */
  function lancer(liste, titre) {
    const e = E(), r = hasard(J.AUTO ? 7 + e.seances.length * 31 : Date.now()), fiches = {};
    const exercices = liste.map((n, k) => {
      const s = e.n[n.id] || (e.n[n.id] = { niv: 1, serie: 0, acq: 0, due: today(), h: [], fiche: true, vus: {} });
      if (s.fiche) fiches[k] = 1;
      return fabriquer(n, s.niv, r, s.vus);
    });
    const m = { id: 'E', entr: true, lieu: '🏋️', titre, exercices, guide: 'aziz' };
    J.setRun({ idx: -1, m, entr: true, fiches, ex: 0, answers: [], phase: 'play', t0: Date.now(), tick: Date.now(), warned: false, hunt: [], hp: 0, lu: {}, comp: {} });
    J.SFX.ok(); J.journalLigne('E'); J.showExercise();
  }
  const faitesAujourdhui = () => E().seances.filter(s => s.d === today()).length;
  function peutJouer() {
    if (faitesAujourdhui() < MAX_JOUR || J.DEMO) return true;
    J.SFX.warn(); J.toast('🌙 Bravo, tu as assez travaillé pour aujourd\'hui ! À demain.', 'info'); return false;
  }
  function neuve(f) {
    const e = E(); if (!peutJouer()) return;
    if (e.encours && !J.DEMO && !window.confirm('Une séance est déjà commencée. L\'abandonner et en commencer une autre ?')) return;
    e.encours = null; f();
  }
  const seanceDuJour = () => neuve(() => { const L = composer(today()); if (!L.length) { J.toast('Aucune notion ouverte : un parent peut en ouvrir dans la zone parent.', 'info'); return; } lancer(L, 'Séance du ' + J.dateCourte(today())); });
  function sauver(run) { // même contenu que la sauvegarde d'une mission, avec les exercices tirés
    const c = {}; ['m', 'fiches', 'ex', 'phase', 'ecran', 'answers', 'lu', 'comp', 'hunt', 'hp', 'warned'].forEach(k => { c[k] = run[k]; });
    E().encours = Object.assign(c, { valides: run.valides || {}, first: run.first || null, firstAnswers: run.firstAnswers || null, final: run.final || null, elapsed: Date.now() - run.t0 });
  }
  const enCours = () => { const c = E().encours; return c && c.m && Array.isArray(c.m.exercices) && c.m.exercices.every(x => T[x.type] && parId(x.notion)) ? c : null; };
  function reprendre() {
    const c = enCours(); if (!c) { E().encours = null; J.save(); return accueil(); }
    J.setRun(Object.assign(J.deepCopy(c), { idx: -1, entr: true, t0: Date.now() - (c.elapsed || 0), tick: Date.now() })); J.SFX.ok(); J.reprendreEcran();
  }

  /* ---------- fiche de cours : objectif, petite situation, règles, exemple ---------- */
  function htmlFiche(n) {
    const ar = n.mat.rtl, f = n.fiche, r = t => rich(iso(t, ar)), L = ar ? ['في هذا الدّرس، ', 'أتذكّر', 'مثال'] : ['Dans cette leçon, ', 'Je retiens', 'Exemple'];
    return `<article class="card fiche k-${n.mat.kind}" dir="${ar ? 'rtl' : 'ltr'}"><header class="ex-head"><span class="kicon">📖</span><h2>${rich(n.titre)}</h2></header>
      <p class="f-but">${L[0]}${r(f.but)}</p><p class="f-sit">${r(f.sit)}</p>
      <h3>${L[1]}</h3><ul>${f.regles.map(x => `<li>${r(x)}</li>`).join('')}</ul><p class="f-ex"><b>${L[2]} :</b> ${r(f.ex)}</p>${f.lecon ? J.boutonLecon({ lecon: f.lecon, rtl: ar }) : ''}</article>`;
  }
  // Appelée par jeu.js avant un exercice : rend vrai si la fiche s'affiche d'abord.
  function porteFiche(run, idx) {
    if (run.phase !== 'play' || !run.fiches || run.fiches[idx] !== 1) return false;
    const n = parId(run.m.exercices[idx].notion), s = etat(n.id);
    const el = J.screen(`${J.missionBar()}<p class="center f-intro">${commencee(s) ? '🔁 On relit le cours ensemble avant de réessayer.' : '✨ Nouvelle notion ! Lis bien cette fiche avant de jouer.'}</p>${htmlFiche(n)}
      <div class="actions"><button class="btn primary big" data-compris="1">J'ai lu, je m'entraîne ➜</button></div>`, 'fiche-screen');
    J.startClock(); J.brancherLecons(el);
    el.querySelector('[data-compris]').onclick = () => { run.fiches[idx] = 2; J.SFX.tap(); J.showExercise(); };
    return true;
  }

  /* ---------- fin de séance : ce que les réponses changent ---------- */
  function ajuster(s, niv, ok1, ok2, tot, d) {
    const p = tot ? 100 * ok1 / tot : 0, avant = s.niv, acqAvant = s.acq; let effet;
    s.h.push([d, niv, ok1, ok2, tot]); if (s.h.length > 30) s.h.shift();
    s.fiche = false;
    if (p >= SEUIL) {
      s.serie++;
      if (s.acq) { s.acq = Math.min(4, s.acq + 1); s.due = jour(d, [0, 7, 14, 30, 30][s.acq]); effet = 'garde'; }
      else if (s.serie >= 2 || (ok1 === tot && tot >= 4)) {
        s.serie = 0;
        if (s.niv < 3) { s.niv++; s.due = jour(d, 2); effet = 'monte'; } else { s.acq = 1; s.due = jour(d, 7); effet = 'acquis'; }
      } else { s.due = jour(d, 2 * s.niv); effet = 'bien'; }
    } else {
      s.serie = 0; s.due = jour(d, 1); s.acq = 0;
      if (p < BAS && ok2 < tot) { s.niv = Math.max(1, s.niv - 1); s.fiche = true; effet = 'cours'; }
      else effet = 'encore';
    }
    return { effet, avant, acqAvant };
  }
  const EFFETS = { monte: s => `🚀 Niveau ${s.niv} débloqué !`, acquis: () => '🏆 Notion maîtrisée !', garde: () => '🏆 Toujours maîtrisée !', bien: () => '👍 Bien ! Encore une réussite et tu passes au niveau suivant.', encore: () => '💪 On la revoit demain, tu y es presque.', cours: () => '📖 On relira le cours ensemble la prochaine fois.' };
  function fin() {
    const run = J.run(), e = E(), d = today(), lignes = []; let ok = 0, tot = 0;
    run.m.exercices.forEach((ex, k) => {
      const a = run.first[k], b = run.final[k], ok1 = a.filter(x => x.ok).length, ok2 = b.filter(x => x.ok).length, s = e.n[ex.notion];
      ok += ok1; tot += a.length;
      const r = ajuster(s, ex.niv, ok1, ok2, a.length, d); lignes.push({ n: parId(ex.notion), s, r, ok1, tot: a.length });
    });
    const rep = run.first.reduce((t, a, k) => t + a.filter((x, j) => !x.ok && run.final[k][j].ok).length, 0);
    J.compterTemps(); const jl = J.journalLigne('E'); jl.fini = true;
    e.seances.push({ d, ms: Date.now() - run.t0, ok, tot, rep, ids: run.m.exercices.map(x => x.notion) }); if (e.seances.length > 200) e.seances.shift();
    run.fini = true; e.encours = null; J.save();
    const el = J.screen(`<h1 class="center">Séance terminée, bravo ! 🏋️</h1>
      <div class="card center"><p class="e-score"><b>${ok} sur ${tot}</b> du premier coup${rep ? ` · 🔍 ${plural(rep, 'erreur retrouvée', 'erreurs retrouvées')} ${J.TH.toutSeul}` : ''}</p>
        <p class="muted">⏱ ${J.minutes()} min · séance n° ${e.seances.length}</p></div>
      <ul class="card e-bilan">${lignes.map(l => `<li><span class="kicon">${J.KIND[l.n.mat.kind]}</span><span class="e-t"><bdi>${rich(l.n.titre)}</bdi><small>${l.ok1} sur ${l.tot} · ${EFFETS[l.r.effet](l.s)}</small></span>${etoiles(l.s)}</li>`).join('')}</ul>
      <div class="actions"><button class="btn ghost" data-carte="1">🗺️ Carte des missions</button><button class="btn primary big" data-entr="1">Mon entraînement ➜</button></div>`, 'e-fin');
    J.SFX.unlock(); J.confetti(120);
    el.querySelector('[data-carte]').onclick = () => { J.setRun(null); J.showMap(); };
    el.querySelector('[data-entr]').onclick = () => { J.setRun(null); accueil(); };
  }

  /* ---------- écran « Mon entraînement » ---------- */
  const etoiles = s => { const k = !commencee(s) ? 0 : s.acq ? 3 : s.niv - 1; return `<span class="e-etoiles" aria-label="${k} sur 3">${'★'.repeat(k)}<i>${'★'.repeat(3 - k)}</i></span>`; };
  const onglets = actif => `<nav class="onglets" aria-label="Partie du jeu"><button type="button" class="${actif === 'map' ? 'on' : ''}" data-ong="map">🗺️ Mes missions<small>je consolide ce que j'ai appris</small></button><button type="button" class="${actif === 'entr' ? 'on' : ''}" data-ong="entr">🏋️ Mon entraînement<small>chaque jour, ${esc(D2.trimestre)}</small></button></nav>`;
  function brancherOnglets(el) { el.querySelectorAll('[data-ong]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); if (b.dataset.ong === 'map') J.showMap(); else accueil(); }; }); }
  function accueil() {
    if (J.run() && !J.run().fini) J.leaveRunOk();
    J.setRun(null);
    const e = E(), c = enCours(), fait = faitesAujourdhui(), acq = NOTIONS.filter(n => (e.n[n.id] || {}).acq).length, jours = new Set(e.seances.map(s => s.d)).size;
    const el = J.screen(`${onglets('entr')}
      <div class="map-head"><h1>Mon entraînement du ${esc(D2.trimestre)}</h1><p>${e.seances.length ? `📅 <b>${plural(jours, 'jour')}</b> d'entraînement · 🏆 <b>${acq}</b> notion${acq > 1 ? 's' : ''} maîtrisée${acq > 1 ? 's' : ''} sur ${NOTIONS.length}` : 'Une petite séance par jour, environ 10 minutes, pour découvrir les leçons du trimestre et devenir expert.'}</p></div>
      <div class="actions">${c ? `<button class="btn primary big" data-rep="1">▶ Reprendre ma séance</button>` : fait ? `<span class="e-fait">✅ Séance du jour faite. À demain !</span><button class="btn ghost" data-jour="1">Encore une séance</button>` : '<button class="btn primary big" data-jour="1">▶ Ma séance du jour</button>'}</div>
      ${D2.MATIERES.map(m => `<section class="card e-mat k-${m.kind}"><h3>${J.KIND[m.kind]} ${esc(m.nom)}</h3><div class="e-notions">${m.notions.map(n => { const s = e.n[n.id], non = e.pri[n.id] === 'non'; return `<button type="button" class="e-notion${commencee(s) ? '' : ' neuve'}${s && s.acq ? ' acq' : ''}" data-n="${n.id}"${non ? ' disabled' : ''}><bdi dir="${m.rtl ? 'rtl' : 'ltr'}">${rich(n.titre)}</bdi>${non ? '<small>🔒 plus tard</small>' : etoiles(s)}</button>`; }).join('')}</div></section>`).join('')}`, 'entr-screen');
    brancherOnglets(el);
    const b = el.querySelector('[data-jour]'); if (b) b.onclick = seanceDuJour;
    const r = el.querySelector('[data-rep]'); if (r) r.onclick = reprendre;
    el.querySelectorAll('[data-n]').forEach(x => { x.onclick = () => voirNotion(x.dataset.n); });
  }
  function voirNotion(id) {
    const n = parId(id), s = etat(id);
    const el = J.screen(`${htmlFiche(n)}<p class="center">${commencee(s) ? `Niveau ${s.niv} : <b>${NOM_NIV[s.niv]}</b>${s.acq ? ' · 🏆 maîtrisée' : ''} · dernier résultat : ${dernier(s)} %` : '✨ Pas encore commencée'}</p>
      <div class="actions"><button class="btn ghost" data-retour="1">← Mon entraînement</button><button class="btn primary big" data-go="1">▶ M'entraîner sur cette notion</button></div>`, 'fiche-screen');
    J.brancherLecons(el);
    el.querySelector('[data-retour]').onclick = accueil;
    el.querySelector('[data-go]').onclick = () => neuve(() => {
      const st = E().n[id] || (E().n[id] = { niv: 1, serie: 0, acq: 0, due: today(), h: [], fiche: true, vus: {} }); st.fiche = false; // il vient de la lire
      lancer([n], n.mat.nom + ', une notion');
    });
  }

  /* ---------- zone parent ---------- */
  // Nature probable de la difficulté : erreurs réparées seul à la chasse = attention ; non réparées = à réexpliquer.
  function diagnostic(s) {
    if (!commencee(s)) return { cls: 'gris', txt: '⚪ pas commencée' };
    if (s.acq) return { cls: 'vert', txt: '🏆 maîtrisée' };
    const H = s.h.slice(-3), err = H.reduce((t, h) => t + h[4] - h[2], 0), rep = H.reduce((t, h) => t + h[3] - h[2], 0), p = dernier(s);
    if (p >= SEUIL) return { cls: 'vert', txt: '🟢 en bonne voie' };
    return { cls: p < BAS ? 'rouge' : 'jaune', txt: `${p < BAS ? '🔴' : '🟡'} ${err && rep / err >= .6 ? 'surtout de l\'attention : il répare seul' : 'à réexpliquer'}` };
  }
  function parent() {
    const e = E(), der = e.seances.slice(-7), rouges = NOTIONS.filter(n => commencee(e.n[n.id]) && ['rouge', 'jaune'].includes(diagnostic(e.n[n.id]).cls));
    const suite = composer(today());
    return `<div class="card e-parent"><h3>🏋️ Entraînement au quotidien (${esc(D2.trimestre)})</h3>
      <p>${e.seances.length ? `${plural(e.seances.length, 'séance')} en ${plural(new Set(e.seances.map(s => s.d)).size, 'jour')}. Justes du premier coup, dernières séances : ${der.map(s => `<span class="pt ${J.couleur(J.pc(s.ok, s.tot), SEUIL, BAS)}">${J.dateCourte(s.d)} : ${J.pc(s.ok, s.tot)} %</span>`).join(' ')}` : 'Pas encore de séance. La première fait découvrir quatre notions, avec leur fiche de cours.'}</p>
      ${rouges.length ? `<p><b>À reprendre ensemble :</b> ${rouges.map(n => `<bdi>${esc(n.titre)}</bdi> (${esc(n.mat.nom)})`).join(', ')}.</p>` : ''}
      <p><b>Prochaine séance :</b> ${suite.map(n => `<bdi>${esc(n.titre)}</bdi>`).join(' · ') || 'aucune notion ouverte'}.</p>
      ${D2.MATIERES.map(m => `<details class="e-det"><summary>${J.KIND[m.kind]} <b>${esc(m.nom)}</b> : ${m.notions.filter(n => (e.n[n.id] || {}).acq).length} maîtrisée(s), ${m.notions.filter(n => commencee(e.n[n.id])).length} commencée(s) sur ${m.notions.length}</summary>
        <div class="tscroll"><table class="ptable"><tr><th>Notion</th><th>Niveau</th><th>1er essai, puis après la chasse</th><th>État</th><th>Revient le</th><th>En classe</th></tr>
        ${m.notions.map(n => { const s = e.n[n.id], g = diagnostic(s), h = s && s.h[s.h.length - 1], v = e.pri[n.id] || ''; return `<tr><td><bdi>${esc(n.titre)}</bdi><br><span class="muted small">${esc(n.src)}</span></td><td>${commencee(s) ? s.niv + ' / 3' : '-'}</td><td>${h ? `${pct(h)} %, puis ${J.pc(h[3], h[4])} %` : '-'}</td><td><span class="obj-etat ${g.cls}">${g.txt}</span></td><td>${commencee(s) ? J.dateCourte(s.due) : '-'}</td>
          <td><select data-pri="${n.id}" aria-label="Avancement en classe"><option value="">Automatique</option><option value="oui"${v === 'oui' ? ' selected' : ''}>Vue en classe : priorité</option><option value="non"${v === 'non' ? ' selected' : ''}>Pas encore : attendre</option></select></td></tr>`; }).join('')}</table></div></details>`).join('')}
      <p class="muted small">Le jeu choisit seul : une notion ratée revient le lendemain, une notion réussie revient plus tard à un niveau plus élevé. 80 % du premier coup deux fois de suite (ou 100 % une fois, sur 4 questions au moins) fait monter d'un niveau. Sous 50 % sans réparation, le niveau descend et le cours est remontré. La colonne « En classe » sert à suivre le rythme de l'école. ${MAX_JOUR} séances par jour au plus.</p></div>`;
  }
  function brancherParent(el) { el.querySelectorAll('[data-pri]').forEach(x => { x.onchange = () => { const e = E(); if (x.value) e.pri[x.dataset.pri] = x.value; else delete e.pri[x.dataset.pri]; J.save(); }; }); }

  /* ---------- démos et autotest ---------- */
  // Élève simulé : p = chance de répondre juste ; rep = chance de réparer.
  function simuler(jours, chance, rep, r) {
    let d = '2027-01-04'; const e = E(), compos = [];
    for (let k = 0; k < jours; k++, d = jour(d, 1)) {
      const L = composer(d); compos.push(L.map(n => [n.id, commencee(e.n[n.id])])); let ok = 0, tot = 0;
      L.forEach(n => { const s = e.n[n.id] || (e.n[n.id] = { niv: 1, serie: 0, acq: 0, due: d, h: [], fiche: true, vus: {} }), N = 5, a = Array.from({ length: N }, () => r.f() < chance(n, s)), o1 = a.filter(Boolean).length, o2 = o1 + a.filter(x => !x && r.f() < rep).length; ok += o1; tot += N; ajuster(s, s.niv, o1, o2, N, d); });
      e.seances.push({ d, ms: 600000, ok, tot, rep: 0, ids: L.map(n => n.id) });
    }
    return compos;
  }
  function demo(p) {
    const quoi = p.get('ecran') || 'accueil', r = hasard(5);
    if (p.has('jours')) simuler(+p.get('jours'), n => ({ maths: .75, arabe: .85, eveil: .92, francais: .6, anglais: .95 })[n.mat.id], .5, r);
    if (quoi === 'fiche') return voirNotion(p.get('n') || 'm-sens');
    if (quoi === 'ex') { const n = parId(p.get('n')); J.setRun({ idx: -1, entr: true, fiches: {}, m: { id: 'E', entr: true, lieu: '🏋️', titre: 'Démo', exercices: [fabriquer(n, +p.get('niv') || 1, hasard(+p.get('g') || 3), {})] }, ex: 0, answers: [], phase: 'play', t0: Date.now(), warned: true, hunt: [], hp: 0, lu: { 0: { s: 'ok' } }, comp: { 0: { ok: true } } }); return J.showExercise(); }
    if (quoi === 'fin') { lancer(composer(today()), 'Démo'); const run = J.run(); run.answers = run.m.exercices.map((ex, k) => (k % 2 ? J.demoAnswers(ex) : T[ex.type].correct(ex))); run.first = J.gradeAll(run.answers); run.final = J.gradeAll(run.m.exercices.map(ex => T[ex.type].correct(ex))); return fin(); }
    if (quoi === 'parent') { J.ouvrirParent(); document.querySelectorAll('.e-det').forEach((x, i) => { x.open = i < 2; }); return; }
    if (quoi === 'seance') return lancer(composer(today()), 'Démo');
    return accueil();
  }
  function autotest(check, outils) {
    const bac = document.createElement('div'); bac.style.display = 'none'; document.body.appendChild(bac);
    const ids = new Set(); let nEx = 0; const parNotion = {};
    NOTIONS.forEach(n => {
      check(!ids.has(n.id), `T2 : identifiant en double ${n.id}`); ids.add(n.id);
      check(n.niv.length === 3 && n.fiche && n.fiche.but && n.fiche.sit && n.fiche.regles.length > 0 && n.fiche.ex && n.src, `T2 ${n.id} : 3 niveaux et fiche complète attendus`);
      [1, 2, 3].forEach(niv => { const vus = {}, textes = new Set();
        for (let g = 1; g <= 12; g++) {
          const ou = `T2 ${n.id} niveau ${niv} tirage ${g}`;
          try {
            const ex = J.deepCopy(fabriquer(n, niv, hasard(g * 97), vus)); nEx++; textes.add(JSON.stringify(ex.items));
            check(!!ex.consigne && ex.items.length >= 2, `${ou} : consigne ou questions manquantes`);
            if (ex.type === 'choice') ex.items.forEach(it => check(it.opts.includes(it.a) && it.opts.length >= 2 && new Set(it.opts).size === it.opts.length, `${ou} : choix mal formés « ${it.q} » ${JSON.stringify(it.opts)} → ${it.a}`));
            if (ex.type === 'number') ex.items.forEach(it => check(Number.isInteger(it.a) && it.a >= 0 && it.a <= 9999, `${ou} : résultat ${it.a}`));
            if (ex.type === 'vertical') ex.items.forEach(it => check(J.compute(it) > 0 && J.compute(it) <= 9999, `${ou} : résultat ${J.compute(it)}`));
            if (ex.type === 'order') check(ex.a.length === ex.items.length && new Set(ex.a).size === ex.a.length && ex.a.every(x => ex.items.includes(x)), `${ou} : ordre invalide`);
            if (ex.type === 'classify') check(ex.items.every(it => ex.cats[it.c]), `${ou} : colonne invalide`);
            if (ex.type === 'repair') ex.items.forEach(it => check(J.tokenize(it.s).length === J.tokenize(it.a).length && it.s !== it.a, `${ou} : phrase « ${it.s} »`));
            const grand = ex.type !== 'vertical' && JSON.stringify(ex, (k, v) => (k === 'fig' ? '' : v)).match(/\d{5,}/); check(!grand, `${ou} : nombre au-delà de 9999 (${grand})`);
            if (ex.question) check(ex.question.opts.length === 3 && ex.question.opts.includes(ex.question.a), `${ou} : mini-question`);
            const b = document.createElement('div'); bac.appendChild(b);
            const juste = T[ex.type].grade(ex, T[ex.type].render(ex, T[ex.type].correct(ex), b, { mission: { id: 'E' } })());
            check(juste.every(x => x.ok), `${ou} : réponse juste refusée`);
            if (ex.type !== 'order') check(!T[ex.type].grade(ex, J.demoAnswers(ex))[0].ok, `${ou} : réponse fausse acceptée`);
            b.remove();
          } catch (err) { check(false, `${ou} : exception ${err.message}`); }
        }
        check(textes.size >= 2, `T2 ${n.id} niveau ${niv} : toujours le même exercice`);
      });
    });
    // Adaptation : élèves simulés sur un trimestre.
    const neuf = () => { J.setS(J.fresh()); };
    neuf(); let C = simuler(80, () => 1, 1, hasard(1)); let acq = NOTIONS.filter(n => (E().n[n.id] || {}).acq).length;
    check(acq === NOTIONS.length, `Adaptation : élève parfait, ${acq} notions maîtrisées sur ${NOTIONS.length}`);
    check(C.every(L => L.length >= 4 && L.length <= 5), 'Adaptation : une séance compte 4 ou 5 exercices');
    check(C.slice(0, 20).every(L => new Set(L.map(x => parId(x[0]).mat.id)).size >= 3), 'Adaptation : au moins 3 matières par séance');
    check(C.slice(1).every(L => L.filter(x => !x[1]).length <= 2), 'Adaptation : 2 nouvelles notions au plus par séance');
    neuf(); simuler(30, () => 0, 0, hasard(2));
    check(Object.values(E().n).every(s => s.niv === 1 && !s.acq && s.fiche), 'Adaptation : élève en échec, il doit rester au niveau 1 avec le cours');
    check(Object.keys(E().n).length <= 15, 'Adaptation : trop de notions ouvertes en même temps');
    neuf(); C = simuler(40, n => (n.id === 'm-nombres' ? 0 : 1), 0, hasard(3));
    const vu = id => C.filter(L => L.some(x => x[0] === id)).length;
    check(vu('m-nombres') > 2 * vu('m-comparer'), `Adaptation : une notion ratée doit revenir plus souvent (${vu('m-nombres')} contre ${vu('m-comparer')})`);
    const s0 = () => ({ niv: 2, serie: 0, acq: 0, due: '', h: [], fiche: false, vus: {} });
    let s = s0(); ajuster(s, 2, 4, 5, 5, '2027-01-31'); check(s.niv === 2 && s.due === '2027-02-04', 'Adaptation : 80 % une fois');
    ajuster(s, 2, 4, 5, 5, '2027-02-04'); check(s.niv === 3, 'Adaptation : 80 % deux fois fait monter');
    s = s0(); ajuster(s, 2, 1, 5, 5, '2027-01-10'); check(s.niv === 2 && !s.fiche && /attention/.test(diagnostic(s).txt), 'Adaptation : tout réparé, le niveau ne descend pas');
    s = s0(); ajuster(s, 2, 1, 2, 5, '2027-01-10'); check(s.niv === 1 && s.fiche && s.due === '2027-01-11' && /réexpliquer/.test(diagnostic(s).txt), 'Adaptation : échec, niveau plus bas et cours');
    neuf(); E().pri['m-angles'] = 'oui'; E().pri['m-nombres'] = 'non'; const L1 = composer('2027-01-04').map(n => n.id); check(L1.includes('m-angles') && !L1.includes('m-nombres'), 'Réglage du parent ignoré');
    // Parcours complet par clics : accueil, séance, interruption, reprise, chasse, bilan.
    try {
      neuf(); const { app, click, lireSiBesoin } = outils;
      J.showMap(); check(!!app.querySelector('[data-ong="entr"]'), 'Entraînement : onglet absent de la carte');
      click('[data-ong="entr"]'); check(app.querySelectorAll('[data-n]').length === NOTIONS.length, 'Entraînement : notions absentes de l\'accueil');
      click('[data-jour]'); check(!!app.querySelector('.fiche'), 'Entraînement : la fiche n\'est pas montrée pour une nouvelle notion');
      const nb = J.run().m.exercices.length; check(nb === 4, `Entraînement : première séance de ${nb} exercices`);
      const passer = faux => { if (app.querySelector('[data-compris]')) click('[data-compris]'); lireSiBesoin(); const run = J.run(), k = run.phase === 'play' ? run.ex : run.hunt[run.hp], ex = run.m.exercices[k]; run.answers[k] = faux ? J.demoAnswers(ex) : T[ex.type].correct(ex); J.showExercise(); click('[data-ok]'); if (app.querySelector('[data-ok][data-force]')) click('[data-ok]'); };
      passer(true); passer(false); J.saveRun();
      const garde = JSON.stringify(J.S()); J.setRun(null); J.setS(J.chargerEtat(garde)); accueil();
      check(!!app.querySelector('[data-rep]'), 'Entraînement : reprise non proposée'); click('[data-rep]');
      check(J.run().ex === 2 && J.run().m.exercices.length === nb, 'Entraînement : reprise au mauvais exercice');
      while (J.run().phase === 'play' && J.run().ex < nb) passer(false);
      check(!!app.querySelector('.report-screen'), 'Entraînement : rapport absent'); click('[data-hunt]'); passer(false);
      check(!!app.querySelector('.corr-screen'), 'Entraînement : correction absente'); click('[data-reward]');
      const e = E(); check(!!app.querySelector('.e-bilan') && e.seances.length === 1 && !e.encours && Object.values(e.n).every(x => x.h.length === 1), 'Entraînement : bilan de séance');
      check(Object.values(e.n).filter(x => x.niv === 2).length === nb - 1, 'Entraînement : niveaux après la séance');
      check(!Object.keys(J.S().missions).length && !J.S().encours, 'Entraînement : la séance a touché aux missions');
      click('[data-entr]'); check(app.textContent.includes('Séance du jour faite'), 'Entraînement : séance du jour non signalée');
      J.ouvrirParent(); check(!!app.querySelector('.e-parent') && app.querySelectorAll('[data-pri]').length === NOTIONS.length, 'Entraînement : zone parent');
      const vieux = J.chargerEtat(JSON.stringify({ missions: { 1: { done: true, stars: 3 } }, settings: {} })); check(vieux.missions[1].stars === 3 && vieux.entr && typeof vieux.entr === 'object', 'Entraînement : ancienne sauvegarde');
    } catch (err) { check(false, 'Entraînement, parcours : ' + err.message); }
    bac.remove(); J.setRun(null); neuf();
    return `INFO   entraînement : ${NOTIONS.length} notions, ${nEx} exercices tirés et vérifiés, 3 élèves simulés`;
  }

  return { accueil, onglets, brancherOnglets, porteFiche, sauver, fin, parent, brancherParent, demo, autotest };
};

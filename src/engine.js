// ============================================================
// Moteur JS Froggy : simulation de l'étang + exécution sécurisée
// du code du joueur. Aucune dépendance au DOM ni à React :
// ce module est aussi exécuté tel quel sous Node (npm test).
// ============================================================

// ---------- Thème (mascotte du monde) ----------
// Chaque monde a son personnage : les messages du moteur et le rendu
// de l'étang s'y adaptent, la mécanique reste identique. Les mondes
// surchargent ces champs via leur objet `mascotte` (voir levels.js).

export const THEME_DEFAUT = {
  emoji: '🐸',
  nom: 'la grenouille',
  butin: '🪰', // ce que le personnage collecte
  obstacle: '🪨', // case qui bloque le passage (bonk)
  danger: '🐍', // occupant mortel d'une case
  bulleMiam: 'Miam ! 😋',
  bulleAttend: "J'attends… 😌",
  bulleOuille: 'Ouille ! 😵',
  bulleDanger: 'Un serpent ! 🐍',
  msgDanger: '🐍 Aïe ! Un serpent attendait sur ce nénuphar et a mordu la grenouille !',
  msgHorsLimites: "😱 La grenouille a sauté hors de l'étang ! Vérifie tes valeurs.",
  msgChute: x =>
    `💦 Splash ! La grenouille est tombée dans l'eau (case ${x}). Elle ne peut atterrir que sur un nénuphar !`,
};

// ---------- Simulation de l'étang ----------

export function creerSim(etangDef) {
  return {
    etang: etangDef,
    frog: { x: etangDef.frog.x, y: etangDef.frog.y },
    actions: [],
    morte: false,
    tombee: false,
    mordu: false,
    horsLimites: false,
    cogne: false,
    attendu: false,
    mangees: 0,
  };
}

export function celluleDe(etangDef, x, y) {
  return (etangDef.cellules || []).find(c => c.x === x && c.y === y) || null;
}

export function allerA(sim, x, y) {
  if (sim.morte) return;
  const { cols, rows } = sim.etang;
  if (typeof x !== 'number' || typeof y !== 'number' || !isFinite(x) || !isFinite(y)) {
    sim.horsLimites = true;
    sim.morte = true;
    return;
  }
  x = Math.round(x);
  y = Math.round(y);
  if (x < 0 || x >= cols || y < 0 || y >= rows) {
    sim.horsLimites = true;
    sim.morte = true;
    const cx = Math.max(0, Math.min(cols - 1, x));
    const cy = Math.max(0, Math.min(rows - 1, y));
    sim.actions.push({ type: 'saut', x: cx, y: cy }, { type: 'splash' });
    sim.frog = { x: cx, y: cy };
    return;
  }
  const cell = celluleDe(sim.etang, x, y);
  if (cell && cell.type === 'rocher') {
    sim.cogne = true;
    sim.actions.push({ type: 'bonk' });
    return;
  }
  sim.actions.push({ type: 'saut', x, y });
  sim.frog = { x, y };
  if (!cell || cell.type !== 'nenuphar') {
    sim.tombee = true;
    sim.morte = true;
    sim.actions.push({ type: 'splash' });
    return;
  }
  if (cell.serpent) {
    sim.mordu = true;
    sim.morte = true;
    sim.actions.push({ type: 'serpent' });
    return;
  }
  if (cell.mouche) {
    sim.mangees++;
    sim.actions.push({ type: 'mange', x, y });
  }
}

export function attendre(sim) {
  if (sim.morte) return;
  sim.attendu = true;
  sim.actions.push({ type: 'attend' });
}

// Petit constructeur d'étang : pads = liste de [x,y] ou [x,y,'mouche'|'serpent'],
// extras = liste de [x,y,'rocher']. Le drapeau `mouche` marque le butin du
// monde, quel que soit son habillage (mouche 🪰, laitue 🥬, fleur 🌸…).
export function etang(cols, rows, frogX, frogY, pads, extras) {
  const cellules = pads.map(p => ({
    x: p[0],
    y: p[1],
    type: 'nenuphar',
    mouche: p[2] === 'mouche',
    serpent: p[2] === 'serpent',
  }));
  (extras || []).forEach(e => cellules.push({ x: e[0], y: e[1], type: e[2] }));
  return { cols, rows, frog: { x: frogX, y: frogY }, cellules };
}

export function etangAffiche(niv) {
  return niv.scenarios ? niv.scenarios[0].etang : niv.etang;
}

// ---------- Exécution sécurisée du code joueur ----------

const GLOBAUX_BLOQUES = [
  'window',
  'document',
  'globalThis',
  'self',
  'top',
  'parent',
  'frames',
  'fetch',
  'XMLHttpRequest',
  'WebSocket',
  'localStorage',
  'sessionStorage',
  'indexedDB',
  'alert',
  'confirm',
  'prompt',
  'open',
  'close',
  'setTimeout',
  'setInterval',
  'requestAnimationFrame',
  'Function',
  'Worker',
  'navigator',
  'location',
  'history',
];

function formater(v) {
  if (typeof v === 'string') return v;
  if (typeof v === 'object' && v !== null) {
    try {
      return JSON.stringify(v);
    } catch {
      return String(v);
    }
  }
  return String(v);
}

function creerConsole(logs) {
  const pousser =
    prefixe =>
    (...args) => {
      if (logs) logs.push(prefixe + args.map(formater).join(' '));
    };
  return { log: pousser(''), info: pousser(''), warn: pousser('⚠ '), error: pousser('✖ ') };
}

// Injecte un garde-fou dans les corps de boucles : le code du joueur
// s'exécute de façon synchrone, on ne peut donc pas l'interrompre de
// l'extérieur — le garde compte les itérations ET surveille l'horloge.
function protegerBoucles(code) {
  // Injecte __g() en tête de corps de for/while ET de do...while : le while
  // final d'un do...while n'a pas d'accolade, c'est donc le « do { » qui doit
  // porter le garde, sinon une boucle do infinie échapperait au garde-fou.
  return code
    .replace(/\b(for|while)\s*\(([^)]*)\)\s*\{/g, m => m + ' __g();')
    .replace(/\bdo\s*\{/g, m => m + ' __g();');
}

function codeExtraction(noms) {
  if (!noms || !noms.length) return 'return {};';
  return (
    'return {' +
    noms.map(n => `${n}: (typeof ${n} === "undefined" ? undefined : ${n})`).join(',') +
    '};'
  );
}

export function echapper(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Compte les lignes de code « utiles » : ni vides, ni pur commentaire.
// Sert au mode défi (réussir en ≤ defiLignes) et aux stats par niveau.
export function compterLignes(code) {
  return String(code)
    .split('\n')
    .map(l => l.trim())
    .filter(l => l && !l.startsWith('//')).length;
}

// Retrouve la ligne du code JOUEUR où une erreur d'exécution a éclaté,
// à partir de la pile. Le code tourne dans une fonction anonyme :
// new Function ajoute 2 lignes d'en-tête, notre enveloppe ("use strict"
// + IIFE async) 2 de plus — d'où le décalage de 4. Prudent : renvoie
// null si la pile n'a pas la forme attendue (erreur de syntaxe, autre
// moteur JS…) ou si la ligne calculée tombe hors du code du joueur.
const DECALAGE_SANDBOX = 4;
export function ligneErreur(e, code) {
  const m = /(?:<anonymous>|> Function):(\d+):\d+/.exec((e && e.stack) || '');
  if (!m) return null;
  const ligne = Number(m[1]) - DECALAGE_SANDBOX;
  return ligne >= 1 && ligne <= String(code).split('\n').length ? ligne : null;
}

export function traduireErreur(e) {
  const msg = (e && e.message) || String(e);
  if (msg === 'BOUCLE_INFINIE')
    return "🔁 Boucle infinie détectée ! Ta boucle ne s'arrête jamais — vérifie sa condition de sortie.";
  if (msg === 'TROP_LONG')
    return '⏳ Ton code ne se termine jamais. Une promesse attendue avec await ne se résout-elle jamais ?';
  if (/Maximum call stack/.test(msg))
    return "🌀 Récursion infinie ! Ta fonction s'appelle elle-même sans jamais s'arrêter — il lui manque un cas de base.";
  let m = msg.match(/(\S+) is not defined/);
  if (m)
    return `« ${m[1]} » n'existe pas. As-tu bien écrit son nom ? (Attention aux majuscules et minuscules !)`;
  m = msg.match(/(\S+) is not a function/);
  if (m)
    return `« ${m[1].replace(/^.*\./, '')} » n'est pas une fonction. Vérifie son nom, et n'utilise les parenthèses que pour les vraies fonctions.`;
  if (/Assignment to constant/.test(msg))
    return 'Tu ne peux pas modifier une variable créée avec const ! Utilise let si la valeur doit changer.';
  if (/Missing initializer in const/.test(msg))
    return 'Une constante doit recevoir sa valeur dès sa création : const nom = valeur;';
  if (/Unexpected end of input/.test(msg))
    return 'Erreur de syntaxe : il manque quelque chose à la fin. Une accolade } ou une parenthèse ) oubliée ?';
  if (/Invalid or unexpected token/.test(msg))
    return 'Erreur de syntaxe : caractère inattendu. Vérifie tes guillemets — chaque " ouvert doit être refermé.';
  m = msg.match(/Unexpected token '?([^']+)'?/);
  if (m)
    return `Erreur de syntaxe près de « ${m[1]} ». Vérifie tes parenthèses, accolades et points-virgules.`;
  if (/has already been declared/.test(msg)) {
    const d = msg.match(/'([^']+)'/);
    return `La variable « ${d ? d[1] : '?'} » est déclarée deux fois ! Le mot let ne s'utilise qu'à la création.`;
  }
  return 'Erreur : ' + msg;
}

// Exécute le code du joueur dans un scénario donné.
// Le code tourne dans une IIFE async : les niveaux peuvent ainsi exposer
// des promesses (monde du dragon) et le joueur utiliser await au premier
// niveau. Une promesse jamais résolue est coupée après 2 s (TROP_LONG).
// Retourne { erreur } en cas de plantage, sinon { ok, message?, sim, scen, vars }.
// Cœur du sandbox : exécute le code du joueur en mode strict dans une IIFE
// async, avec le garde de boucles (100 000 itérations / 1,5 s) et le
// coupe-circuit 2 s (TROP_LONG). `env` et `api` sont exposés comme
// paramètres nommés, tout le reste (window, document, setTimeout…) est
// masqué (undefined). Renvoie { vars } (valeurs des noms `extract`) en cas
// de succès, ou { erreur } avec un message pédagogique français.
// Partagé par executerScenario (avec étang) et executerExtrait (sans).
async function lancerSandbox(code, extract, env = {}, api = {}, logs = null) {
  try {
    let compteur = 0;
    const debut = Date.now();
    const garde = () => {
      if (++compteur > 100000 || Date.now() - debut > 1500) throw new Error('BOUCLE_INFINIE');
    };
    // parle(...) : outil de debug du joueur, équivalent pédagogique de
    // console.log. Il n'ouvre AUCUN accès système (juste une écriture dans
    // la console du jeu) — la règle « ne pas toucher au sandbox » vise
    // document / setTimeout / réseau, pas un simple journal.
    const parle = (...args) => {
      if (logs) logs.push(args.map(formater).join(' '));
    };
    const noms = GLOBAUX_BLOQUES.concat(
      ['console', '__g', 'parle'],
      Object.keys(env),
      Object.keys(api),
    );
    const corps =
      '"use strict";\nreturn (async () => {\n' +
      protegerBoucles(code) +
      '\n' +
      codeExtraction(extract) +
      '\n})();';
    const fn = new Function(noms.join(','), corps);
    const vals = GLOBAUX_BLOQUES.map(() => undefined).concat(
      [creerConsole(logs), garde, parle],
      Object.keys(env).map(k => env[k]),
      Object.keys(api).map(k => api[k]),
    );
    let minuteur;
    const limite = new Promise((_, rejeter) => {
      minuteur = setTimeout(() => rejeter(new Error('TROP_LONG')), 2000);
    });
    try {
      const vars = (await Promise.race([fn.apply(null, vals), limite])) || {};
      return { vars };
    } finally {
      clearTimeout(minuteur);
    }
  } catch (e) {
    return { erreur: traduireErreur(e), ligne: ligneErreur(e, code) };
  }
}

// Exécute un court extrait de code pour un micro-exercice : pas d'étang,
// pas d'api ni de check — juste le sandbox. Renvoie { vars } (valeurs des
// noms `extract`) ou { erreur } (message français). Sert à valider les
// exercices « Complète », « Repère le bug » et « Écris toi-même ».
export async function executerExtrait(code, extract, env = {}) {
  return lancerSandbox(code, extract, env, {}, null);
}

export async function executerScenario(niv, scen, code, logs, theme = THEME_DEFAUT) {
  const plan = scen.etang || niv.etang;
  const sim = creerSim(plan);
  const env = scen.env || {};
  const api = niv.api ? niv.api(sim, env) : {};
  const res = await lancerSandbox(code, niv.extract, env, api, logs);
  if (res.erreur) return { erreur: res.erreur, ligne: res.ligne, sim, scen };
  const vars = res.vars;
  if (niv.after) {
    const refus = niv.after(vars, sim, env);
    if (typeof refus === 'string') return { ok: false, message: refus, sim, scen };
  }
  if (sim.mordu) return { ok: false, message: theme.msgDanger, sim, scen };
  if (sim.horsLimites) return { ok: false, message: theme.msgHorsLimites, sim, scen };
  if (sim.tombee) return { ok: false, message: theme.msgChute(sim.frog.x), sim, scen };
  const verdict = niv.check ? niv.check(sim, vars, env, code) : true;
  if (verdict !== true) return { ok: false, message: verdict, sim, scen };
  return { ok: true, sim, scen, vars };
}

// Exécute le code du joueur sur tous les scénarios du niveau (async).
// Résout en { statut: 'succes'|'echec'|'erreur', message?, actions, vars, logs }.
// `actions` est la séquence d'animation du scénario affiché (le premier) ;
// elle est vide quand le code n'a même pas pu s'exécuter.
export async function executerNiveau(niv, code, theme = THEME_DEFAUT) {
  const logs = [];
  for (const r of niv.requis || []) {
    if (!r.re.test(code))
      return { statut: 'echec', message: '📏 ' + echapper(r.msg), logs, actions: [] };
  }
  const scens = niv.scenarios || [{ env: {}, etang: niv.etang, label: null }];
  const resultats = [];
  for (let i = 0; i < scens.length; i++) {
    const r = await executerScenario(niv, scens[i], code, i === 0 ? logs : null, theme);
    resultats.push(r);
    if (r.erreur) {
      // La ligne fautive (quand la pile permet de la retrouver) est
      // affichée dans le message ET renvoyée à part : l'éditeur la surligne.
      const ou = r.ligne ? `<b>Ligne ${r.ligne}</b> — ` : '';
      return {
        statut: 'erreur',
        message: '❌ ' + ou + echapper(r.erreur),
        ligne: r.ligne || null,
        logs,
        actions: [],
      };
    }
  }
  const rate = resultats.find(r => !r.ok);
  if (rate) {
    let m = echapper(rate.message);
    if (scens.length > 1 && rate.scen.label)
      m = `🧪 Situation testée : « ${echapper(rate.scen.label)} »<br>` + m;
    return { statut: 'echec', message: m, logs, actions: resultats[0].sim.actions };
  }
  return {
    statut: 'succes',
    logs,
    actions: resultats[0].sim.actions,
    vars: resultats[0].vars || {},
  };
}

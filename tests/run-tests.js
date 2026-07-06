// Tests du moteur et des niveaux (sans DOM ni React) : npm test
// executerScenario / executerNiveau sont async (promesses du monde 8) :
// le fichier utilise le await de premier niveau (package "type": "module").
import {
  MONDES, listeNiveaux, estDebloque, prochainNiveau, cleNiveau,
  themeDuMonde, mondesDePiste, badgeExos
} from '../src/levels.js';
import { executerScenario, executerNiveau, executerExtrait, compterLignes } from '../src/engine.js';

let echecs = 0;
const ko = (...args) => { console.log('KO :', ...args); echecs++; };

// 1-4. Contrat de chaque niveau : la solution officielle passe les
// "requis" et tous les scénarios ; le code initial ne réussit PAS.
for (const [mi, monde] of MONDES.entries()){
  const theme = themeDuMonde(monde);
  for (const [ni, niv] of monde.niveaux.entries()){
    const id = cleNiveau(mi, ni);
    const scens = niv.scenarios || [{ env: {}, etang: niv.etang, label: null }];

    (niv.requis || []).forEach(r => {
      if (!r.re.test(niv.solution)) ko(id, 'la solution ne passe pas le requis :', r.msg);
    });

    for (let si = 0; si < scens.length; si++){
      const r = await executerScenario(niv, scens[si], niv.solution, null, theme);
      if (r.erreur || !r.ok) ko(id, 'solution rejetée au scénario', si, ':', r.erreur || r.message);
    }

    if ((await executerNiveau(niv, niv.solution, theme)).statut !== 'succes')
      ko(id, 'executerNiveau ne valide pas la solution');

    if ((await executerNiveau(niv, niv.codeInitial, theme)).statut === 'succes')
      ko(id, 'le code initial passe le niveau !');

    // Mode défi ⚡ : quand un seuil existe, il doit être atteignable —
    // la solution officielle ne dépasse pas defiLignes lignes utiles.
    if (niv.defiLignes != null && compterLignes(niv.solution) > niv.defiLignes)
      ko(id, 'défi inatteignable : solution', compterLignes(niv.solution), '> defiLignes', niv.defiLignes);
  }
}

// 4bis. Contrat des micro-exercices (niveaux enrichis) : pour chaque exo
// de code, la solution passe son verifie() et le codeInitial NE le passe
// PAS (analogue au contrat solution-OK / codeInitial-KO des niveaux). Pour
// les QCM « prédire », l'option désignée par `bonne` doit exister.
async function exoPasse(exo, code){
  const res = await executerExtrait(code, exo.extract, exo.env || {});
  if (res.erreur) return false;
  // verifie peut appeler une fonction extraite : une récursion cassée
  // déborde la pile ici → on traite ça comme un échec, pas un crash.
  try { return exo.verifie(res.vars, code) === true; }
  catch { return false; }
}
for (const [mi, monde] of MONDES.entries()){
  for (const [ni, niv] of monde.niveaux.entries()){
    if (!Array.isArray(niv.exos)) continue;
    const id = cleNiveau(mi, ni);
    for (const [ei, exo] of niv.exos.entries()){
      const eid = `${id} exo ${ei + 1}`;
      if (!exo.enonce) ko(eid, 'énoncé manquant');
      if (exo.type === 'predire'){
        if (!Array.isArray(exo.options) || exo.options.length < 2)
          ko(eid, 'QCM : options manquantes');
        else if (exo.options[exo.bonne] === undefined)
          ko(eid, 'QCM : `bonne` ne pointe sur aucune option');
      } else {
        if (typeof exo.verifie !== 'function' || !Array.isArray(exo.extract))
          ko(eid, 'exo de code : verifie/extract manquant');
        else {
          if (!(await exoPasse(exo, exo.solution)))
            ko(eid, 'la solution de l\'exo ne passe pas verifie()');
          if (await exoPasse(exo, exo.codeInitial || ''))
            ko(eid, 'le codeInitial de l\'exo réussit déjà !');
        }
      }
    }
  }
}

// 4ter. Badge 🎯 : gagné seulement si TOUS les exos sont réussis du premier coup.
const nivExos = MONDES[0].niveaux[0]; // 1-1, enrichi (4 exos)
const tousPremierCoup = Object.fromEntries(nivExos.exos.map((_, i) => [i, { premierCoup: true }]));
const avecUneRate = { ...tousPremierCoup, 0: { premierCoup: false } };
if (!badgeExos(nivExos, tousPremierCoup)) ko('badge : devrait être gagné quand tout est du premier coup');
if (badgeExos(nivExos, avecUneRate)) ko('badge : ne doit PAS être gagné si un exo a été raté');
if (badgeExos(nivExos, {})) ko('badge : ne doit pas être gagné sans exos faits');
if (badgeExos(MONDES[0].niveaux[0], undefined) !== false) ko('badge : robuste à exosNiveau undefined');

// 5. Sécurité et messages d'erreur (sur le niveau 1-1)
const niv = MONDES[0].niveaux[0];
const scen = { env: {}, etang: niv.etang };

let r = await executerScenario(niv, scen, 'let position = 4; while(true){ }', null);
if (!r.erreur || !r.erreur.includes('infinie')) ko('garde anti-boucle :', r.erreur);

r = await executerScenario(niv, scen, 'function f(){ f(); } f(); let position = 4;', null);
if (!r.erreur || !r.erreur.includes('Récursion')) ko('erreur récursion :', r.erreur);

r = await executerScenario(niv, scen, 'let position = 4; await new Promise(() => {});', null);
if (!r.erreur || !r.erreur.includes('jamais')) ko('promesse jamais résolue :', r.erreur);

r = await executerScenario(niv, scen, 'let position = machinInconnu;', null);
if (!r.erreur || !r.erreur.includes('machinInconnu')) ko('erreur traduite :', r.erreur);

r = await executerScenario(niv, scen, 'let position = typeof document;', null);
// document est masqué -> typeof donne "undefined" -> refusé par after(), sans planter
if (r.erreur) ko('sandbox :', r.erreur);

r = await executerScenario(niv, scen, 'const a = 1; a = 2; let position = 4;', null);
if (!r.erreur || !r.erreur.includes('const')) ko('erreur const :', r.erreur);

r = await executerScenario(niv, scen, 'let position = 2;', null); // case 2 = eau
if (r.ok || !/Splash/.test(r.message || '')) ko('splash :', r.message);

const res = await executerNiveau(niv, 'let position = 4; console.log("coucou", 1 + 1);');
if (res.statut !== 'succes' || res.logs[0] !== 'coucou 2') ko('console capturée :', res.logs);

// parle(...) : outil de debug du joueur (équivalent console.log)
const resP = await executerNiveau(niv, 'let position = 4; parle("x vaut", 2 + 3);');
if (resP.statut !== 'succes' || resP.logs[0] !== 'x vaut 5') ko('parle() capturé :', resP.logs);

// 6. Mascottes : un personnage par monde JS (🐸🐢🐝🦫🐟🦉🦆🐉),
// la grenouille sur la piste Algo, et des thèmes complets.
const EMOJIS_JS = { 1: '🐸', 2: '🐢', 3: '🐝', 4: '🦫', 5: '🐟', 6: '🦉', 7: '🦆', 8: '🐉' };
MONDES.forEach(monde => {
  const m = monde.mascotte;
  if (!m || !m.emoji || !m.nom || !m.pouvoir)
    ko('monde', monde.id, 'mascotte incomplète (emoji, nom, pouvoir requis)');
  const t = themeDuMonde(monde);
  if (!t.butin || !t.obstacle || !t.danger || typeof t.msgChute !== 'function')
    ko('monde', monde.id, 'thème incomplet après fusion avec THEME_DEFAUT');
  const attendu = monde.piste === 'js' ? EMOJIS_JS[monde.id] : '🐸';
  if (m.emoji !== attendu)
    ko('monde', monde.id, ': mascotte', m.emoji, 'au lieu de', attendu);
});
{
  // La tortue avance sans condition -> chute dans l'eau au scénario « eau »,
  // et le message doit parler de la tortue, pas de la grenouille.
  const niv21 = MONDES[1].niveaux[0];
  const scenEau = niv21.scenarios[1];
  const r21 = await executerScenario(niv21, scenEau, 'avance();', null, themeDuMonde(MONDES[1]));
  if (r21.ok || !/tortue/.test(r21.message || '')) ko('thème tortue :', r21.message);
}
{
  // Le canard : les écouteurs branchés par le joueur sont bien déclenchés
  // par le niveau (3 clics simulés = 3 déplacements).
  const monde7 = mondesDePiste('js')[6];
  const niv71 = monde7.niveaux[0];
  const r71 = await executerNiveau(niv71, niv71.solution, themeDuMonde(monde7));
  const sauts = r71.actions.filter(a => a.type === 'saut').length;
  if (r71.statut !== 'succes' || sauts !== 3) ko('événements canard : 3 clics =', sauts, 'déplacements');
}

// 7. Progression : deux pistes indépendantes, déverrouillage séquentiel
const listeJs = listeNiveaux('js');
const listeAlgo = listeNiveaux('algo');
if (listeNiveaux().length !== listeJs.length + listeAlgo.length)
  ko('listeNiveaux() doit couvrir exactement les deux pistes');
if (listeJs.length === 0 || listeAlgo.length === 0) ko('une piste est vide !');

const aucun = new Set();
if (!estDebloque(0, 0, aucun)) ko('le niveau 1-1 doit être débloqué au départ');
if (estDebloque(0, 1, aucun)) ko('le niveau 1-2 doit être verrouillé au départ');
const apres11 = new Set(['1-1']);
if (!estDebloque(0, 1, apres11)) ko('le niveau 1-2 doit se débloquer après le 1-1');

const premierAlgoIdx = MONDES.findIndex(m => m.piste === 'algo');
if (!estDebloque(premierAlgoIdx, 0, aucun))
  ko('le premier niveau de la piste Algo doit être débloqué dès le départ (pistes indépendantes)');

// Chaque monde s'ouvre d'emblée : son 1er niveau est jouable sans finir le monde précédent.
if (!estDebloque(1, 0, aucun))
  ko('le 1er niveau du monde 2 doit être débloqué dès le départ (chaque monde ouvert)');
if (estDebloque(1, 1, aucun))
  ko('le 2e niveau du monde 2 doit rester verrouillé au départ');
if (!estDebloque(1, 1, new Set(['2-1'])))
  ko('le 2e niveau du monde 2 doit se débloquer après le 2-1');

const p = prochainNiveau(0, 4);
if (!p || p.mondeIdx !== 1 || p.niveauIdx !== 0) ko('après 1-5, le suivant doit être 2-1 :', p);

const dernierJs = listeJs[listeJs.length - 1];
if (prochainNiveau(dernierJs.mondeIdx, dernierJs.niveauIdx) !== null)
  ko('le dernier niveau JS ne doit pas avoir de suivant (fin de piste)');
const dernierAlgo = listeAlgo[listeAlgo.length - 1];
if (prochainNiveau(dernierAlgo.mondeIdx, dernierAlgo.niveauIdx) !== null)
  ko('le dernier niveau Algo ne doit pas avoir de suivant');

console.log(echecs === 0 ? 'TOUS LES TESTS OK' : 'ECHECS : ' + echecs);
if (echecs) process.exit(1);

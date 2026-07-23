// Monde 2 (piste algo). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, grenouille } from '../_helpers.js';

export default {
  id: 10,
  piste: 'algo',
  nom: 'Les accumulateurs',
  emoji: '➕',
  description: 'compteurs, sommes, moyenne, maximum',
  mascotte: grenouille(
    'Compter, additionner, trouver le plus grand… La grenouille accumule les résultats case après case dans une variable-tirelire.',
  ),
  memo: `
    <h3>Le patron accumulateur</h3>
    <pre>let acc = valeurDeDepart;      // 0 pour compter / sommer
for (const x of tableau) {
  // mise à jour de acc selon x
}</pre>
    <h3>Les quatre grands</h3>
    <pre>COMPTER    if (test) compteur += 1;
SOMMER     somme += x;
MOYENNE    somme / nombre     // choisir le BON dénominateur !
MAXIMUM    let max = t[0];
           if (x > max) max = x;   // (< pour le minimum)</pre>
    <h3>Pièges classiques</h3>
    <p>Ne jamais remettre l'accumulateur à zéro <b>dans</b> la boucle.
    Pour le maximum avec des négatifs : partir de <code>t[0]</code>, pas de 0.
    Une moyenne se divise par le nombre d'éléments réellement retenus.</p>`,
  niveaux: [
    {
      titre: 'Le compteur',
      lecon: `📖 Pour <b>compter</b>, on utilise un <b>accumulateur</b> : une variable qui démarre à 0
      et qu'on augmente à chaque fois qu'on rencontre ce qu'on cherche :
      <code>let compteur = 0;</code> … puis dans une boucle :
      <code>if (condition) { compteur = compteur + 1; }</code>
      <br><br>💼 <b>Dans une vraie appli :</b> « 3 messages non lus », « 12 résultats »,
      « 254 j'aime » : chaque badge chiffré que tu vois à l'écran est un compteur qui a
      parcouru une liste en comptant ce qui l'intéresse.`,
      objectif: `Le tableau <code>cases</code> décrit l'étang : chaque élément vaut <code>"mouche"</code> ou <code>"vide"</code>.
      Compte les mouches dans <code>compteur</code> — la vraie mouche attend sur la case de ce nombre !`,
      decortiquer: [
        {
          titre: 'Une variable-tirelire',
          code: `let compteur = 0;
for (const c of ["mouche", "vide", "mouche"]) {
  if (c === "mouche") compteur = compteur + 1;
}
// compteur vaut 2`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Un accumulateur qui <b>compte</b> démarre à… ?`,
          options: ['0', '1', 'le dernier élément'],
          bonne: 0,
          explication: 'On part de 0, puis on ajoute 1 à chaque élément trouvé.',
        },
        {
          type: 'completer',
          enonce: `Complète pour compter les nombres <b>&gt; 5</b> (attendu : 2).`,
          extract: ['compteur'],
          codeInitial:
            'let compteur = 0;\nfor (const n of [3, 8, 6, 2]) {\n  if (n > 5) compteur = compteur ___ 1;\n}',
          solution:
            'let compteur = 0;\nfor (const n of [3, 8, 6, 2]) {\n  if (n > 5) compteur = compteur + 1;\n}',
          verifie: v => v.compteur === 2 || 'Ajoute 1 au compteur : compteur = compteur + 1.',
          indice: 'compteur = compteur + 1;',
        },
        {
          type: 'bug',
          enonce: `Le <code>+ 1</code> est <b>hors</b> du if : tout est compté. Remets-le dans le if.`,
          extract: ['compteur'],
          codeInitial:
            'let compteur = 0;\nfor (const c of ["a", "b", "a"]) {\n  if (c === "a") {\n  }\n  compteur = compteur + 1;\n}',
          solution:
            'let compteur = 0;\nfor (const c of ["a", "b", "a"]) {\n  if (c === "a") {\n    compteur = compteur + 1;\n  }\n}',
          verifie: v => v.compteur === 2 || 'Ne compte que les "a" : mets l\'incrément DANS le if.',
          indice: "Déplace compteur = compteur + 1; à l'intérieur des accolades du if.",
        },
        {
          type: 'ecrire',
          enonce: `Compte combien de <b>0</b> il y a dans <code>[0, 3, 0, 0, 5]</code> (→ 3).`,
          extract: ['compteur'],
          codeInitial: 'let compteur = 0;\n// compte les 0 de [0, 3, 0, 0, 5]\n',
          solution:
            'let compteur = 0;\nfor (const n of [0, 3, 0, 0, 5]) {\n  if (n === 0) compteur = compteur + 1;\n}',
          verifie: (v, code) =>
            (v.compteur === 3 && /\bfor\b/.test(code)) || 'Il y a trois 0 dans le tableau.',
          indice: 'Parcours le tableau et fais +1 quand n === 0.',
        },
      ],
      codeInitial:
        '// Compte combien d\'éléments du tableau valent "mouche".\n\nlet compteur = 0;\n',
      indice:
        'Parcours le tableau avec for...of, et pour chaque élément égal à "mouche", fais compteur = compteur + 1.',
      solution:
        'let compteur = 0;\nfor (const c of cases) {\n  if (c === "mouche") {\n    compteur = compteur + 1;\n  }\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /\bif\b/, msg: 'Teste chaque élément avec un if !' },
      ],
      scenarios: [
        {
          label: '3 mouches dans le tableau',
          env: { cases: ['mouche', 'vide', 'mouche', 'mouche'] },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: '1 mouche dans le tableau',
          env: { cases: ['vide', 'mouche', 'vide'] },
          etang: etang(3, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['compteur'],
      after(v, sim, env) {
        const attendu = env.cases.filter(c => c === 'mouche').length;
        if (v.compteur !== attendu)
          return `Le tableau contient ${attendu} mouche(s), mais compteur vaut ${v.compteur}. N'oublie pas d'augmenter le compteur dans le if !`;
        allerA(sim, v.compteur, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le compte n'y est pas encore !";
      },
    },
    {
      titre: 'La somme',
      lecon: `📖 Même idée pour <b>additionner</b> : l'accumulateur démarre à 0
      et on lui <b>ajoute</b> chaque élément :
      <code>let somme = 0;</code>
      <code>for (const n of nombres) { somme += n; }</code>
      (<code>somme += n</code> est le raccourci de <code>somme = somme + n</code>.)
      <br><br>💼 <b>Dans une vraie appli :</b> le total du panier, la durée totale d'une
      playlist, les dépenses du mois : dès qu'un chiffre « résume » une liste, une somme
      a tourné quelque part. C'est l'accumulateur le plus utilisé au monde.`,
      objectif: `Le tableau <code>bonds</code> contient les longueurs des bonds prévus.
      Calcule leur <b>somme</b> : c'est la case exacte où la grenouille retombera — et où la mouche attend.`,
      decortiquer: [
        {
          titre: 'Accumuler une somme',
          code: `let somme = 0;
for (const n of [2, 3, 1]) {
  somme += n;   // raccourci de somme = somme + n
}
// somme vaut 6`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>somme += n</code> est le raccourci de… ?`,
          options: ['somme = n', 'somme = somme + n', 'somme + n'],
          bonne: 1,
          explication: '+= ajoute n à somme et range le résultat dans somme.',
        },
        {
          type: 'completer',
          enonce: `Complète le raccourci pour additionner (attendu : 15).`,
          extract: ['somme'],
          codeInitial: 'let somme = 0;\nfor (const n of [4, 5, 6]) {\n  somme ___ n;\n}',
          solution: 'let somme = 0;\nfor (const n of [4, 5, 6]) {\n  somme += n;\n}',
          verifie: v => v.somme === 15 || 'Ajoute chaque n : somme += n.',
          indice: 'Utilise += : somme += n;',
        },
        {
          type: 'bug',
          enonce: `La somme est <b>remise à zéro</b> à chaque tour : seul le dernier compte. Corrige.`,
          extract: ['somme'],
          codeInitial:
            'let somme = 0;\nfor (const n of [1, 2, 3]) {\n  somme = 0;\n  somme += n;\n}',
          solution: 'let somme = 0;\nfor (const n of [1, 2, 3]) {\n  somme += n;\n}',
          verifie: v =>
            v.somme === 6 || 'Enlève somme = 0; du corps : il efface le total à chaque tour.',
          indice: 'Supprime la ligne somme = 0; qui est DANS la boucle.',
        },
        {
          type: 'ecrire',
          enonce: `Additionne <code>[10, 20, 5]</code> dans <code>somme</code> (→ 35).`,
          extract: ['somme'],
          codeInitial: 'let somme = 0;\n// additionne [10, 20, 5]\n',
          solution: 'let somme = 0;\nfor (const n of [10, 20, 5]) {\n  somme += n;\n}',
          verifie: (v, code) => (v.somme === 35 && /\bfor\b/.test(code)) || '10 + 20 + 5 = 35.',
          indice: 'Parcours le tableau et fais somme += n.',
        },
      ],
      codeInitial: '// Additionne tous les éléments du tableau bonds.\n\nlet somme = 0;\n',
      indice: 'for (const b of bonds) { somme += b; }  — chaque élément est ajouté à la somme.',
      solution: 'let somme = 0;\nfor (const b of bonds) {\n  somme += b;\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /\+=|somme\s*=\s*somme\s*\+/, msg: 'Ajoute chaque élément à la somme : somme += b;' },
      ],
      scenarios: [
        {
          label: 'bonds vaut [2, 3, 1]',
          env: { bonds: [2, 3, 1] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
          ]),
        },
        {
          label: 'bonds vaut [1, 1]',
          env: { bonds: [1, 1] },
          etang: etang(4, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['somme'],
      after(v, sim, env) {
        const attendu = env.bonds.reduce((a, n) => a + n, 0);
        if (v.somme !== attendu)
          return `La somme des bonds vaut ${attendu}, mais somme vaut ${v.somme}.`;
        allerA(sim, v.somme, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La somme n'a pas mené la grenouille à la mouche.";
      },
    },
    {
      titre: 'La moyenne',
      lecon: `📖 La <b>moyenne</b> combine deux outils que tu connais :
      la <b>somme</b> de tous les éléments, divisée par leur <b>nombre</b> :
      <code>moyenne = somme / tableau.length</code>
      C'est l'algorithme derrière toutes les moyennes de notes ! 📝
      <br><br>💼 <b>Dans une vraie appli :</b> les « ★★★★☆ 4,2 » d'une boutique, le temps
      moyen de livraison, la note d'un film : autant de moyennes. Et le piège du métier est
      toujours le même : diviser par le <b>bon</b> nombre (les avis reçus, pas les visiteurs !).`,
      objectif: `Le tableau <code>notes</code> contient les notes de saut de la grenouille.
      Calcule la <b>moyenne</b> : la mouche du jury attend sur cette case.`,
      decortiquer: [
        {
          titre: 'Somme divisée par le nombre',
          code: `let notes = [4, 8, 6];
let somme = 0;
for (const n of notes) somme += n;   // 18
let moyenne = somme / notes.length;  // 18 / 3 = 6`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `La moyenne, c'est… ?`,
          options: ['la somme', "la somme divisée par le nombre d'éléments", 'le maximum'],
          bonne: 1,
          explication: "On additionne tout, puis on divise par combien il y a d'éléments.",
        },
        {
          type: 'completer',
          enonce: `Complète pour diviser par le <b>nombre d'éléments</b> (attendu : 4).`,
          extract: ['moyenne'],
          codeInitial: 'let t = [2, 4, 6];\nlet somme = 12;\nlet moyenne = somme / t.___;',
          solution: 'let t = [2, 4, 6];\nlet somme = 12;\nlet moyenne = somme / t.length;',
          verifie: v => v.moyenne === 4 || 'Divise par t.length (3) : 12 / 3 = 4.',
          indice: "Le nombre d'éléments, c'est t.length.",
        },
        {
          type: 'bug',
          enonce: `Le joueur divise par <b>3</b> en dur, mais le tableau a 4 éléments. Corrige.`,
          extract: ['moyenne'],
          codeInitial:
            'let notes = [3, 5, 4, 8];\nlet somme = 0;\nfor (const n of notes) somme += n;\nlet moyenne = somme / 3;',
          solution:
            'let notes = [3, 5, 4, 8];\nlet somme = 0;\nfor (const n of notes) somme += n;\nlet moyenne = somme / notes.length;',
          verifie: v => v.moyenne === 5 || 'Divise par notes.length (4), pas par 3 : 20 / 4 = 5.',
          indice: 'Remplace / 3 par / notes.length.',
        },
        {
          type: 'ecrire',
          enonce: `Calcule la <b>moyenne</b> de <code>[10, 20, 30]</code> dans <code>moyenne</code> (→ 20).`,
          extract: ['moyenne'],
          codeInitial: 'let notes = [10, 20, 30];\n// let moyenne = ...\n',
          solution:
            'let notes = [10, 20, 30];\nlet somme = 0;\nfor (const n of notes) somme += n;\nlet moyenne = somme / notes.length;',
          verifie: (v, code) =>
            (v.moyenne === 20 && /\.length/.test(code)) || '(10 + 20 + 30) / 3 = 20.',
          indice: 'Fais la somme, puis divise par notes.length.',
        },
      ],
      codeInitial:
        "// Calcule la moyenne : la somme divisée par le nombre d'éléments.\n\nlet moyenne = 0;\n",
      indice:
        "Fais d'abord la somme avec une boucle, puis divise : let moyenne = somme / notes.length;",
      solution:
        'let somme = 0;\nfor (const n of notes) {\n  somme += n;\n}\nlet moyenne = somme / notes.length;',
      requis: [
        { re: /\.length/, msg: "Divise par le nombre d'éléments : notes.length !" },
        { re: /\//, msg: 'La moyenne demande une division !' },
      ],
      scenarios: [
        {
          label: 'notes vaut [4, 8, 6]',
          env: { notes: [4, 8, 6] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
          ]),
        },
        {
          label: 'notes vaut [2, 4]',
          env: { notes: [2, 4] },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['moyenne'],
      after(v, sim, env) {
        const attendu = env.notes.reduce((a, n) => a + n, 0) / env.notes.length;
        if (v.moyenne !== attendu)
          return `La moyenne de [${env.notes.join(', ')}] vaut ${attendu}, mais moyenne vaut ${v.moyenne}.`;
        allerA(sim, v.moyenne, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La moyenne n'est pas encore la bonne !";
      },
    },
    {
      titre: 'Le maximum',
      lecon: `📖 Pour trouver le <b>plus grand élément</b>, l'accumulateur est un « record » :
      on part du premier élément, puis on compare chaque élément au record —
      s'il est plus grand, il devient le nouveau record :
      <code>let max = t[0];</code> … <code>if (n &gt; max) { max = n; }</code>
      <br><br>💼 <b>Dans une vraie appli :</b> le meilleur score du classement, le produit le
      plus vendu, le pic de connexions de la journée — le patron « record à battre » les
      trouve tous. Le même algorithme avec <code>&lt;</code> donne le minimum : prix le plus
      bas, plus court chemin…`,
      objectif: `Le tableau <code>positions</code> contient des cases de l'étang.
      Trouve la <b>plus grande</b> avec une boucle et un if — sans <code>Math.max</code>, c'est toi l'algorithme !`,
      decortiquer: [
        {
          titre: 'Garder le record',
          code: `let t = [3, 7, 2];
let max = t[0];          // record de départ = 1er élément
for (const n of t) {
  if (n > max) max = n;  // bat le record
}
// max vaut 7`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Pour trouver le maximum, le « record » démarre à… ?`,
          options: ['0', 'le premier élément', 'le dernier élément'],
          bonne: 1,
          explication: 'Partir du 1er élément marche toujours, même avec des nombres négatifs.',
        },
        {
          type: 'completer',
          enonce: `Complète la comparaison pour garder le plus grand (attendu : 9).`,
          extract: ['max'],
          codeInitial:
            'let t = [4, 9, 1, 6];\nlet max = t[0];\nfor (const n of t) {\n  if (n ___ max) max = n;\n}',
          solution:
            'let t = [4, 9, 1, 6];\nlet max = t[0];\nfor (const n of t) {\n  if (n > max) max = n;\n}',
          verifie: v => v.max === 9 || "Garde n s'il est plus grand : if (n > max).",
          indice: 'Compare avec > : if (n > max).',
        },
        {
          type: 'bug',
          enonce: `Le record démarre à <b>0</b> : avec des nombres négatifs, ça échoue. Corrige.`,
          extract: ['max'],
          codeInitial:
            'let t = [-3, -7, -2];\nlet max = 0;\nfor (const n of t) {\n  if (n > max) max = n;\n}',
          solution:
            'let t = [-3, -7, -2];\nlet max = t[0];\nfor (const n of t) {\n  if (n > max) max = n;\n}',
          verifie: v =>
            v.max === -2 || 'Démarre le record à t[0] (pas 0) : le plus grand ici est -2.',
          indice: 'let max = t[0];',
        },
        {
          type: 'ecrire',
          enonce: `Trouve le <b>maximum</b> de <code>[5, 2, 9, 4]</code> dans <code>max</code> (→ 9).`,
          extract: ['max'],
          codeInitial: 'let t = [5, 2, 9, 4];\n// let max = ...\n',
          solution:
            'let t = [5, 2, 9, 4];\nlet max = t[0];\nfor (const n of t) {\n  if (n > max) max = n;\n}',
          verifie: (v, code) =>
            (v.max === 9 && /\bfor\b/.test(code) && /\bif\b/.test(code)) || 'Le plus grand est 9.',
          indice: 'Pars de t[0], puis if (n > max) max = n;',
        },
      ],
      codeInitial:
        '// Trouve la plus grande valeur du tableau positions,\n// avec une boucle et une comparaison.\n\nlet max = 0;\n',
      indice: 'let max = positions[0]; puis pour chaque p du tableau : if (p > max) { max = p; }',
      solution:
        'let max = positions[0];\nfor (const p of positions) {\n  if (p > max) {\n    max = p;\n  }\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /\bif\b/, msg: 'Compare chaque élément au record avec un if !' },
        { re: /[<>]/, msg: 'Il faut une comparaison avec < ou > !' },
      ],
      scenarios: [
        {
          label: 'positions vaut [3, 7, 2]',
          env: { positions: [3, 7, 2] },
          etang: etang(9, 1, 0, 0, [
            [0, 0],
            [7, 0, 'mouche'],
          ]),
        },
        {
          label: 'positions vaut [5, 1, 4]',
          env: { positions: [5, 1, 4] },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [5, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['max'],
      after(v, sim, env) {
        const attendu = Math.max(...env.positions);
        if (v.max !== attendu)
          return `Le plus grand élément est ${attendu}, mais max vaut ${v.max}.`;
        allerA(sim, v.max, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le record n'est pas encore battu !";
      },
      bravo() {
        return '🎉 Le record est battu ! Dernier saut : le PROJET du rapport du jury 🐸';
      },
    },
    {
      titre: 'PROJET — Le rapport du jury',
      lecon: `➕ Concours de saut à l'étang ! Le jury te tend la feuille de mesures — certaines
      valent 0 (saut raté 💦) — et exige <b>quatre chiffres</b> : sauts réussis, distance
      totale, record, et moyenne <b>par saut réussi</b>. Le secret du pro : les trois
      accumulateurs avancent ensemble, dans <b>une seule boucle</b>.
      <br><br>💼 <b>Dans une vraie appli :</b> c'est un tableau de bord : visites totales,
      visiteurs uniques, pic d'audience, panier moyen — quatre indicateurs calculés en un
      seul passage sur les données (les parcourir quatre fois coûterait quatre fois plus
      cher). Ce projet rassemble <b>tout le monde 2</b> : compteur, somme, maximum, moyenne.`,
      objectif: `Dans <b>une seule</b> boucle sur <code>sauts</code> : compte les
      <code>reussis</code> (les sauts <b>&gt; 0</b>), accumule le <code>total</code>, garde le
      <code>record</code>. Après la boucle, calcule <code>moyenne</code> = total divisé par
      le nombre de sauts <b>réussis</b> (pas par la taille du tableau !). La grenouille
      sautera sur la case du record 🪰.`,
      decortiquer: [
        {
          titre: 'Trois accumulateurs, un seul parcours',
          code: `let compteur = 0, somme = 0, record = 0;
for (const x of mesures) {
  if (x > 0) compteur += 1;   // 1er accumulateur
  somme += x;                 // 2e
  if (x > record) record = x; // 3e
}
// Un seul passage sur les données : trois réponses.`,
        },
        {
          titre: 'La moyenne de QUOI ?',
          code: `const sauts = [4, 0, 8];   // un raté au milieu
somme / sauts.length   // 4  ← moyenne par TENTATIVE
somme / reussis        // 6  ← moyenne par saut RÉUSSI
// Deux moyennes justes… qui ne répondent pas à la
// même question. Choisir le dénominateur, c'est
// choisir ce qu'on mesure.`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>let n = 0;
          for (const x of [2, 0, 3]) { if (x &gt; 0) n += 1; }</code> — que vaut <code>n</code> ?`,
          options: ['3', '2', '5'],
          bonne: 1,
          explication: 'Le 0 ne passe pas le test : seuls 2 et 3 sont comptés, n vaut 2.',
        },
        {
          type: 'refactoriser',
          enonce: `Trois boucles pour trois chiffres… alors qu'une seule suffit ! Fusionne-les
          en <b>un seul</b> parcours (mêmes résultats : total 8, reussis 2, record 5).`,
          env: { sauts: [3, 0, 5] },
          codeInitial:
            'let total = 0;\nfor (const s of sauts) total += s;\nlet reussis = 0;\nfor (const s of sauts) {\n  if (s > 0) reussis += 1;\n}\nlet record = 0;\nfor (const s of sauts) {\n  if (s > record) record = s;\n}',
          solution:
            'let total = 0;\nlet reussis = 0;\nlet record = 0;\nfor (const s of sauts) {\n  total += s;\n  if (s > 0) reussis += 1;\n  if (s > record) record = s;\n}',
          extract: ['total', 'reussis', 'record'],
          verifie: (v, code) => {
            if ((code.match(/\bfor\b/g) || []).length !== 1)
              return 'Une SEULE boucle doit rester : les trois accumulateurs avancent ensemble.';
            if (v.total !== 8 || v.reussis !== 2 || v.record !== 5)
              return 'Le comportement a changé ! Attendu : total 8, reussis 2, record 5.';
            return true;
          },
          indice:
            'Déclare les trois variables avant, puis une seule boucle qui fait les trois mises à jour.',
        },
        {
          type: 'lire',
          enonce: `Lis le relevé des pluies <b>en entier</b>, puis remplace les trois
          <code>___</code> : le raccourci d'accumulation, la propriété qui compte les jours,
          et la variable affichée.`,
          codeInitial: `// ── Le relevé des pluies ─────────────────
const pluies = [2, 0, 4, 6];
let total = 0;
let joursSecs = 0;

for (const p of pluies) {
  total ___ p;               // accumuler la pluie
  if (p === 0) joursSecs = joursSecs + 1;
}

// La moyenne par jour (TOUS les jours comptent, ici)
const parJour = total / pluies.___;

parle("Total " + total + " mm, moyenne " + ___);`,
          solution: `const pluies = [2, 0, 4, 6];
let total = 0;
let joursSecs = 0;
for (const p of pluies) {
  total += p;
  if (p === 0) joursSecs = joursSecs + 1;
}
const parJour = total / pluies.length;
parle("Total " + total + " mm, moyenne " + parJour);`,
          extract: ['total', 'joursSecs', 'parJour'],
          verifie: (v, code) => {
            if (v.total !== 12) return 'total doit valoir 12 (accumule avec +=).';
            if (v.joursSecs !== 1) return 'Un seul jour sec (le 0).';
            if (v.parJour !== 3) return 'parJour = 12 / 4 = 3 (divise par pluies.length).';
            if (!/parle\s*\([^)]*parJour\s*\)/.test(code))
              return 'Le dernier trou : affiche la variable parJour.';
            return true;
          },
          indice: "Trous dans l'ordre : += , length, parJour.",
        },
        {
          type: 'predire',
          enonce: `Sauts mesurés : <code>[4, 0, 8]</code>. La moyenne <b>par saut réussi</b>
          vaut… ?`,
          options: ['4', '6', '12'],
          bonne: 1,
          explication:
            'Deux sauts réussis (4 et 8) : (4 + 8) / 2 = 6. Diviser par 3 (les tentatives) donnerait 4 — une autre réponse, à une autre question.',
        },
      ],
      codeInitial: `// ─── LE RAPPORT DU JURY ─────────────────────────────
// sauts : les longueurs mesurées. 0 = saut raté 💦
// Quatre chiffres exigés, UNE seule boucle !

let reussis = 0;   // combien de sauts > 0 ?
let total = 0;     // la distance totale
let record = 0;    // le plus long saut

for (const s of sauts) {
  // à toi : compter, additionner, battre le record
}

// La moyenne… par saut RÉUSSI (pas par tentative !)
let moyenne = 0;
`,
      indice:
        'Dans la boucle : if (s > 0) reussis += 1; puis total += s; puis if (s > record) record = s;. Après la boucle : moyenne = total / reussis;',
      solution: `let reussis = 0;
let total = 0;
let record = 0;

for (const s of sauts) {
  if (s > 0) reussis += 1;
  total += s;
  if (s > record) record = s;
}

let moyenne = total / reussis;`,
      requis: [
        { re: /\bfor\b/, msg: 'Parcours les sauts avec une boucle !' },
        { re: /\+=|total\s*=\s*total\s*\+/, msg: 'Accumule le total avec += !' },
        { re: /\bif\b/, msg: 'Le compteur et le record demandent des if !' },
      ],
      scenarios: [
        {
          label: 'sauts [3, 0, 5, 4] → record 5',
          env: { sauts: [3, 0, 5, 4] },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [5, 0, 'mouche'],
          ]),
        },
        {
          label: 'sans raté : [2, 4] → record 4',
          env: { sauts: [2, 4] },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [4, 0, 'mouche'],
          ]),
        },
        {
          label: 'deux ratés : [0, 6, 0, 2, 4] → record 6',
          env: { sauts: [0, 6, 0, 2, 4] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['reussis', 'total', 'record', 'moyenne'],
      after(v, sim, env) {
        const reussis = env.sauts.filter(s => s > 0).length;
        const total = env.sauts.reduce((a, s) => a + s, 0);
        const record = Math.max(...env.sauts);
        if (v.reussis !== reussis)
          return `reussis vaut ${v.reussis}, mais il y a ${reussis} saut(s) > 0.`;
        if (v.total !== total) return `total vaut ${v.total}, mais la somme fait ${total}.`;
        if (v.record !== record)
          return `record vaut ${v.record}, mais le plus long saut fait ${record}.`;
        if (v.moyenne !== total / reussis)
          return `moyenne vaut ${v.moyenne} : divise le total (${total}) par les sauts RÉUSSIS (${reussis}), pas par la taille du tableau.`;
        allerA(sim, v.record, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return 'Le rapport a un chiffre faux — le jury attend toujours.';
      },
      bravo(v) {
        return `➕🏅 Rapport accepté : ${v.reussis} sauts réussis, ${v.total} cases au total,
        record à ${v.record}, moyenne ${v.moyenne} ! Quatre indicateurs, un seul parcours des
        données : le réflexe des tableaux de bord. Fin du monde des accumulateurs 🐸`;
      },
    },
  ],
};

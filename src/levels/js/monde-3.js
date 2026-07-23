// Monde 3 (piste js). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA } from '../_helpers.js';

export default {
  id: 3,
  piste: 'js',
  nom: 'Les boucles',
  emoji: '🔁',
  description: 'for, while, do...while, break/continue, for...of',
  mascotte: {
    emoji: '🐝',
    nom: "l'abeille",
    verbe: 'vole()',
    butin: '🌸',
    obstacle: '🕸️',
    pouvoir:
      "L'abeille butine en boucle ! De fleur en fleur 🌸, elle récolte le pollen sans que tu réécrives ton code — mais gare aux toiles d'araignée 🕸️ !",
    bulleMiam: 'Du pollen ! 🌸',
    bulleOuille: 'Une toile ! 😵',
    msgHorsLimites: "😱 L'abeille s'est envolée hors de l'étang ! Vérifie tes valeurs.",
    msgChute: x =>
      `💦 Splash ! L'abeille est tombée dans l'eau (case ${x}), les ailes trempées. Elle ne peut se poser que sur les nénuphars !`,
  },
  memo: `
    <h3>Répéter</h3>
    <pre>for (let i = 0; i &lt; 5; i++) { … }   // 5 tours : i vaut 0 à 4
while (condition) { … }             // tant que c'est vrai
do { … } while (condition);         // teste APRÈS : au moins 1 tour
for (const x of tableau) { … }      // chaque élément, sans compteur</pre>
    <h3>Contrôler</h3>
    <pre>break;      // sort de la boucle immédiatement
continue;   // abandonne ce tour, passe au suivant</pre>
    <h3>Patrons utiles</h3>
    <pre>let total = 0;                       // ACCUMULER
for (const n of t) total = total + n;

for (const n of t) {                 // CHERCHER puis s'arrêter
  if (n > 5) { trouve = n; break; }
}</pre>
    <h3>Pièges classiques</h3>
    <p><code>i &lt; 5</code> fait 5 tours (0 à 4), <code>i &lt;= 5</code> en fait 6.
    Un <code>while</code> dont la condition ne devient jamais fausse ne s'arrête
    jamais. <code>for...of</code> donne les valeurs, <code>for...in</code> les index.</p>`,
  niveaux: [
    {
      titre: 'La boucle for',
      lecon: `📖 Une <b>boucle</b> répète des instructions. La boucle <code>for</code> :
      <code>for (let i = 0; i &lt; 5; i++) { ... }</code>
      → « pars de i = 0, continue tant que i &lt; 5, et ajoute 1 à i à chaque tour ».
      Le bloc entre accolades s'exécute donc 5 fois.
      <br><br>💼 <b>Dans une vraie appli :</b> afficher les 20 produits d'une page, envoyer un
      rappel à chaque abonné, retenter 3 fois une connexion : dès qu'on ferait un copier-coller,
      on écrit une boucle à la place. Copier-coller du code, c'est copier-coller ses futurs bugs.`,
      objectif: `La fleur 🌸 est sur la case 5. Plutôt que d'écrire <code>vole()</code> cinq fois,
      écris une <b>boucle for</b> qui appelle <code>vole()</code> 5 fois !`,
      decortiquer: [
        {
          titre: 'Répéter avec for',
          code: `for (let i = 0; i < 3; i++) {   // pars de 0, tant que i<3, +1 par tour
  // i vaut 0, puis 1, puis 2
}
// le bloc s'exécute 3 fois`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Combien de fois s'exécute <code>for (let i = 0; i &lt; 4; i++)</code> ?`,
          options: ['3', '4', '5'],
          bonne: 1,
          explication: 'i prend les valeurs 0, 1, 2, 3 (tant que i < 4) : 4 tours.',
        },
        {
          type: 'completer',
          enonce: `Complète la limite pour faire <b>5 tours</b> (n doit valoir 5).`,
          extract: ['n'],
          codeInitial: 'let n = 0;\nfor (let i = 0; i < ___; i++) {\n  n = n + 1;\n}',
          solution: 'let n = 0;\nfor (let i = 0; i < 5; i++) {\n  n = n + 1;\n}',
          verifie: v => v.n === 5 || 'La boucle doit tourner 5 fois : n vaut ' + v.n + '.',
          indice: 'Pour 5 tours en partant de 0, la condition est i < 5.',
        },
        {
          type: 'bug',
          enonce: `Cette boucle ne s'arrête jamais : le compteur va dans le mauvais sens. Corrige.`,
          extract: ['n'],
          codeInitial: 'let n = 0;\nfor (let i = 0; i < 3; i--) {\n  n = n + 1;\n}',
          solution: 'let n = 0;\nfor (let i = 0; i < 3; i++) {\n  n = n + 1;\n}',
          verifie: (v, code) =>
            (v.n === 3 && /i\+\+/.test(code)) || 'Le compteur doit AUGMENTER : utilise i++.',
          indice: 'i-- diminue i, donc i < 3 reste toujours vrai. Mets i++.',
        },
        {
          type: 'ecrire',
          enonce: `Écris une boucle <code>for</code> qui exécute <b>6 fois</b> <code>pas = pas + 1</code>.`,
          extract: ['pas'],
          codeInitial: 'let pas = 0;\n// ta boucle for ici\n',
          solution: 'let pas = 0;\nfor (let i = 0; i < 6; i++) {\n  pas = pas + 1;\n}',
          verifie: (v, code) =>
            (v.pas === 6 && /\bfor\b/.test(code)) || 'Après 6 tours, pas doit valoir 6.',
          indice: 'for (let i = 0; i < 6; i++) { pas = pas + 1; }',
        },
      ],
      codeInitial:
        "// vole() avance l'abeille d'une case.\n// Remplace ces appels par une boucle qui vole 5 fois !\n\nvole();\n",
      indice:
        "for (let i = 0; i < 5; i++) { vole(); }  — le bloc entre accolades s'exécute 5 fois.",
      solution: 'for (let i = 0; i < 5; i++) {\n  vole();\n}',
      requis: [{ re: /\bfor\s*\(/, msg: 'Utilise une boucle for ( ... ) { ... } !' }],
      etang: etang(7, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0],
        [4, 0],
        [5, 0, 'mouche'],
      ]),
      api(sim) {
        return { vole: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
      },
      check(sim) {
        if (sim.frog.x === 5 && sim.mangees > 0) return true;
        return `L'abeille s'est arrêtée sur la case ${sim.frog.x} au lieu de la case 5. Compte les tours de ta boucle !`;
      },
    },
    {
      titre: 'La boucle while',
      lecon: `📖 La boucle <code>while</code> répète <b>tant qu'une condition est vraie</b> :
      <code>while (condition) { ... }</code>
      On l'utilise quand on ne sait pas d'avance combien de tours il faudra.
      ⚠️ Si la condition ne devient jamais fausse… boucle infinie !
      <br><br>💼 <b>Dans une vraie appli :</b> « télécharge tant qu'il reste des morceaux »,
      « redemande tant que la réponse est invalide » : le <code>while</code> gère tout ce dont
      la durée dépend des données, pas d'un nombre connu d'avance. Et la boucle infinie qui
      fige un onglet est un bug si célèbre qu'un site d'entraide s'appelle… Stack Overflow.`,
      objectif: `La fonction <code>position()</code> te donne la case actuelle de l'abeille.
      Avec un <code>while</code>, fais-la voler <b>tant que</b> <code>position()</code> est plus petite que 6.`,
      decortiquer: [
        {
          titre: 'Répéter tant que…',
          code: `let n = 0;
while (n < 3) {    // répète TANT QUE la condition est vraie
  n = n + 1;       // n : 1, 2, 3
}
// 3 < 3 est faux → on sort. n vaut 3`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Après <code>let n = 0; while (n &lt; 3) { n++; }</code>, que vaut <code>n</code> ?`,
          options: ['2', '3', "l'infini"],
          bonne: 1,
          explication: "n monte à 3 ; comme 3 < 3 est faux, la boucle s'arrête. n vaut 3.",
        },
        {
          type: 'completer',
          enonce: `Complète la condition pour s'arrêter quand <code>x</code> atteint <b>5</b>.`,
          extract: ['x'],
          codeInitial: 'let x = 0;\nwhile (x ___ 5) {\n  x = x + 1;\n}',
          solution: 'let x = 0;\nwhile (x < 5) {\n  x = x + 1;\n}',
          verifie: (v, code) =>
            (v.x === 5 && /</.test(code)) || 'La boucle doit tourner tant que x < 5.',
          indice: 'Continue tant que x est plus petit que 5 : x < 5.',
        },
        {
          type: 'bug',
          enonce: `Cette boucle tourne à l'infini : il manque quelque chose dans le corps. Corrige.`,
          extract: ['n'],
          codeInitial: 'let n = 0;\nwhile (n < 3) {\n  // le corps ne change pas n\n}',
          solution: 'let n = 0;\nwhile (n < 3) {\n  n = n + 1;\n}',
          verifie: v =>
            v.n === 3 || 'Sans faire avancer n, la condition reste vraie pour toujours.',
          indice: 'Ajoute n = n + 1; dans le corps, sinon n reste à 0.',
        },
        {
          type: 'ecrire',
          enonce: `Avec un <code>while</code>, ajoute <b>3</b> à <code>somme</code> tant qu'elle est <b>&lt; 10</b> (pars de 0).`,
          extract: ['somme'],
          codeInitial: 'let somme = 0;\n// ton while ici\n',
          solution: 'let somme = 0;\nwhile (somme < 10) {\n  somme = somme + 3;\n}',
          verifie: (v, code) =>
            (v.somme === 12 && /\bwhile\b/.test(code)) ||
            'somme monte 3 par 3 : 3, 6, 9, 12 (elle dépasse 10 au dernier tour).',
          indice: 'while (somme < 10) { somme = somme + 3; }',
        },
      ],
      codeInitial:
        "// position() te donne la case actuelle de l'abeille.\n// vole() avance d'une case.\n// Tant que position() < 6, vole !\n\nvole();\nvole();\n",
      indice:
        "while (position() < 6) { vole(); }  — la boucle s'arrête toute seule quand l'abeille atteint la case 6.",
      solution: 'while (position() < 6) {\n  vole();\n}',
      requis: [{ re: /\bwhile\s*\(/, msg: 'Utilise une boucle while ( ... ) { ... } !' }],
      etang: etang(8, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0],
        [4, 0],
        [5, 0],
        [6, 0, 'mouche'],
      ]),
      api(sim) {
        return {
          vole: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
          position: () => sim.frog.x,
        };
      },
      check(sim) {
        if (sim.frog.x === 6 && sim.mangees > 0) return true;
        return `L'abeille est sur la case ${sim.frog.x}, mais la fleur est sur la case 6. Vérifie la condition de ton while !`;
      },
    },
    {
      titre: 'Utiliser le compteur i',
      lecon: `📖 Le compteur <code>i</code> de la boucle n'est pas qu'un simple compteur :
      on peut <b>l'utiliser dans les calculs</b> du bloc !
      <code>for (let i = 1; i &lt;= 3; i++) { console.log(i * 10); }</code>
      → affiche 10, 20, 30. À chaque tour, i change, donc le calcul change.
      <br><br>💼 <b>Dans une vraie appli :</b> le compteur numérote les lignes d'un tableau,
      calcule la position de chaque vignette d'une galerie, génère les boutons « page 1, 2, 3… »
      d'une pagination. Dès que le résultat dépend du numéro du tour, <code>i</code> travaille.`,
      objectif: `Les nénuphars sont sur les cases <b>2, 4, 6 et 8</b> — les doubles de 1, 2, 3 et 4 !
      Écris une boucle où <code>i</code> va de 1 à 4, et appelle <code>voleA(i * 2)</code>.`,
      decortiquer: [
        {
          titre: 'Le compteur sert dans les calculs',
          code: `for (let i = 1; i <= 3; i++) {
  // i vaut 1, puis 2, puis 3
  // i * 10 donne 10, 20, 30 : le calcul suit i
}`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>for (let i = 1; i &lt;= 3; i++) console.log(i * 10);</code> affiche… ?`,
          options: ['10 20 30', '1 2 3', '30'],
          bonne: 0,
          explication: 'À chaque tour i change (1, 2, 3), donc i * 10 donne 10, 20, 30.',
        },
        {
          type: 'completer',
          enonce: `Complète pour additionner les valeurs de <code>i</code> (1+2+3+4 = 10).`,
          extract: ['s'],
          codeInitial: 'let s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s = s + ___;\n}',
          solution: 'let s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s = s + i;\n}',
          verifie: (v, code) =>
            (v.s === 10 && /\bi\b/.test(code)) || 'Ajoute le compteur i à chaque tour : s = s + i.',
          indice: 'Utilise i : s = s + i;',
        },
        {
          type: 'bug',
          enonce: `Le joueur veut additionner 1 à 4, mais oublie le dernier tour. Corrige la condition.`,
          extract: ['s'],
          codeInitial: 'let s = 0;\nfor (let i = 1; i < 4; i++) {\n  s = s + i;\n}',
          solution: 'let s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s = s + i;\n}',
          verifie: v =>
            v.s === 10 || "i < 4 s'arrête à 3 : il manque le tour où i vaut 4. (s = " + v.s + ')',
          indice: 'Pour inclure 4, la condition doit être i <= 4.',
        },
        {
          type: 'ecrire',
          enonce: `Boucle où <code>i</code> va de 1 à 5 ; ajoute <code>i * i</code> à <code>carres</code> (1+4+9+16+25).`,
          extract: ['carres'],
          codeInitial: 'let carres = 0;\n// ta boucle ici\n',
          solution:
            'let carres = 0;\nfor (let i = 1; i <= 5; i++) {\n  carres = carres + i * i;\n}',
          verifie: (v, code) =>
            (v.carres === 55 && /\bfor\b/.test(code)) || 'La somme des carrés de 1 à 5 vaut 55.',
          indice: 'for (let i = 1; i <= 5; i++) { carres = carres + i * i; }',
        },
      ],
      codeInitial:
        "// voleA(n) fait voler l'abeille directement sur la case n.\n// Les nénuphars sont sur les cases 2, 4, 6, 8.\n\nvoleA(2);\n",
      indice:
        'for (let i = 1; i <= 4; i++) { voleA(i * 2); }  — quand i vaut 1 elle vole en 2, quand i vaut 2 elle vole en 4…',
      solution: 'for (let i = 1; i <= 4; i++) {\n  voleA(i * 2);\n}',
      requis: [
        { re: /\bfor\s*\(/, msg: 'Utilise une boucle for !' },
        { re: /voleA\s*\(\s*i\b/, msg: "Utilise le compteur i dans l'appel : voleA(i * 2) !" },
      ],
      etang: etang(9, 1, 0, 0, [
        [0, 0],
        [2, 0],
        [4, 0],
        [6, 0],
        [8, 0, 'mouche'],
      ]),
      api(sim) {
        return { voleA: x => allerA(sim, x, 0) };
      },
      check(sim) {
        if (sim.frog.x === 8 && sim.mangees > 0) return true;
        return `L'abeille est sur la case ${sim.frog.x} au lieu de la case 8. Sa trajectoire doit être 2, 4, 6, 8 !`;
      },
    },
    {
      titre: 'Sauter un tour : continue',
      lecon: `📖 Deux mots-clés contrôlent les boucles de l'intérieur :
      <code>break</code> <b>arrête</b> la boucle immédiatement,
      <code>continue</code> <b>saute au tour suivant</b> sans finir le tour en cours.
      <code>for (...) { if (i === 3) continue; ... }</code> → le tour où i vaut 3 est ignoré.
      <br><br>💼 <b>Dans une vraie appli :</b> <code>continue</code> filtre en passant : lors d'un
      import de contacts, on saute les lignes vides ou mal formées au lieu de faire planter tout
      l'import. « Ignorer ce cas et passer au suivant » est un réflexe de code robuste.`,
      objectif: `L'abeille doit visiter les cases 1 à 6… mais une toile d'araignée 🕸️ bloque la case <b>3</b> !
      Boucle de 1 à 6 avec <code>voleA(i)</code>, et utilise <code>continue</code> pour ignorer la case 3.`,
      decortiquer: [
        {
          titre: "Contrôler la boucle de l'intérieur",
          code: `for (let i = 0; i < 5; i++) {
  if (i === 2) continue;   // saute SEULEMENT le tour où i vaut 2
  // break; arrêterait TOUTE la boucle
}`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Dans une boucle, <code>continue</code> fait… ?`,
          options: ['arrête la boucle', 'saute au tour suivant', 'recommence à zéro'],
          bonne: 1,
          explication: 'continue abandonne le tour en cours et passe directement au suivant.',
        },
        {
          type: 'predire',
          enonce: `Et <code>break</code> fait… ?`,
          options: ['arrête toute la boucle', 'saute un seul tour', 'ne fait rien'],
          bonne: 0,
          explication: 'break sort complètement de la boucle, tout de suite.',
        },
        {
          type: 'completer',
          enonce: `Complète pour <b>ignorer</b> le tour où <code>i</code> vaut 3 (n doit valoir 4).`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) ___;\n  n = n + 1;\n}',
          solution:
            'let n = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  n = n + 1;\n}',
          verifie: (v, code) =>
            (v.n === 4 && /continue/.test(code)) ||
            'Ignore un seul tour avec continue : n doit valoir 4.',
          indice: 'if (i === 3) continue; saute ce tour-là.',
        },
        {
          type: 'bug',
          enonce: `Le joueur voulait ignorer un tour, mais a utilisé <code>break</code> (qui arrête tout). Corrige.`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) break;\n  n = n + 1;\n}',
          solution:
            'let n = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  n = n + 1;\n}',
          verifie: (v, code) =>
            (v.n === 4 && /continue/.test(code) && !/break/.test(code)) ||
            'break arrête tout (n = 2). Pour sauter un seul tour, utilise continue.',
          indice: 'Remplace break par continue.',
        },
      ],
      codeInitial:
        "// voleA(n) vole sur la case n.\n// Attention : une toile d'araignée bloque la case 3 !\n\nvoleA(1);\n",
      indice:
        'Dans la boucle, avant de voler : if (i === 3) continue;  — le tour est ignoré et la boucle passe à i = 4.',
      solution: 'for (let i = 1; i <= 6; i++) {\n  if (i === 3) continue;\n  voleA(i);\n}',
      requis: [
        {
          re: /\bcontinue\b/,
          msg: 'Utilise le mot-clé continue pour ignorer la case de la toile !',
        },
      ],
      etang: etang(
        8,
        1,
        0,
        0,
        [
          [0, 0],
          [1, 0],
          [2, 0],
          [4, 0],
          [5, 0],
          [6, 0, 'mouche'],
        ],
        [[3, 0, 'rocher']],
      ),
      api(sim) {
        return { voleA: x => allerA(sim, x, 0) };
      },
      check(sim) {
        if (sim.cogne)
          return "Zzzt ! L'abeille a foncé dans la toile d'araignée de la case 3. Ignore ce tour avec continue !";
        if (sim.frog.x === 6 && sim.mangees > 0) return true;
        return `L'abeille est sur la case ${sim.frog.x} au lieu de la case 6.`;
      },
    },
    {
      titre: 'La boucle for...of',
      lecon: `📖 Pour parcourir <b>chaque élément d'un tableau</b>, la boucle <code>for...of</code> est parfaite :
      <code>for (const element of tableau) { ... }</code>
      À chaque tour, <code>element</code> prend la valeur suivante du tableau.
      Pas de compteur à gérer — impossible de se tromper !
      <br><br>💼 <b>Dans une vraie appli :</b> les données arrivent presque toujours en tableau —
      articles d'un panier, messages d'une conversation, résultats d'une recherche.
      <code>for...of</code> est la boucle qu'on écrit dix fois par jour pour les parcourir.`,
      objectif: `Le tableau <code>fleurs</code> contient les cases où t'attendent des fleurs 🌸.
      Avec un <code>for...of</code>, fais butiner l'abeille sur chacune avec <code>voleA(...)</code>.`,
      decortiquer: [
        {
          titre: 'Parcourir chaque élément',
          code: `const notes = [12, 8, 15];
for (const n of notes) {   // n prend chaque valeur : 12, puis 8, puis 15
  // aucun compteur à gérer
}`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Dans <code>for (const x of [1, 2, 3])</code>, <code>x</code> prend les valeurs… ?`,
          options: ['0, 1, 2', '1, 2, 3', '[1, 2, 3]'],
          bonne: 1,
          explication: 'for...of donne les VALEURS du tableau (1, 2, 3), pas leurs positions.',
        },
        {
          type: 'completer',
          enonce: `Complète l'opérateur pour additionner les éléments (4+5+6 = 15).`,
          extract: ['s'],
          codeInitial: 'const t = [4, 5, 6];\nlet s = 0;\nfor (const n of t) {\n  s = s ___ n;\n}',
          solution: 'const t = [4, 5, 6];\nlet s = 0;\nfor (const n of t) {\n  s = s + n;\n}',
          verifie: (v, code) =>
            (v.s === 15 && /\+/.test(code)) || 'Additionne chaque élément : s = s + n.',
          indice: 'Utilise + : s = s + n.',
        },
        {
          type: 'bug',
          enonce: `Le joueur a écrit <code>in</code> au lieu de <code>of</code> : il additionne des positions, pas des valeurs. Corrige.`,
          extract: ['s'],
          codeInitial: 'const t = [10, 20, 30];\nlet s = 0;\nfor (const n in t) {\n  s = s + n;\n}',
          solution: 'const t = [10, 20, 30];\nlet s = 0;\nfor (const n of t) {\n  s = s + n;\n}',
          verifie: (v, code) =>
            (v.s === 60 && /\bof\b/.test(code)) ||
            'for...in donne les index (0,1,2). Pour les valeurs, utilise for...of.',
          indice: 'Remplace in par of.',
        },
        {
          type: 'ecrire',
          enonce: `Avec <code>for...of</code>, compte dans <code>grands</code> combien d'éléments de <code>[3, 7, 2, 9]</code> sont <b>&gt; 5</b>.`,
          extract: ['grands'],
          codeInitial: 'const vals = [3, 7, 2, 9];\nlet grands = 0;\n// ta boucle for...of ici\n',
          solution:
            'const vals = [3, 7, 2, 9];\nlet grands = 0;\nfor (const x of vals) {\n  if (x > 5) grands = grands + 1;\n}',
          verifie: (v, code) =>
            (v.grands === 2 && /\bof\b/.test(code)) || 'Deux éléments (7 et 9) sont > 5.',
          indice: 'for (const x of vals) { if (x > 5) grands = grands + 1; }',
        },
      ],
      codeInitial:
        "// fleurs est un tableau de numéros de cases.\n// Il change à chaque situation : ta boucle doit s'adapter !\n\nvoleA(fleurs[0]);\n",
      indice:
        'for (const f of fleurs) { voleA(f); }  — f prend tour à tour chaque valeur du tableau.',
      solution: 'for (const f of fleurs) {\n  voleA(f);\n}',
      requis: [
        {
          re: /for\s*\(\s*(const|let)\s+\w+\s+of\b/,
          msg: 'Utilise une boucle for...of pour parcourir le tableau !',
        },
      ],
      scenarios: [
        {
          label: 'fleurs vaut [2, 4, 7]',
          env: { fleurs: [2, 4, 7] },
          etang: etang(9, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
            [4, 0, 'mouche'],
            [7, 0, 'mouche'],
          ]),
        },
        {
          label: 'fleurs vaut [1, 3, 6]',
          env: { fleurs: [1, 3, 6] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
            [3, 0, 'mouche'],
            [6, 0, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        return { voleA: x => allerA(sim, x, 0) };
      },
      check(sim, v, env) {
        if (sim.mangees === env.fleurs.length) return true;
        return `L'abeille a butiné ${sim.mangees} fleur(s) sur ${env.fleurs.length}. Visite TOUTES les cases du tableau !`;
      },
      bravo() {
        return '🎉 Bravo ! for...of parcourt un tableau sans compteur. Encore deux tours de boucle…';
      },
    },
    {
      titre: 'Répéter au moins une fois : do...while',
      lecon: `📖 La boucle <code>do...while</code> exécute son corps <b>d'abord</b>, puis teste la condition :
      <code>do { ... } while (condition);</code>. Résultat : le corps tourne <b>au moins une fois</b>,
      même si la condition est fausse dès le départ — contrairement au <code>while</code> classique.
      <br><br>💼 <b>Dans une vraie appli :</b> « afficher le menu, puis redemander tant que le
      choix est invalide », « tirer une carte, puis continuer tant que la partie n'est pas finie » :
      quand l'action doit avoir lieu <b>avant</b> de pouvoir décider si on recommence,
      c'est un <code>do...while</code>.`,
      objectif: `L'abeille butine toujours la <b>première</b> fleur, puis continue tant qu'il en reste.
      Utilise un <code>do...while</code> : avance d'une case et butine, <b>tant que</b> tu n'as pas atteint <code>cible</code>.`,
      decortiquer: [
        {
          titre: "Le corps d'abord, le test ensuite",
          code: `let i = 0;
do {
  i = i + 1;      // s'exécute AU MOINS une fois
} while (i < 3);  // puis on teste : recommence tant que i < 3
// i vaut 3`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Combien de fois s'exécute <code>do { ... } while (false)</code> ?`,
          options: ['0 fois', '1 fois'],
          bonne: 1,
          explication:
            'do...while teste APRÈS : le corps tourne au moins une fois, même si la condition est fausse.',
        },
        {
          type: 'completer',
          enonce: `Complète la condition pour que <code>i</code> atteigne 5.`,
          extract: ['i'],
          codeInitial: 'let i = 0;\ndo {\n  i = i + 1;\n} while (i ___ 5);',
          solution: 'let i = 0;\ndo {\n  i = i + 1;\n} while (i < 5);',
          verifie: v => v.i === 5 || "La boucle doit s'arrêter à 5 : while (i < 5).",
          indice: 'Continue tant que i est plus petit que 5 : i < 5.',
        },
        {
          type: 'bug',
          enonce: `On veut compter au moins une fois. Transforme ce <code>while</code> en <code>do...while</code>.`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nlet stop = true;\nwhile (!stop) {\n  n = n + 1;\n  stop = true;\n}',
          solution:
            'let n = 0;\nlet stop = true;\ndo {\n  n = n + 1;\n  stop = true;\n} while (!stop);',
          verifie: (v, code) =>
            (v.n === 1 && /\bdo\b/.test(code)) ||
            'Avec do...while, le corps tourne une fois même si stop est déjà true : n vaut 1.',
          indice: 'Déplace le test à la fin : do { ... } while (!stop);',
        },
        {
          type: 'ecrire',
          enonce: `Avec <code>do...while</code>, additionne dans <code>s</code> les nombres de <code>1</code> à <code>4</code> (résultat : 10).`,
          extract: ['s'],
          codeInitial: 'let s = 0;\nlet i = 0;\n// ta boucle do...while ici\n',
          solution: 'let s = 0;\nlet i = 0;\ndo {\n  i = i + 1;\n  s = s + i;\n} while (i < 4);',
          verifie: (v, code) =>
            (v.s === 10 && /\bdo\b/.test(code)) ||
            '1+2+3+4 = 10 : incrémente i puis ajoute-le à s, tant que i < 4.',
          indice: 'do { i = i + 1; s = s + i; } while (i < 4);',
        },
      ],
      codeInitial:
        "// cible = numéro de la dernière fleur.\n// Butine la 1re fleur, puis continue jusqu'à cible.\n\nvoleA(1);\n",
      indice: 'let pos = 0; do { pos = pos + 1; voleA(pos); } while (pos < cible);',
      solution: 'let pos = 0;\ndo {\n  pos = pos + 1;\n  voleA(pos);\n} while (pos < cible);',
      requis: [{ re: /\bdo\s*\{/, msg: 'Utilise une boucle do { ... } while ( ... ) !' }],
      scenarios: [
        {
          label: 'cible vaut 3',
          env: { cible: 3 },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
            [2, 0, 'mouche'],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: 'cible vaut 1 (une seule fleur)',
          env: { cible: 1 },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        return { voleA: x => allerA(sim, x, 0) };
      },
      check(sim, v, env) {
        if (sim.mangees === env.cible) return true;
        return `L'abeille a butiné ${sim.mangees} fleur(s), il en fallait ${env.cible}. La boucle doit tourner jusqu'à la case ${env.cible}.`;
      },
      bravo() {
        return '🎉 do...while maîtrisé : le corps tourne toujours au moins une fois !';
      },
    },
    {
      titre: 'Arrêter net : break',
      lecon: `📖 <code>break</code> <b>sort immédiatement</b> d'une boucle, sans finir le tour ni les suivants.
      Utile pour s'arrêter dès qu'une condition est remplie :
      <code>for (…) { if (trouve) break; }</code>. Ne confonds pas avec <code>continue</code>,
      qui saute seulement au tour suivant.
      <br><br>💼 <b>Dans une vraie appli :</b> chercher un utilisateur dans une liste de 100 000 :
      dès qu'on l'a trouvé, <code>break</code> — inutile de parcourir les 99 999 autres.
      S'arrêter dès que possible, c'est la différence entre une recherche instantanée
      et une page qui rame.`,
      objectif: `Une toile d'araignée 🕸️ barre la route à la case <code>toile</code> !
      Fais avancer l'abeille case par case en butinant, mais <code>break</code> <b>avant</b> de foncer dans la toile.`,
      decortiquer: [
        {
          titre: "Sortir dès qu'on a trouvé",
          code: `const nombres = [4, 7, 2, 9];
let trouve = -1;
for (const n of nombres) {
  if (n > 5) { trouve = n; break; }  // on s'arrête au PREMIER > 5
}
// trouve vaut 7 (on n'a pas continué jusqu'à 9)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>break</code> dans une boucle…`,
          options: ['passe au tour suivant', 'sort de la boucle'],
          bonne: 1,
          explication:
            "break sort complètement de la boucle. C'est continue qui passe au tour suivant.",
        },
        {
          type: 'completer',
          enonce: `Arrête la boucle dès que <code>i</code> vaut 3 : complète le mot-clé.`,
          extract: ['i'],
          codeInitial: 'let i = 0;\nfor (i = 0; i < 10; i = i + 1) {\n  if (i === 3) ___;\n}',
          solution: 'let i = 0;\nfor (i = 0; i < 10; i = i + 1) {\n  if (i === 3) break;\n}',
          verifie: v => v.i === 3 || 'break doit stopper la boucle quand i vaut 3.',
          indice: "Le mot pour sortir d'une boucle est break.",
        },
        {
          type: 'bug',
          enonce: `On veut le PREMIER nombre pair, mais la boucle continue. Ajoute un <code>break</code>.`,
          extract: ['premier'],
          codeInitial:
            'const t = [3, 5, 8, 10];\nlet premier = -1;\nfor (const n of t) {\n  if (n % 2 === 0) { premier = n; }\n}',
          solution:
            'const t = [3, 5, 8, 10];\nlet premier = -1;\nfor (const n of t) {\n  if (n % 2 === 0) { premier = n; break; }\n}',
          verifie: (v, code) =>
            (v.premier === 8 && /break/.test(code)) ||
            "Sans break, premier finit à 10. Avec break, il s'arrête à 8.",
          indice: "Ajoute break après premier = n; pour t'arrêter au premier pair.",
        },
        {
          type: 'ecrire',
          enonce: `Parcours <code>[2, 4, 6, 7, 8]</code> et mets dans <code>impair</code> le premier nombre impair, puis <code>break</code>.`,
          extract: ['impair'],
          codeInitial: 'const vals = [2, 4, 6, 7, 8];\nlet impair = -1;\n// ta boucle ici\n',
          solution:
            'const vals = [2, 4, 6, 7, 8];\nlet impair = -1;\nfor (const n of vals) {\n  if (n % 2 === 1) { impair = n; break; }\n}',
          verifie: (v, code) =>
            (v.impair === 7 && /break/.test(code)) ||
            'Le premier impair est 7 : arrête-toi dessus avec break.',
          indice: 'for (const n of vals) { if (n % 2 === 1) { impair = n; break; } }',
        },
      ],
      codeInitial:
        "// toile = case bloquée par une toile d'araignée 🕸️.\n// Butine les fleurs AVANT, mais ne fonce pas dedans !\n\nfor (let i = 1; i <= 6; i = i + 1) {\n  voleA(i);\n}\n",
      indice: "Teste chaque case : if (i === toile) break; AVANT d'appeler voleA(i).",
      solution: 'for (let i = 1; i <= 6; i = i + 1) {\n  if (i === toile) break;\n  voleA(i);\n}',
      requis: [
        { re: /\bbreak\b/, msg: "Sors de la boucle avec break avant d'atteindre la toile !" },
      ],
      scenarios: [
        {
          label: 'la toile est à la case 3',
          env: { toile: 3 },
          etang: etang(
            6,
            1,
            0,
            0,
            [
              [0, 0],
              [1, 0, 'mouche'],
              [2, 0, 'mouche'],
            ],
            [[3, 0, 'rocher']],
          ),
        },
        {
          label: 'la toile est à la case 5',
          env: { toile: 5 },
          etang: etang(
            8,
            1,
            0,
            0,
            [
              [0, 0],
              [1, 0, 'mouche'],
              [2, 0, 'mouche'],
              [3, 0, 'mouche'],
              [4, 0, 'mouche'],
            ],
            [[5, 0, 'rocher']],
          ),
        },
      ],
      api(sim) {
        return { voleA: x => allerA(sim, x, 0) };
      },
      check(sim, v, env) {
        if (sim.cogne)
          return (
            "Aïe ! L'abeille a foncé dans la toile 🕸️. Il fallait break AVANT la case " +
            env.toile +
            ' !'
          );
        const attendu = env.toile - 1;
        if (sim.mangees === attendu) return true;
        return `L'abeille a butiné ${sim.mangees} fleur(s) sur ${attendu} avant la toile. Butine toutes les cases sûres, puis break.`;
      },
      bravo() {
        return "🎉 break maîtrisé ! Il ne reste qu'à tout combiner : place au PROJET de la ruche 🐝";
      },
    },
    {
      titre: 'PROJET — La grande récolte',
      lecon: `🐝 La ruche t'a confié la récolte du jour : un champ de fleurs (un tableau de cases),
      une toile d'araignée quelque part, et un <b>quota</b> à ne pas dépasser (la ruche est
      pleine !). Une seule boucle bien construite gère tout : elle <b>parcourt</b>
      (<code>for...of</code>), <b>filtre</b> (<code>continue</code>), <b>s'arrête à temps</b>
      (<code>break</code>) et <b>compte</b> au passage.
      <br><br>💼 <b>Dans une vraie appli :</b> c'est mot pour mot la boucle d'un traitement de
      données : parcourir les résultats, ignorer les entrées invalides, s'arrêter au quota
      (les 20 premiers résultats d'une recherche), compter ce qu'on a gardé. Ce projet
      rassemble <b>tout le monde 3</b> : for...of, continue, break et l'accumulation.`,
      objectif: `Écris le programme complet de la récolte : parcours <code>fleurs</code> avec
      <code>for...of</code> ; saute la case <code>toile</code> 🕸️ avec <code>continue</code> ;
      arrête tout avec <code>break</code> dès que <code>recoltees</code> atteint
      <code>nectarMax</code> ; butine chaque fleur retenue avec <code>voleA(...)</code> et
      compte-la. Termine par <code>quotaAtteint</code>.`,
      decortiquer: [
        {
          titre: "Une boucle qui filtre, compte et sait s'arrêter",
          code: `const commandes = [12, 0, 8, 25, 3];
let traitees = 0;
for (const c of commandes) {
  if (c === 0) continue;      // filtrer : commande vide → suivante
  if (traitees === 3) break;  // s'arrêter : les 3 premières suffisent
  traitees = traitees + 1;    // compter ce qu'on garde
}`,
        },
        {
          titre: "L'ordre des gardes compte",
          code: `for (const f of fleurs) {
  if (f === toile) continue;       // 1. d'abord écarter l'invalide
  if (recoltees === quota) break;  // 2. puis vérifier le quota
  butiner(f);                      // 3. enfin traiter
}
// Inverser 1 et 2 changerait le résultat quand la toile
// arrive pile au moment où le quota est atteint !`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>let total = 0;
          for (const n of [1, 2, 3, 4]) { if (n === 3) break; total = total + n; }</code>
          — que vaut <code>total</code> ?`,
          options: ['3', '6', '10'],
          bonne: 0,
          explication:
            'La boucle additionne 1 puis 2, et break coupe tout dès que n vaut 3 : total vaut 3.',
        },
        {
          type: 'refactoriser',
          enonce: `Quatre fois la même ligne… Remplace ce copier-coller par une boucle
          <code>for</code> de 4 tours (même résultat : <code>miel</code> vaut <b>8</b>).`,
          codeInitial:
            'let miel = 0;\nmiel = miel + 2;\nmiel = miel + 2;\nmiel = miel + 2;\nmiel = miel + 2;',
          solution: 'let miel = 0;\nfor (let i = 0; i < 4; i++) {\n  miel = miel + 2;\n}',
          extract: ['miel'],
          verifie: (v, code) => {
            if (!/\bfor\b/.test(code)) return 'Utilise une boucle for pour répéter.';
            if ((code.match(/miel\s*=\s*miel\s*\+\s*2/g) || []).length > 1)
              return "La ligne « miel = miel + 2 » ne doit plus apparaître qu'UNE fois (dans la boucle).";
            if (v.miel !== 8) return 'Le comportement a changé ! miel doit toujours valoir 8.';
            return true;
          },
          indice: 'for (let i = 0; i < 4; i++) { miel = miel + 2; }',
        },
        {
          type: 'lire',
          enonce: `Lis le tri du pollen <b>en entier</b>, puis remplace les trois <code>___</code> :
          le mot-clé du parcours, celui qui saute les paniers vides, et la variable affichée.`,
          codeInitial: `// ── Le tri du pollen ─────────────────────
const paniers = [4, 0, 7, 3, 9];
let bons = 0;
let total = 0;

// On examine chaque panier du tableau
for (const p ___ paniers) {
  // Un panier vide ne compte pas : tour suivant !
  if (p === 0) ___;
  bons = bons + 1;
  total = total + p;
}

// La moyenne des paniers non vides
let moyenne = total / bons;
parle(___);   // affiche la moyenne`,
          solution: `const paniers = [4, 0, 7, 3, 9];
let bons = 0;
let total = 0;
for (const p of paniers) {
  if (p === 0) continue;
  bons = bons + 1;
  total = total + p;
}
let moyenne = total / bons;
parle(moyenne);`,
          extract: ['bons', 'total', 'moyenne'],
          verifie: (v, code) => {
            if (v.bons !== 4) return 'Un seul panier est vide : bons doit valoir 4 (continue !).';
            if (v.total !== 23) return 'total doit valoir 4 + 7 + 3 + 9 = 23.';
            if (v.moyenne !== 5.75) return 'moyenne = total / bons = 5.75.';
            if (!/parle\s*\(\s*moyenne\s*\)/.test(code))
              return 'Le dernier trou : affiche la variable moyenne avec parle(moyenne).';
            return true;
          },
          indice:
            "Trous dans l'ordre : of (parcours), continue (panier vide), moyenne (l'affichage).",
        },
        {
          type: 'predire',
          enonce: `Au milieu de la récolte, l'abeille croise la case piégée. Pour ignorer
          <b>seulement cette case</b> et finir la récolte, elle utilise… ?`,
          options: ['break', 'continue', 'return'],
          bonne: 1,
          explication:
            'continue saute juste ce tour-là ; break abandonnerait toute la fin de la récolte.',
        },
      ],
      codeInitial: `// ─── LA GRANDE RÉCOLTE ──────────────────────────────
// Données : fleurs (tableau de cases), toile (la case
// piégée 🕸️), nectarMax (quota de fleurs à récolter).

// 1. CONFIGURER — le compteur de récolte
let recoltees = 0;

// 2. RÉCOLTER — parcours les fleurs : saute la case de
//    la toile, arrête-toi net quand le quota est atteint,
//    sinon butine (voleA) et compte.
for (const f of fleurs) {
  voleA(f);
}

// 3. AGIR — le rapport : le quota est-il atteint ?
let quotaAtteint = false;
`,
      indice:
        'Dans la boucle, deux gardes AVANT voleA : if (f === toile) continue; puis if (recoltees === nectarMax) break; Ensuite voleA(f) et recoltees = recoltees + 1. Enfin quotaAtteint = recoltees === nectarMax.',
      solution: `// 1. CONFIGURER
let recoltees = 0;

// 2. RÉCOLTER — filtrer, s'arrêter à temps, compter
for (const f of fleurs) {
  if (f === toile) continue;
  if (recoltees === nectarMax) break;
  voleA(f);
  recoltees = recoltees + 1;
}

// 3. AGIR
let quotaAtteint = recoltees === nectarMax;`,
      requis: [
        {
          re: /for\s*\(\s*(const|let)\s+\w+\s+of\b/,
          msg: 'Parcours le tableau fleurs avec for...of !',
        },
        { re: /\bcontinue\b/, msg: 'La case de la toile se saute avec continue !' },
        { re: /\bbreak\b/, msg: 'Le quota atteint, on arrête tout avec break !' },
      ],
      scenarios: [
        {
          label: 'quota 3, toile en case 3',
          env: { fleurs: [1, 2, 3, 5, 6], toile: 3, nectarMax: 3 },
          etang: etang(
            8,
            1,
            0,
            0,
            [
              [0, 0],
              [1, 0, 'mouche'],
              [2, 0, 'mouche'],
              [5, 0, 'mouche'],
              [6, 0, 'mouche'],
            ],
            [[3, 0, 'rocher']],
          ),
        },
        {
          label: 'petit champ, quota jamais atteint',
          env: { fleurs: [1, 2, 4], toile: 6, nectarMax: 5 },
          etang: etang(
            8,
            1,
            0,
            0,
            [
              [0, 0],
              [1, 0, 'mouche'],
              [2, 0, 'mouche'],
              [4, 0, 'mouche'],
            ],
            [[6, 0, 'rocher']],
          ),
        },
        {
          label: 'toile dès la première fleur, quota 2',
          env: { fleurs: [2, 3, 4, 5], toile: 2, nectarMax: 2 },
          etang: etang(
            7,
            1,
            0,
            0,
            [
              [0, 0],
              [3, 0, 'mouche'],
              [4, 0, 'mouche'],
              [5, 0, 'mouche'],
            ],
            [[2, 0, 'rocher']],
          ),
        },
      ],
      api(sim) {
        return { voleA: x => allerA(sim, x, 0) };
      },
      extract: ['recoltees', 'quotaAtteint'],
      check(sim, v, env) {
        let attendues = 0;
        for (const f of env.fleurs) {
          if (f === env.toile) continue;
          if (attendues === env.nectarMax) break;
          attendues++;
        }
        if (sim.cogne)
          return `Zzzt ! L'abeille a foncé dans la toile 🕸️ (case ${env.toile}). Saute cette case avec continue !`;
        if (sim.mangees !== attendues)
          return `${sim.mangees} fleur(s) butinée(s), il en fallait exactement ${attendues} (quota : ${env.nectarMax}, toile : case ${env.toile}).`;
        if (v.recoltees !== attendues)
          return `recoltees vaut ${v.recoltees}, mais ${attendues} fleur(s) ont été butinées : compte chaque fleur DANS la boucle.`;
        if (v.quotaAtteint !== (attendues === env.nectarMax))
          return 'quotaAtteint doit valoir true exactement quand recoltees égale nectarMax.';
        return true;
      },
      bravo(v) {
        return `🐝🏅 Récolte parfaite : ${v.recoltees} fleur(s), pas une de plus ! Parcourir,
        filtrer, s'arrêter à temps, compter : tu viens d'écrire la boucle de traitement de
        données qu'on retrouve dans toutes les vraies applis. Fin du monde des boucles 🔁`;
      },
    },
  ],
};

// Monde 5 (piste algo). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, traduireErreur, grenouille } from '../_helpers.js';

export default {
  id: 13,
  piste: 'algo',
  nom: 'La récursivité',
  emoji: '🌀',
  description: 'cas de base, factorielle, fibonacci',
  mascotte: grenouille(
    "Pour avancer, la grenouille s'appelle elle-même… Attention au cas de base, sinon elle saute pour toujours !",
  ),
  memo: `
    <h3>Le cas de base</h3>
    <pre>if (n === 0) return 0;
if (n === 1) return 1;</pre>
    <h3>Factorielle</h3>
    <pre>function factorielle(n) {
  if (n &lt;= 1) return 1;
  return n * factorielle(n - 1);
}</pre>
    <h3>Fibonacci</h3>
    <pre>function fibonacci(n) {
  if (n &lt;= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}</pre>
    <h3>Pièges classiques</h3>
    <p>Une fonction récursive doit toujours se rapprocher du cas de base. Sans ça, elle s'appelle à l'infini.
    Et si tu changes l'ordre des retours, tu changes le résultat.</p>`,
  niveaux: [
    {
      titre: 'Le cas de base',
      lecon: `📖 Une fonction <b>récursive</b> s'appelle elle-même pour répéter une action.
      Mais sans <b>cas de base</b> — la condition qui l'arrête — elle s'appelle à l'infini
      et tout s'écroule ! Toute fonction récursive commence donc par :
      <code>if (condition d'arrêt) { return; }</code>`,
      objectif: `La fonction <code>descendre(n)</code> saute puis s'appelle avec <code>n - 1</code>…
      mais <b>il manque le cas de base</b> ! Exécute le code pour voir, puis ajoute l'arrêt :
      si <code>n</code> vaut 0, on <code>return</code> sans sauter.`,
      decortiquer: [
        {
          titre: 'Le cas de base arrête tout',
          code: `function compte(n) {
  if (n === 0) return 0;   // CAS DE BASE : sans lui, appels infinis !
  return compte(n - 1);    // se rapproche du cas de base à chaque appel
}`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Sans cas de base, une fonction récursive… ?`,
          options: ['renvoie 0', "s'appelle à l'infini et plante"],
          bonne: 1,
          explication:
            "Sans condition d'arrêt, elle ne cesse jamais de s'appeler : la pile déborde.",
        },
        {
          type: 'completer',
          enonce: `Complète la valeur du <b>cas de base</b> pour s'arrêter (appels doit valoir 4).`,
          extract: ['appels'],
          codeInitial:
            'let appels = 0;\nfunction descendre(n) {\n  if (n === ___) return;\n  appels = appels + 1;\n  descendre(n - 1);\n}\ndescendre(4);',
          solution:
            'let appels = 0;\nfunction descendre(n) {\n  if (n === 0) return;\n  appels = appels + 1;\n  descendre(n - 1);\n}\ndescendre(4);',
          verifie: v =>
            v.appels === 4 || 'Le cas de base est n === 0 : descendre(4) fait alors 4 appels.',
          indice: "On s'arrête quand n vaut 0 : if (n === 0) return;",
        },
        {
          type: 'bug',
          enonce: `Il manque le <b>cas de base</b> : la fonction s'appelle sans fin. Ajoute-le.`,
          extract: ['appels'],
          codeInitial:
            'let appels = 0;\nfunction descendre(n) {\n  appels = appels + 1;\n  descendre(n - 1);\n}\ndescendre(4);',
          solution:
            'let appels = 0;\nfunction descendre(n) {\n  if (n === 0) return;\n  appels = appels + 1;\n  descendre(n - 1);\n}\ndescendre(4);',
          verifie: v =>
            v.appels === 4 ||
            'Ajoute if (n === 0) return; au début, sinon la récursion est infinie.',
          indice: 'Commence la fonction par if (n === 0) return;',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>descendre(n)</code> (arrêt à 0, sinon +1 et <code>descendre(n - 1)</code>) et appelle <code>descendre(5)</code> (appels → 5).`,
          extract: ['appels'],
          codeInitial: 'let appels = 0;\n// function descendre(n) { ... }\n// descendre(5);\n',
          solution:
            'let appels = 0;\nfunction descendre(n) {\n  if (n === 0) return;\n  appels = appels + 1;\n  descendre(n - 1);\n}\ndescendre(5);',
          verifie: (v, code) =>
            (v.appels === 5 && /function/.test(code) && /descendre\s*\(\s*n\s*-\s*1/.test(code)) ||
            "descendre(5) doit faire 5 appels avant de s'arrêter.",
          indice: 'if (n === 0) return; sinon appels++ et descendre(n - 1).',
        },
      ],
      codeInitial:
        "// ⚠️ Il manque le cas de base : la fonction ne s'arrête JAMAIS.\n// Ajoute au début : si n vaut 0, return !\n\nfunction descendre(n) {\n  saute();\n  descendre(n - 1);\n}\n\ndescendre(4);\n",
      indice:
        "Au tout début de la fonction : if (n === 0) { return; }  — sans ça, elle s'appelle pour toujours !",
      solution:
        'function descendre(n) {\n  if (n === 0) {\n    return;\n  }\n  saute();\n  descendre(n - 1);\n}\n\ndescendre(4);',
      requis: [{ re: /function\s+descendre/, msg: 'Garde la fonction descendre(n) !' }],
      etang: etang(6, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0],
        [4, 0, 'mouche'],
      ]),
      api(sim) {
        return { saute: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
      },
      check(sim) {
        if (sim.frog.x === 4 && sim.mangees > 0) return true;
        return `La grenouille est sur la case ${sim.frog.x} au lieu de la case 4. descendre(4) doit faire exactement 4 sauts.`;
      },
    },
    {
      titre: 'La factorielle',
      lecon: `📖 La récursivité brille quand un problème <b>se définit par lui-même</b>.
      La <b>factorielle</b> : <code>5! = 5 × 4 × 3 × 2 × 1</code>… autrement dit
      <code>n! = n × (n-1)!</code> avec le cas de base <code>1! = 1</code>.
      La définition mathématique EST déjà le code récursif !`,
      objectif: `Complète <code>factorielle(n)</code> : si <code>n ≤ 1</code> renvoie 1,
      sinon renvoie <code>n * factorielle(n - 1)</code>. La grenouille sautera sur la case <code>factorielle(3)</code>.`,
      decortiquer: [
        {
          titre: 'Un problème défini par lui-même',
          code: `function factorielle(n) {
  if (n <= 1) return 1;           // cas de base
  return n * factorielle(n - 1);  // n × (n-1)!
}
factorielle(4)   // 24`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>factorielle(3)</code> = 3 × 2 × 1 vaut… ?`,
          options: ['6', '9', '3'],
          bonne: 0,
          explication: '3 × 2 × 1 = 6.',
        },
        {
          type: 'completer',
          enonce: `Complète l'appel récursif sur un problème <b>plus petit</b>.`,
          extract: ['factorielle'],
          codeInitial:
            'function factorielle(n) {\n  if (n <= 1) return 1;\n  return n * factorielle(n ___ 1);\n}',
          solution:
            'function factorielle(n) {\n  if (n <= 1) return 1;\n  return n * factorielle(n - 1);\n}',
          verifie: v =>
            (typeof v.factorielle === 'function' && v.factorielle(4) === 24) ||
            "factorielle doit s'appeler avec n - 1.",
          indice: 'factorielle(n - 1).',
        },
        {
          type: 'bug',
          enonce: `Le <b>cas de base renvoie 0</b>, ce qui annule tout le produit. Corrige.`,
          extract: ['factorielle'],
          codeInitial:
            'function factorielle(n) {\n  if (n <= 1) return 0;\n  return n * factorielle(n - 1);\n}',
          solution:
            'function factorielle(n) {\n  if (n <= 1) return 1;\n  return n * factorielle(n - 1);\n}',
          verifie: v =>
            (typeof v.factorielle === 'function' && v.factorielle(3) === 6) ||
            'Le cas de base doit renvoyer 1 (multiplier par 0 donne 0).',
          indice: 'Le cas de base est return 1, pas 0.',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>factorielle(n)</code> (cas de base <code>n ≤ 1</code> → 1, sinon <code>n * factorielle(n - 1)</code>).`,
          extract: ['factorielle'],
          codeInitial: '// function factorielle(n) { ... }\n',
          solution:
            'function factorielle(n) {\n  if (n <= 1) return 1;\n  return n * factorielle(n - 1);\n}',
          verifie: (v, code) =>
            (typeof v.factorielle === 'function' &&
              v.factorielle(3) === 6 &&
              v.factorielle(5) === 120 &&
              /function/.test(code)) ||
            'factorielle(3) = 6 et factorielle(5) = 120.',
          indice: 'if (n <= 1) return 1; return n * factorielle(n - 1);',
        },
      ],
      codeInitial:
        'function factorielle(n) {\n  if (n <= 1) {\n    return 1;\n  }\n  // renvoie n multiplié par factorielle(n - 1)\n  return 1;\n}\n',
      indice:
        "return n * factorielle(n - 1);  — la fonction s'appelle elle-même avec un problème plus petit.",
      solution:
        'function factorielle(n) {\n  if (n <= 1) {\n    return 1;\n  }\n  return n * factorielle(n - 1);\n}',
      requis: [
        { re: /function\s+factorielle/, msg: 'Garde la fonction factorielle(n) !' },
        {
          re: /factorielle\s*\(\s*n\s*-\s*1\s*\)/,
          msg: "La fonction doit s'appeler elle-même : factorielle(n - 1)",
        },
      ],
      etang: etang(8, 1, 0, 0, [
        [0, 0],
        [6, 0, 'mouche'],
      ]),
      extract: ['factorielle'],
      after(v, sim) {
        if (typeof v.factorielle !== 'function') return 'Il faut une fonction nommée factorielle !';
        try {
          if (v.factorielle(1) !== 1) return 'factorielle(1) devrait renvoyer 1 (le cas de base).';
          const r = v.factorielle(3);
          if (r !== 6) return `factorielle(3) devrait renvoyer 6 (3 × 2 × 1), mais renvoie ${r}.`;
          if (v.factorielle(5) !== 120)
            return 'factorielle(5) devrait renvoyer 120. Vérifie la multiplication récursive !';
        } catch (e) {
          return traduireErreur(e);
        }
        allerA(sim, 6, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "factorielle(3) n'a pas mené la grenouille à la case 6.";
      },
    },
    {
      titre: 'La somme récursive',
      lecon: `📖 Les tableaux aussi se pensent récursivement :
      la somme d'un tableau = <b>le premier élément + la somme du reste</b>.
      Le cas de base ? Un tableau <b>vide</b> a une somme de 0.
      <code>liste.slice(1)</code> donne le tableau sans son premier élément.`,
      objectif: `Complète <code>sommeListe(liste)</code> <b>sans boucle</b> :
      tableau vide → 0, sinon <code>liste[0]</code> + la somme récursive du reste (<code>liste.slice(1)</code>).`,
      decortiquer: [
        {
          titre: 'Premier élément + somme du reste',
          code: `function sommeListe(liste) {
  if (liste.length === 0) return 0;              // cas de base : vide → 0
  return liste[0] + sommeListe(liste.slice(1));  // premier + somme du reste
}
sommeListe([1, 2, 3])   // 6`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `La somme d'un tableau = le premier élément + … ?`,
          options: ['le dernier élément', 'la somme du reste', 'rien'],
          bonne: 1,
          explication: 'On additionne le premier élément à la somme (récursive) de tout le reste.',
        },
        {
          type: 'completer',
          enonce: `Complète pour prendre le tableau <b>sans son premier élément</b>.`,
          extract: ['sommeListe'],
          codeInitial:
            'function sommeListe(liste) {\n  if (liste.length === 0) return 0;\n  return liste[0] + sommeListe(liste.slice(___));\n}',
          solution:
            'function sommeListe(liste) {\n  if (liste.length === 0) return 0;\n  return liste[0] + sommeListe(liste.slice(1));\n}',
          verifie: v =>
            (typeof v.sommeListe === 'function' && v.sommeListe([1, 2, 3]) === 6) ||
            'slice(1) donne le tableau sans son premier élément.',
          indice: 'liste.slice(1).',
        },
        {
          type: 'bug',
          enonce: `La fonction se rappelle sur le <b>même</b> tableau (jamais plus petit) : appels infinis. Corrige.`,
          extract: ['sommeListe'],
          codeInitial:
            'function sommeListe(liste) {\n  if (liste.length === 0) return 0;\n  return liste[0] + sommeListe(liste);\n}',
          solution:
            'function sommeListe(liste) {\n  if (liste.length === 0) return 0;\n  return liste[0] + sommeListe(liste.slice(1));\n}',
          verifie: v =>
            (typeof v.sommeListe === 'function' && v.sommeListe([1, 2, 3]) === 6) ||
            'Rétrécis le tableau à chaque appel : liste.slice(1).',
          indice: 'Rappelle sur liste.slice(1), pas liste.',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>sommeListe(liste)</code> récursive (vide → 0, sinon <code>liste[0]</code> + somme du reste).`,
          extract: ['sommeListe'],
          codeInitial: '// function sommeListe(liste) { ... }\n',
          solution:
            'function sommeListe(liste) {\n  if (liste.length === 0) return 0;\n  return liste[0] + sommeListe(liste.slice(1));\n}',
          verifie: (v, code) =>
            (typeof v.sommeListe === 'function' &&
              v.sommeListe([1, 2, 3]) === 6 &&
              v.sommeListe([]) === 0 &&
              /function/.test(code)) ||
            'sommeListe([1,2,3]) = 6 et sommeListe([]) = 0.',
          indice: 'if (liste.length === 0) return 0; return liste[0] + sommeListe(liste.slice(1));',
        },
      ],
      codeInitial:
        'function sommeListe(liste) {\n  if (liste.length === 0) {\n    return 0;\n  }\n  // renvoie le premier élément + sommeListe du reste : liste.slice(1)\n  return 0;\n}\n',
      indice:
        "return liste[0] + sommeListe(liste.slice(1));  — le problème rétrécit à chaque appel jusqu'au tableau vide.",
      solution:
        'function sommeListe(liste) {\n  if (liste.length === 0) {\n    return 0;\n  }\n  return liste[0] + sommeListe(liste.slice(1));\n}',
      requis: [
        { re: /function\s+sommeListe/, msg: 'Garde la fonction sommeListe(liste) !' },
        { re: /\.slice\s*\(/, msg: 'Rétrécis le tableau avec liste.slice(1) !' },
      ],
      etang: etang(8, 1, 0, 0, [
        [0, 0],
        [6, 0, 'mouche'],
      ]),
      extract: ['sommeListe'],
      after(v, sim) {
        if (typeof v.sommeListe !== 'function') return 'Il faut une fonction nommée sommeListe !';
        try {
          if (v.sommeListe([]) !== 0) return 'sommeListe([]) devrait renvoyer 0 (le cas de base).';
          if (v.sommeListe([4]) !== 4) return 'sommeListe([4]) devrait renvoyer 4.';
          const r = v.sommeListe([1, 2, 3]);
          if (r !== 6) return `sommeListe([1, 2, 3]) devrait renvoyer 6, mais renvoie ${r}.`;
        } catch (e) {
          return traduireErreur(e);
        }
        allerA(sim, 6, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La somme récursive n'a pas mené la grenouille à la case 6.";
      },
    },
    {
      titre: 'Fibonacci',
      lecon: `📖 La suite de <b>Fibonacci</b> : chaque nombre est la somme des deux précédents.
      0, 1, 1, 2, 3, 5, 8, 13… On la trouve dans les tournesols, les coquillages
      et les entretiens d'embauche 😄. Sa définition est doublement récursive :
      <code>fib(n) = fib(n-1) + fib(n-2)</code>, avec <code>fib(0) = 0</code> et <code>fib(1) = 1</code>.`,
      objectif: `Complète <code>fibonacci(n)</code> : si <code>n ≤ 1</code> renvoie <code>n</code>,
      sinon la somme des deux appels récursifs. La grenouille sautera sur la case <code>fibonacci(6)</code>.`,
      decortiquer: [
        {
          titre: 'Doublement récursif',
          code: `function fibonacci(n) {
  if (n <= 1) return n;                    // fib(0)=0, fib(1)=1
  return fibonacci(n - 1) + fibonacci(n - 2);  // somme des deux précédents
}
fibonacci(6)   // 8  (0, 1, 1, 2, 3, 5, 8)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Suite de Fibonacci : 0, 1, 1, 2, 3, 5, … le prochain est ?`,
          options: ['6', '8', '7'],
          bonne: 1,
          explication: 'Chaque terme est la somme des deux précédents : 3 + 5 = 8.',
        },
        {
          type: 'completer',
          enonce: `Complète le <b>second</b> appel récursif.`,
          extract: ['fibonacci'],
          codeInitial:
            'function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n ___ 2);\n}',
          solution:
            'function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}',
          verifie: v =>
            (typeof v.fibonacci === 'function' && v.fibonacci(6) === 8) ||
            'Le second appel est fibonacci(n - 2).',
          indice: 'fibonacci(n - 2).',
        },
        {
          type: 'bug',
          enonce: `Il n'y a qu'<b>un seul</b> appel récursif : ce n'est pas Fibonacci. Corrige.`,
          extract: ['fibonacci'],
          codeInitial:
            'function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1);\n}',
          solution:
            'function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}',
          verifie: v =>
            (typeof v.fibonacci === 'function' && v.fibonacci(6) === 8) ||
            'Fibonacci additionne DEUX appels : fibonacci(n-1) + fibonacci(n-2).',
          indice: 'Ajoute + fibonacci(n - 2).',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>fibonacci(n)</code> (n ≤ 1 → n, sinon <code>fibonacci(n-1) + fibonacci(n-2)</code>).`,
          extract: ['fibonacci'],
          codeInitial: '// function fibonacci(n) { ... }\n',
          solution:
            'function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}',
          verifie: (v, code) =>
            (typeof v.fibonacci === 'function' &&
              v.fibonacci(6) === 8 &&
              v.fibonacci(7) === 13 &&
              /function/.test(code)) ||
            'fibonacci(6) = 8 et fibonacci(7) = 13.',
          indice: 'if (n <= 1) return n; return fibonacci(n - 1) + fibonacci(n - 2);',
        },
      ],
      codeInitial:
        'function fibonacci(n) {\n  if (n <= 1) {\n    return n;\n  }\n  // renvoie fibonacci(n - 1) + fibonacci(n - 2)\n  return 0;\n}\n',
      indice: 'return fibonacci(n - 1) + fibonacci(n - 2);  — DEUX appels récursifs, additionnés.',
      solution:
        'function fibonacci(n) {\n  if (n <= 1) {\n    return n;\n  }\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}',
      requis: [
        { re: /function\s+fibonacci/, msg: 'Garde la fonction fibonacci(n) !' },
        { re: /n\s*-\s*1/, msg: "Il faut l'appel fibonacci(n - 1) !" },
        { re: /n\s*-\s*2/, msg: "Il faut aussi l'appel fibonacci(n - 2) !" },
      ],
      etang: etang(10, 1, 0, 0, [
        [0, 0],
        [8, 0, 'mouche'],
      ]),
      extract: ['fibonacci'],
      after(v, sim) {
        if (typeof v.fibonacci !== 'function') return 'Il faut une fonction nommée fibonacci !';
        try {
          if (v.fibonacci(1) !== 1) return 'fibonacci(1) devrait renvoyer 1 (cas de base).';
          if (v.fibonacci(2) !== 1) return 'fibonacci(2) devrait renvoyer 1 (0 + 1).';
          const r = v.fibonacci(6);
          if (r !== 8)
            return `fibonacci(6) devrait renvoyer 8 (la suite : 0, 1, 1, 2, 3, 5, 8), mais renvoie ${r}.`;
        } catch (e) {
          return traduireErreur(e);
        }
        allerA(sim, 8, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "fibonacci(6) n'a pas mené la grenouille à la case 8.";
      },
      bravo() {
        return '🎉 Cas de base, appels récursifs, Fibonacci : la récursivité est domptée ! 🌀🐸';
      },
    },
    {
      titre: "PROJET — L'escalier spiralé",
      lecon: `📖 Une vraie fonction récursive ne fait pas qu'« appeler la même chose » : elle sait
      quand s'arrêter et comment revenir. Ici, la grenouille doit calculer une valeur selon le mode :
      <b>factorielle</b> pour multiplier en descendant, <b>Fibonacci</b> pour additionner les deux pas précédents.
      <br><br>💼 <b>Dans une vraie appli :</b> les arbres, les menus imbriqués, les parcours de dossiers
      et les calculs combinatoires utilisent exactement ce genre de fonction. Ce projet rassemble
      <b>tout le monde 5</b> : cas de base, factorielle et Fibonacci.`,
      objectif: `Écris <code>calculer(n, mode)</code> : si <code>mode</code> vaut <code>"factorielle"</code>,
      renvoie la factorielle de <code>n</code> ; sinon, renvoie le nombre de Fibonacci <code>n</code>.
      La valeur obtenue détermine la case où la grenouille doit finir.`,
      decortiquer: [
        {
          titre: 'Factorielle récursive',
          code: `function factorielle(n) {
  if (n <= 1) return 1;      // cas de base
  return n * factorielle(n - 1);
}
// factorielle(4) = 24`,
        },
        {
          titre: 'Fibonacci récursive',
          code: `function fibonacci(n) {
  if (n <= 1) return n;      // cas de base
  return fibonacci(n - 1) + fibonacci(n - 2);
}
// fibonacci(6) = 8`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Sans cas de base, une fonction récursive… ?`,
          options: ["s'arrête toute seule", "s'appelle à l'infini"],
          bonne: 1,
          explication: "Sans cas de base, la fonction continue de s'appeler sans jamais s'arrêter.",
        },
        {
          type: 'bug',
          enonce: `Le mode <code>factorielle</code> marche, mais l'appel récursif oublie l'argument <code>mode</code>. Corrige.`,
          extract: ['calculer'],
          codeInitial:
            'function calculer(n, mode) {\n  if (mode === "factorielle") {\n    if (n <= 1) return 1;\n    return n * calculer(n - 1);\n  }\n  if (n <= 1) return n;\n  return calculer(n - 1) + calculer(n - 2);\n}',
          solution:
            'function calculer(n, mode) {\n  if (mode === "factorielle") {\n    if (n <= 1) return 1;\n    return n * calculer(n - 1, mode);\n  }\n  if (n <= 1) return n;\n  return calculer(n - 1, mode) + calculer(n - 2, mode);\n}',
          verifie: v =>
            (typeof v.calculer === 'function' && v.calculer(4, 'factorielle') === 24) ||
            'Pense à transmettre mode dans les appels récursifs.',
          indice: 'Passe mode dans calculer(n - 1, mode) et calculer(n - 2, mode).',
        },
        {
          type: 'lire',
          enonce: `Lis la fonction <b>en entier</b>, puis complète les trois trous.`,
          extract: ['position'],
          codeInitial: `function calculer(n, mode) {
  if (mode === "factorielle") {
    if (n <= 1) return 1;
    return n * calculer(n - 1, mode);
  }
  if (n <= 1) return n;
  return calculer(n - 1, mode) + calculer(___, mode);
}

let position = calculer(6, "fibonacci");`,
          solution: `function calculer(n, mode) {
  if (mode === "factorielle") {
    if (n <= 1) return 1;
    return n * calculer(n - 1, mode);
  }
  if (n <= 1) return n;
  return calculer(n - 1, mode) + calculer(n - 2, mode);
}

let position = calculer(6, "fibonacci");`,
          verifie: v =>
            v.position === 8 ||
            v.position === 24 ||
            'Le résultat doit correspondre à la fonction récursive complétée.',
          indice: 'n - 2, puis garde les deux cas de base.',
        },
        {
          type: 'predire',
          enonce: `Pour <code>fibonacci(6)</code>, le résultat final vaut… ?`,
          options: ['6', '8', '12'],
          bonne: 1,
          explication: 'La suite de Fibonacci donne 0, 1, 1, 2, 3, 5, 8 : le 6e terme vaut 8.',
        },
      ],
      codeInitial:
        '// Écris calculer(n, mode) : factorielle OU Fibonacci selon le mode.\n\nlet position = calculer(n, mode);\n',
      indice:
        'Si mode === "factorielle", multiplie en descendant ; sinon, additionne calculer(n - 1, mode) et calculer(n - 2, mode).',
      solution: `function calculer(n, mode) {
  if (mode === "factorielle") {
    if (n <= 1) return 1;
    return n * calculer(n - 1, mode);
  }
  if (n <= 1) return n;
  return calculer(n - 1, mode) + calculer(n - 2, mode);
}

let position = calculer(n, mode);`,
      requis: [
        { re: /function\s+calculer/, msg: 'Garde une fonction calculer(n, mode) !' },
        { re: /mode/, msg: 'Le mode doit choisir la bonne formule !' },
        { re: /calculer\(n\s*-\s*1/, msg: 'Il faut des appels récursifs vers n - 1 !' },
      ],
      scenarios: [
        {
          label: 'mode factorielle',
          env: { n: 3, mode: 'factorielle' },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
          ]),
        },
        {
          label: 'mode fibonacci',
          env: { n: 6, mode: 'fibonacci' },
          etang: etang(9, 1, 0, 0, [
            [0, 0],
            [8, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['position'],
      after(v, sim, env) {
        function factorielle(n) {
          if (n <= 1) return 1;
          return n * factorielle(n - 1);
        }
        function fibonacci(n) {
          if (n <= 1) return n;
          return fibonacci(n - 1) + fibonacci(n - 2);
        }
        const attendu = env.mode === 'factorielle' ? factorielle(env.n) : fibonacci(env.n);
        if (v.position !== attendu)
          return `Le résultat attendu est ${attendu}, mais position vaut ${v.position}.`;
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La récursion n'a pas encore mené la grenouille à la bonne case.";
      },
      bravo() {
        return '🎉 Cas de base, factorielle et Fibonacci : tu sais maintenant écrire une vraie fonction récursive ! 🌀🐸';
      },
    },
  ],
};

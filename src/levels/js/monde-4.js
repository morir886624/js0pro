// Monde 4 (piste js). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, traduireErreur } from '../_helpers.js';

export default {
  id: 4,
  piste: 'js',
  nom: 'Les fonctions',
  emoji: '⚙️',
  description: 'déclaration, paramètres, défauts, rest/spread, return, fléchées, callbacks',
  mascotte: {
    emoji: '🦫',
    nom: 'le castor',
    verbe: 'marche()',
    butin: '🪵',
    pouvoir:
      "Le castor est l'ingénieur de l'étang : il construit son barrage en réutilisant des fonctions ! Range ses enchaînements de pas dans des fonctions et récolte les rondins 🪵.",
    bulleMiam: 'Un rondin ! 🪵',
    msgHorsLimites: '😱 Le castor est sorti du chantier ! Vérifie tes valeurs.',
    msgChute: x =>
      `💦 Plouf ! Le castor est tombé à l'eau (case ${x}) et le courant l'emporte loin du barrage. Il ne peut marcher que sur les nénuphars !`,
  },
  memo: `
    <h3>Déclarer et appeler</h3>
    <pre>function nom(param) {
  return resultat;          // sans return : undefined !
}
nom(argument);              // les () exécutent la fonction

const f = n => n * 2;       // fléchée : function + return en un</pre>
    <h3>Paramètres</h3>
    <pre>function f(a, b = 2) { … }   // b vaut 2 si absent
function f(...args) { … }    // rest : tout dans un tableau
Math.max(...tableau)         // spread : étale un tableau</pre>
    <h3>Les fonctions sont des valeurs</h3>
    <pre>repete(3, marche);    // callback : SANS parenthèses
// repete(3, marche()) passerait le RÉSULTAT de marche</pre>
    <h3>Pièges classiques</h3>
    <p>Déclarer n'exécute pas — il faut appeler avec <code>()</code>.
    Sans <code>return</code>, le résultat est <code>undefined</code>.
    En callback, pas de parenthèses.</p>`,
  niveaux: [
    {
      titre: 'Ta première fonction',
      lecon: `📖 Une <b>fonction</b> est une recette à laquelle on donne un nom :
      <code>function direBonjour() { console.log("Au boulot !"); }</code>
      La déclarer ne l'exécute pas ! Pour l'exécuter, on <b>l'appelle</b> avec ses parenthèses :
      <code>direBonjour();</code> — autant de fois qu'on veut.
      <br><br>💼 <b>Dans une vraie appli :</b> tout le code vit dans des fonctions —
      <code>envoyerMessage()</code>, <code>afficherPanier()</code>, <code>validerFormulaire()</code>.
      Découper un programme en fonctions bien nommées, c'est LA compétence qui sépare
      un script jetable d'une application qu'une équipe peut faire grandir.`,
      objectif: `Crée une fonction <code>doublePas()</code> qui appelle <code>marche()</code> <b>deux fois</b>,
      puis appelle <code>doublePas()</code> deux fois : le castor fera 4 pas jusqu'au rondin 🪵.`,
      decortiquer: [
        {
          titre: 'Déclarer puis appeler',
          code: `function saluer() {        // déclaration : ne s'exécute pas encore
  console.log("Salut !");
}
saluer();                  // appel : MAINTENANT ça s'exécute
saluer();                  // on peut rappeler autant qu'on veut`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Déclarer <code>function f() { ... }</code> sans l'appeler, ça… ?`,
          options: ['exécute le code', 'ne fait rien encore', 'provoque une erreur'],
          bonne: 1,
          explication: "Déclarer range la recette ; il faut l'APPELER avec f() pour l'exécuter.",
        },
        {
          type: 'completer',
          enonce: `Complète pour <b>appeler</b> la fonction et ranger son résultat dans <code>son</code>.`,
          extract: ['son'],
          codeInitial: 'function crie() {\n  return "AH";\n}\nlet son = ___;',
          solution: 'function crie() {\n  return "AH";\n}\nlet son = crie();',
          verifie: (v, code) =>
            (v.son === 'AH' && /crie\s*\(/.test(code)) || 'Appelle crie() pour récupérer "AH".',
          indice: 'Ajoute les parenthèses : let son = crie();',
        },
        {
          type: 'bug',
          enonce: `Le joueur a oublié les parenthèses : <code>m</code> reçoit la fonction, pas son résultat. Corrige.`,
          extract: ['m'],
          codeInitial: 'function bonjour() {\n  return "hi";\n}\nlet m = bonjour;',
          solution: 'function bonjour() {\n  return "hi";\n}\nlet m = bonjour();',
          verifie: v =>
            v.m === 'hi' || 'Sans parenthèses, m contient la fonction elle-même, pas "hi".',
          indice: 'Pour EXÉCUTER la fonction, ajoute () : bonjour().',
        },
        {
          type: 'ecrire',
          enonce: `Déclare une fonction <code>deux()</code> qui renvoie <b>2</b>, puis appelle-la dans <code>r</code>.`,
          extract: ['r'],
          codeInitial: '// déclare deux() puis : let r = ...\n',
          solution: 'function deux() {\n  return 2;\n}\nlet r = deux();',
          verifie: (v, code) =>
            (v.r === 2 && /function/.test(code)) ||
            'r doit recevoir le résultat de ta fonction deux().',
          indice: 'function deux() { return 2; } puis let r = deux();',
        },
      ],
      codeInitial:
        "// Crée la fonction doublePas() : elle doit appeler marche() deux fois.\n// Les appels sont déjà écrits, mais la fonction n'existe pas encore !\n\ndoublePas();\ndoublePas();\n",
      indice:
        'function doublePas() { marche(); marche(); }  — écris-la au-dessus des deux appels doublePas();',
      solution: 'function doublePas() {\n  marche();\n  marche();\n}\n\ndoublePas();\ndoublePas();',
      requis: [
        {
          re: /function\s+doublePas\s*\(/,
          msg: 'Déclare la fonction : function doublePas() { ... }',
        },
      ],
      etang: etang(6, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0],
        [4, 0, 'mouche'],
      ]),
      api(sim) {
        return { marche: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
      },
      check(sim) {
        if (sim.frog.x === 4 && sim.mangees > 0) return true;
        return `Le castor est sur la case ${sim.frog.x} au lieu de la case 4. doublePas() doit faire exactement 2 pas !`;
      },
    },
    {
      titre: 'Les paramètres',
      lecon: `📖 Un <b>paramètre</b> rend une fonction réglable :
      <code>function repeter(n) { ... }</code> — à l'intérieur, <code>n</code> contient
      la valeur passée à l'appel : <code>repeter(3)</code> → n vaut 3.
      Une même fonction peut ainsi faire des choses différentes selon l'appel !
      <br><br>💼 <b>Dans une vraie appli :</b> <code>envoyerEmail(destinataire)</code> sert pour
      mille destinataires, <code>chercher(motCle)</code> pour mille recherches. Sans paramètres,
      il faudrait une fonction par cas — les paramètres transforment une recette figée
      en outil universel.`,
      objectif: `Complète <code>transporte(n)</code> pour qu'elle appelle <code>marche()</code> <b>n fois</b>
      (avec une boucle !). Les appels <code>transporte(3)</code> puis <code>transporte(2)</code> mèneront le castor à la case 5.`,
      decortiquer: [
        {
          titre: 'Une fonction réglable',
          code: `function repeter(n) {      // n est un paramètre : réglable à l'appel
  console.log(n);
}
repeter(3);                // n vaut 3
repeter(7);                // n vaut 7 : même fonction, autre valeur`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>function f(x) { return x + 1; }</code> — que renvoie <code>f(10)</code> ?`,
          options: ['1', '10', '11'],
          bonne: 2,
          explication: 'x reçoit 10, donc x + 1 vaut 11.',
        },
        {
          type: 'completer',
          enonce: `Complète l'opérateur pour que <code>ajoute(a, b)</code> renvoie leur <b>somme</b>.`,
          extract: ['ajoute'],
          codeInitial: 'function ajoute(a, b) {\n  return a ___ b;\n}',
          solution: 'function ajoute(a, b) {\n  return a + b;\n}',
          verifie: v =>
            (typeof v.ajoute === 'function' && v.ajoute(2, 3) === 5) ||
            'ajoute(2, 3) doit renvoyer 5.',
          indice: 'Additionne les deux paramètres : return a + b;',
        },
        {
          type: 'bug',
          enonce: `Cette fonction ignore son paramètre et renvoie toujours 4. Corrige-la pour utiliser <code>n</code>.`,
          extract: ['fois2'],
          codeInitial: 'function fois2(n) {\n  return 2 * 2;\n}',
          solution: 'function fois2(n) {\n  return n * 2;\n}',
          verifie: v =>
            (typeof v.fois2 === 'function' && v.fois2(5) === 10 && v.fois2(3) === 6) ||
            'fois2(n) doit renvoyer n × 2, pas toujours 4.',
          indice: 'Utilise le paramètre n : return n * 2;',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>function carre(n)</code> qui renvoie <b>n × n</b>.`,
          extract: ['carre'],
          codeInitial: '// ta fonction carre ici\n',
          solution: 'function carre(n) {\n  return n * n;\n}',
          verifie: v =>
            (typeof v.carre === 'function' && v.carre(4) === 16 && v.carre(3) === 9) ||
            'carre(4) doit renvoyer 16.',
          indice: 'function carre(n) { return n * n; }',
        },
      ],
      codeInitial:
        '// Complète la fonction : elle doit appeler marche() n fois.\n\nfunction transporte(n) {\n  // à toi de jouer !\n}\n\ntransporte(3);\ntransporte(2);\n',
      indice: 'Dans le corps de la fonction : for (let i = 0; i < n; i++) { marche(); }',
      solution:
        'function transporte(n) {\n  for (let i = 0; i < n; i++) {\n    marche();\n  }\n}\n\ntransporte(3);\ntransporte(2);',
      requis: [
        {
          re: /function\s+transporte\s*\(\s*n\s*\)/,
          msg: 'Garde la fonction transporte(n) avec son paramètre n !',
        },
      ],
      etang: etang(7, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0],
        [4, 0],
        [5, 0, 'mouche'],
      ]),
      api(sim) {
        return { marche: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
      },
      check(sim) {
        if (sim.frog.x === 5 && sim.mangees > 0) return true;
        return `Le castor est sur la case ${sim.frog.x} au lieu de la case 5. transporte(n) doit faire exactement n pas !`;
      },
    },
    {
      titre: 'Renvoyer une valeur : return',
      lecon: `📖 Avec <code>return</code>, une fonction <b>renvoie un résultat</b> qu'on peut réutiliser :
      <code>function double(n) { return n * 2; }</code>
      <code>let d = double(4);</code> → d vaut 8.
      Sans return, la fonction renvoie <code>undefined</code> — rien du tout !
      <br><br>💼 <b>Dans une vraie appli :</b> <code>calculerTotal(panier)</code> renvoie un
      nombre que trois écrans réutilisent : le panier, la page de paiement, l'email de
      confirmation. Une fonction qui <b>renvoie</b> au lieu d'afficher est réutilisable
      partout — c'est pour ça qu'on sépare toujours calcul et affichage.`,
      objectif: `Le castor additionne ses piles de rondins ! Écris la fonction <code>somme(a, b)</code> qui <b>renvoie</b> l'addition de ses deux paramètres.
      Si elle est correcte, le castor marchera jusqu'à la case <code>somme(2, 3)</code> — pile le rondin 🪵 !`,
      decortiquer: [
        {
          titre: 'Renvoyer un résultat',
          code: `function double(n) {
  return n * 2;     // renvoie le résultat à celui qui appelle
}
let d = double(4);  // d vaut 8
// sans return, une fonction renvoie undefined`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>function f() { 5; }</code> (sans return) — que vaut <code>f()</code> ?`,
          options: ['5', 'undefined', 'erreur'],
          bonne: 1,
          explication:
            "Sans return, une fonction ne renvoie rien d'utile : le résultat est undefined.",
        },
        {
          type: 'completer',
          enonce: `Complète le mot-clé pour <b>renvoyer</b> la moitié de <code>n</code>.`,
          extract: ['moitie'],
          codeInitial: 'function moitie(n) {\n  ___ n / 2;\n}',
          solution: 'function moitie(n) {\n  return n / 2;\n}',
          verifie: v =>
            (typeof v.moitie === 'function' && v.moitie(10) === 5) || 'moitie(10) doit renvoyer 5.',
          indice: 'Renvoie le calcul avec return : return n / 2;',
        },
        {
          type: 'bug',
          enonce: `Cette fonction calcule mais oublie de <b>renvoyer</b> : elle donne undefined. Corrige.`,
          extract: ['somme'],
          codeInitial: 'function somme(a, b) {\n  a + b;\n}',
          solution: 'function somme(a, b) {\n  return a + b;\n}',
          verifie: v =>
            (typeof v.somme === 'function' && v.somme(2, 3) === 5) ||
            'Ajoute return : sans lui, somme(2,3) vaut undefined.',
          indice: 'Il manque return devant a + b.',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>function max2(a, b)</code> qui renvoie <b>le plus grand</b> des deux.`,
          extract: ['max2'],
          codeInitial: '// ta fonction max2 ici\n',
          solution: 'function max2(a, b) {\n  return a > b ? a : b;\n}',
          verifie: v =>
            (typeof v.max2 === 'function' && v.max2(3, 8) === 8 && v.max2(9, 2) === 9) ||
            'max2 doit renvoyer le plus grand des deux nombres.',
          indice: 'Un ternaire renvoie le plus grand : return a > b ? a : b;',
        },
      ],
      codeInitial:
        '// La fonction doit RENVOYER la somme de a et b.\n\nfunction somme(a, b) {\n  return 0;\n}\n',
      indice:
        'Remplace return 0; par return a + b;  — le résultat est renvoyé à celui qui appelle la fonction.',
      solution: 'function somme(a, b) {\n  return a + b;\n}',
      requis: [
        { re: /function\s+somme\s*\(/, msg: 'Déclare la fonction somme(a, b) !' },
        { re: /\breturn\b/, msg: 'Utilise return pour renvoyer le résultat !' },
      ],
      etang: etang(7, 1, 0, 0, [
        [0, 0],
        [5, 0, 'mouche'],
      ]),
      extract: ['somme'],
      after(v, sim) {
        if (typeof v.somme !== 'function') return 'Il faut déclarer une fonction nommée somme !';
        let r;
        try {
          r = v.somme(2, 3);
          if (r !== 5)
            return `somme(2, 3) devrait renvoyer 5, mais elle renvoie ${r}. As-tu bien écrit return a + b; ?`;
          if (v.somme(10, -4) !== 6)
            return 'somme(10, -4) devrait renvoyer 6 — additionne les deux paramètres, sans nombres en dur !';
        } catch (e) {
          return traduireErreur(e);
        }
        allerA(sim, 5, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le castor n'a pas atteint le rondin.";
      },
    },
    {
      titre: 'Les fonctions fléchées',
      lecon: `📖 La <b>fonction fléchée</b> est une écriture courte :
      <code>const double = n =&gt; n * 2;</code>
      se lit « double est la fonction qui, à n, associe n * 2 ».
      Pas besoin de <code>return</code> ni d'accolades quand il n'y a qu'une expression !
      <br><br>💼 <b>Dans une vraie appli :</b> le JavaScript moderne est truffé de fléchées,
      surtout en callback : <code>prix.filter(p =&gt; p &lt; 10)</code>,
      <code>bouton.addEventListener("click", () =&gt; ouvrir())</code>. Tu en liras
      (et écriras) des dizaines par jour.`,
      objectif: `Écris <code>triple</code> en <b>fonction fléchée</b> : elle renvoie son paramètre multiplié par 3.
      Le castor marchera jusqu'à la case <code>triple(2)</code>, où l'attend un rondin 🪵.`,
      decortiquer: [
        {
          titre: "L'écriture courte : la flèche",
          code: `const double = n => n * 2;    // => remplace function ET return
double(5);                    // 8... non, 10 !
const salut = () => "coucou"; // sans paramètre : parenthèses vides`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>const f = x => x + 1;</code> — que vaut <code>f(4)</code> ?`,
          options: ['4', '5', 'x + 1'],
          bonne: 1,
          explication: 'La fléchée renvoie x + 1 ; avec x = 4, cela fait 5.',
        },
        {
          type: 'completer',
          enonce: `Complète l'opérateur de la fléchée <code>triple</code> (résultat n × 3).`,
          extract: ['triple'],
          codeInitial: 'const triple = n => n ___ 3;',
          solution: 'const triple = n => n * 3;',
          verifie: (v, code) =>
            (typeof v.triple === 'function' && v.triple(2) === 6 && /=>/.test(code)) ||
            'triple(2) doit renvoyer 6.',
          indice: "La multiplication s'écrit * : n => n * 3.",
        },
        {
          type: 'bug',
          enonce: `Le joueur a écrit <code>-&gt;</code> au lieu de la vraie flèche. Corrige.`,
          extract: ['moins1'],
          codeInitial: 'const moins1 = n -> n - 1;',
          solution: 'const moins1 = n => n - 1;',
          verifie: (v, code) =>
            (typeof v.moins1 === 'function' && v.moins1(5) === 4 && /=>/.test(code)) ||
            "La flèche s'écrit => (égal + chevron).",
          indice: 'En JavaScript la flèche est =>, pas ->.',
        },
        {
          type: 'ecrire',
          enonce: `Écris en <b>fonction fléchée</b> <code>const moitie</code> qui renvoie <b>n / 2</b>.`,
          extract: ['moitie'],
          codeInitial: '// ta fléchée ici\n',
          solution: 'const moitie = n => n / 2;',
          verifie: (v, code) =>
            (typeof v.moitie === 'function' && v.moitie(10) === 5 && /=>/.test(code)) ||
            'moitie(10) doit renvoyer 5, en fléchée.',
          indice: 'const moitie = n => n / 2;',
        },
      ],
      codeInitial:
        '// Écris triple en fonction fléchée : paramètre n, résultat n * 3.\n\nconst triple = null;\n',
      indice: 'const triple = n => n * 3;  — la flèche => remplace function et return.',
      solution: 'const triple = n => n * 3;',
      requis: [{ re: /=>/, msg: 'Utilise la flèche => pour écrire une fonction fléchée !' }],
      etang: etang(8, 1, 0, 0, [
        [0, 0],
        [6, 0, 'mouche'],
      ]),
      extract: ['triple'],
      after(v, sim) {
        if (typeof v.triple !== 'function')
          return 'triple doit être une fonction fléchée, pas une simple valeur !';
        let r;
        try {
          r = v.triple(2);
          if (r !== 6) return `triple(2) devrait renvoyer 6, mais elle renvoie ${r}.`;
          if (v.triple(4) !== 12)
            return 'triple(4) devrait renvoyer 12 — multiplie le paramètre par 3 !';
        } catch (e) {
          return traduireErreur(e);
        }
        allerA(sim, 6, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le castor n'a pas atteint le rondin.";
      },
    },
    {
      titre: 'Une fonction en paramètre',
      lecon: `📖 En JavaScript, une fonction est une valeur comme une autre :
      on peut la <b>passer en paramètre</b> à une autre fonction (un « callback »).
      ⚠️ On passe la fonction <b>sans parenthèses</b> : <code>repete(3, marche)</code>
      — avec <code>marche()</code>, on passerait son <i>résultat</i>, pas la fonction !
      <br><br>💼 <b>Dans une vraie appli :</b> tout l'événementiel repose sur les callbacks :
      « au clic, exécute ceci », « quand la réponse arrive, fais cela », « dans 3 secondes,
      lance ça ». Donner une fonction à exécuter <b>plus tard</b>, c'est le cœur du
      JavaScript interactif.`,
      objectif: `La fonction <code>repete(n, fn)</code> appelle <code>fn</code> n fois.
      Utilise-la pour faire marcher le castor <b>3 fois</b> : passe-lui le nombre 3 et la fonction <code>marche</code>.`,
      decortiquer: [
        {
          titre: 'Passer une fonction en paramètre',
          code: `function repete(n, fn) {   // fn est une FONCTION passée en paramètre
  for (let i = 0; i < n; i++) fn();
}
function coucou() { console.log("hi"); }
repete(3, coucou);         // sans () : on passe la fonction, pas son résultat`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Pour passer la fonction <code>saute</code> en callback, on écrit… ?`,
          options: ['saute()', 'saute', 'function saute'],
          bonne: 1,
          explication:
            'Sans parenthèses, on passe la fonction elle-même ; avec (), on passerait son résultat.',
        },
        {
          type: 'completer',
          enonce: `Complète l'appel pour exécuter <code>plusUn</code> <b>4 fois</b> (n doit valoir 4).`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\nfaire(4, ___);',
          solution:
            'let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\nfaire(4, plusUn);',
          verifie: (v, code) =>
            (v.n === 4 && /plusUn\s*\)/.test(code)) || 'Passe plusUn SANS parenthèses à faire().',
          indice: 'faire(4, plusUn); — sans () après plusUn.',
        },
        {
          type: 'bug',
          enonce: `Le joueur a mis des parenthèses à <code>plusUn</code> : il passe son résultat, pas la fonction. Corrige.`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\nfaire(3, plusUn());',
          solution:
            'let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\nfaire(3, plusUn);',
          verifie: (v, code) =>
            (v.n === 3 && /plusUn\s*\)/.test(code)) ||
            'Enlève les () : passe la fonction plusUn, pas plusUn().',
          indice: 'faire(3, plusUn); — la fonction se passe sans parenthèses.',
        },
        {
          type: 'ecrire',
          enonce: `Appelle <code>faire</code> pour exécuter <code>plusUn</code> <b>5 fois</b> (n doit valoir 5).`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\n// appelle faire ici\n',
          solution:
            'let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\nfaire(5, plusUn);',
          verifie: (v, code) =>
            (v.n === 5 && /plusUn\s*\)/.test(code)) || 'faire(5, plusUn) doit porter n à 5.',
          indice: 'faire(5, plusUn);',
        },
      ],
      codeInitial:
        '// repete(n, fn) appelle la fonction fn, n fois de suite.\n// Passe-lui marche SANS parenthèses !\n\nrepete(3, marche());\n',
      indice:
        "repete(3, marche);  — sans parenthèses après marche : on passe la fonction elle-même, et c'est repete qui l'appellera.",
      solution: 'repete(3, marche);',
      requis: [
        {
          re: /repete\s*\(\s*\d+\s*,\s*marche\s*\)/,
          msg: 'Passe la fonction marche sans parenthèses : repete(3, marche)',
        },
      ],
      etang: etang(5, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0, 'mouche'],
      ]),
      api(sim) {
        const marche = () => allerA(sim, sim.frog.x + 1, sim.frog.y);
        return {
          marche,
          repete: (n, fn) => {
            for (let i = 0; i < n; i++) fn();
          },
        };
      },
      check(sim) {
        if (sim.frog.x === 3 && sim.mangees > 0) return true;
        return `Le castor est sur la case ${sim.frog.x} au lieu de la case 3.`;
      },
      bravo() {
        return "🎉 Bravo ! Passer une fonction en callback, c'est du solide. Encore deux planches à poser…";
      },
    },
    {
      titre: 'Les paramètres par défaut',
      lecon: `📖 Un paramètre peut avoir une <b>valeur par défaut</b>, utilisée quand on ne le fournit pas :
      <code>function saluer(nom = "toi") { return "Bonjour " + nom; }</code>.
      <code>saluer()</code> → « Bonjour toi » ; <code>saluer("Léo")</code> → « Bonjour Léo ».
      Plus besoin de vérifier soi-même si l'argument manque !
      <br><br>💼 <b>Dans une vraie appli :</b> les fonctions offrent des options sans les imposer :
      <code>trier(liste, ordre = "croissant")</code>, <code>zoomer(niveau = 1)</code>.
      L'appel courant reste court, le cas particulier reste possible — c'est ce qui rend
      une bibliothèque agréable à utiliser.`,
      objectif: `Écris la fonction <code>distance(pas = 2)</code> qui <b>renvoie</b> <code>pas</code>,
      avec <code>2</code> par défaut. Sans argument, le castor marchera jusqu'à la case <code>distance()</code> = 2 🪵.`,
      decortiquer: [
        {
          titre: 'Une valeur de secours pour un paramètre',
          code: `function puissance(base, exposant = 2) {
  return base ** exposant;      // exposant vaut 2 si on ne le donne pas
}
puissance(5);      // 25 (exposant = 2 par défaut)
puissance(5, 3);   // 125 (exposant = 3)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>function f(x = 10) { return x; }</code> — que vaut <code>f()</code> ?`,
          options: ['undefined', '10', 'erreur'],
          bonne: 1,
          explication: 'Sans argument, x prend sa valeur par défaut : 10.',
        },
        {
          type: 'completer',
          enonce: `Donne à <code>taux</code> la valeur par défaut <code>1</code>.`,
          extract: ['prix'],
          codeInitial:
            'function calcul(montant, taux ___ 1) {\n  return montant * taux;\n}\nlet prix = calcul(50);',
          solution:
            'function calcul(montant, taux = 1) {\n  return montant * taux;\n}\nlet prix = calcul(50);',
          verifie: v => v.prix === 50 || 'Avec taux = 1 par défaut, calcul(50) renvoie 50.',
          indice: "Une valeur par défaut s'écrit avec = : taux = 1.",
        },
        {
          type: 'bug',
          enonce: `<code>bonjour()</code> renvoie « Bonjour undefined » : donne une valeur par défaut à <code>nom</code>.`,
          extract: ['msg'],
          codeInitial:
            'function bonjour(nom) {\n  return "Bonjour " + nom;\n}\nlet msg = bonjour();',
          solution:
            'function bonjour(nom = "toi") {\n  return "Bonjour " + nom;\n}\nlet msg = bonjour();',
          verifie: v => v.msg === 'Bonjour toi' || 'Ajoute nom = "toi" pour éviter le undefined.',
          indice: 'function bonjour(nom = "toi") { ... }',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>function saut(hauteur = 3)</code> qui renvoie <code>hauteur</code>.`,
          extract: ['saut'],
          codeInitial: '// ta fonction saut ici\n',
          solution: 'function saut(hauteur = 3) {\n  return hauteur;\n}',
          verifie: v =>
            (typeof v.saut === 'function' && v.saut() === 3 && v.saut(7) === 7) ||
            'saut() doit renvoyer 3, saut(7) doit renvoyer 7.',
          indice: 'function saut(hauteur = 3) { return hauteur; }',
        },
      ],
      codeInitial:
        '// distance(pas) doit renvoyer pas, avec 2 par défaut.\n\nfunction distance(pas) {\n  return pas;\n}\n',
      indice:
        'Donne une valeur par défaut au paramètre : function distance(pas = 2) { return pas; }',
      solution: 'function distance(pas = 2) {\n  return pas;\n}',
      requis: [
        {
          re: /function\s+distance\s*\(\s*pas\s*=\s*2\s*\)/,
          msg: 'Déclare distance(pas = 2) avec une valeur par défaut !',
        },
      ],
      etang: etang(5, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0, 'mouche'],
      ]),
      extract: ['distance'],
      after(v, sim) {
        if (typeof v.distance !== 'function')
          return 'Il faut déclarer une fonction nommée distance !';
        try {
          if (v.distance() !== 2)
            return 'Sans argument, distance() doit renvoyer la valeur par défaut 2.';
          if (v.distance(4) !== 4)
            return 'Avec un argument, distance(4) doit renvoyer 4 — pas de nombre en dur !';
        } catch (e) {
          return traduireErreur(e);
        }
        allerA(sim, v.distance(), 0);
      },
      check(sim) {
        if (sim.frog.x === 2 && sim.mangees > 0) return true;
        return `Le castor est sur la case ${sim.frog.x} au lieu de la case 2 (la valeur par défaut).`;
      },
      bravo() {
        return '🎉 Paramètres par défaut acquis : tes fonctions gèrent les arguments manquants toutes seules.';
      },
    },
    {
      titre: 'Rest et spread : les trois points',
      lecon: `📖 Les trois points <code>...</code> ont deux usages symétriques :
      <b>rest</b> rassemble un nombre variable d'arguments dans un tableau —
      <code>function somme(...nombres) { … }</code> ;
      <b>spread</b> fait l'inverse, il <b>étale</b> un tableau —
      <code>const b = [...a, 4];</code> ou <code>Math.max(...a)</code>.
      <br><br>💼 <b>Dans une vraie appli :</b> le spread copie sans abîmer l'original :
      <code>const nouveauPanier = [...panier, article]</code> — le panier d'avant reste intact
      (indispensable en React !). Et le rest permet à <code>console.log</code> d'accepter
      1 ou 100 arguments.`,
      objectif: `Écris <code>total(...nombres)</code> qui <b>additionne tous</b> ses arguments, quel que soit leur nombre.
      Le castor marchera jusqu'à la case <code>total(1, 2)</code> = 3 🪵.`,
      decortiquer: [
        {
          titre: 'Rassembler, puis étaler',
          code: `function moyenne(...notes) {   // rest : toutes les notes dans un tableau
  let s = 0;
  for (const n of notes) s = s + n;
  return s / notes.length;
}
moyenne(10, 14, 12);          // 3 arguments rassemblés → 12

const a = [1, 2];
const b = [...a, 3];          // spread : b vaut [1, 2, 3]`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>function f(...a) { return a.length; }</code> — que vaut <code>f(1, 2, 3)</code> ?`,
          options: ['1', '3', 'undefined'],
          bonne: 1,
          explication: 'rest rassemble les 3 arguments dans le tableau a : a.length vaut 3.',
        },
        {
          type: 'completer',
          enonce: `Rassemble tous les arguments dans <code>args</code> : complète les trois points.`,
          extract: ['combien'],
          codeInitial:
            'function compter(___args) {\n  return args.length;\n}\nlet combien = compter(5, 6, 7, 8);',
          solution:
            'function compter(...args) {\n  return args.length;\n}\nlet combien = compter(5, 6, 7, 8);',
          verifie: v => v.combien === 4 || 'Avec ...args, compter(5,6,7,8) renvoie 4.',
          indice: "Le rest s'écrit avec trois points : ...args.",
        },
        {
          type: 'completer',
          enonce: `Fusionne les tableaux : <code>plus</code> doit valoir <code>[1, 2, 3]</code>.`,
          extract: ['plus'],
          codeInitial: 'const base = [1, 2];\nconst plus = [___base, 3];',
          solution: 'const base = [1, 2];\nconst plus = [...base, 3];',
          verifie: v =>
            (Array.isArray(v.plus) && v.plus.length === 3 && v.plus[2] === 3) ||
            'Étale base avec ...base : [...base, 3].',
          indice: 'Le spread étale le tableau : [...base, 3].',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>function max(...vals)</code> qui renvoie le plus grand grâce à <code>Math.max</code> et au spread.`,
          extract: ['max'],
          codeInitial: '// ta fonction max ici (indice : Math.max(...vals))\n',
          solution: 'function max(...vals) {\n  return Math.max(...vals);\n}',
          verifie: v =>
            (typeof v.max === 'function' && v.max(3, 9, 5) === 9 && v.max(2, 1) === 2) ||
            'max(3,9,5) doit renvoyer 9 : Math.max(...vals).',
          indice: 'function max(...vals) { return Math.max(...vals); }',
        },
      ],
      codeInitial:
        '// total doit additionner TOUS ses arguments, quel que soit leur nombre.\n\nfunction total(a, b) {\n  return a + b;\n}\n',
      indice:
        'Rassemble les arguments avec le rest, puis additionne : function total(...nombres) { let s = 0; for (const n of nombres) s = s + n; return s; }',
      solution:
        'function total(...nombres) {\n  let s = 0;\n  for (const n of nombres) {\n    s = s + n;\n  }\n  return s;\n}',
      requis: [
        {
          re: /function\s+total\s*\(\s*\.\.\.\s*\w+\s*\)/,
          msg: 'Rassemble les arguments avec le rest : total(...nombres) !',
        },
      ],
      etang: etang(6, 1, 0, 0, [
        [0, 0],
        [3, 0, 'mouche'],
      ]),
      extract: ['total'],
      after(v, sim) {
        if (typeof v.total !== 'function') return 'Il faut déclarer une fonction nommée total !';
        try {
          if (v.total(1, 2) !== 3) return 'total(1, 2) doit renvoyer 3.';
          if (v.total(2, 3, 5) !== 10)
            return 'total(2, 3, 5) doit renvoyer 10 — additionne TOUS les arguments, pas seulement deux !';
          if (v.total() !== 0) return 'total() sans argument doit renvoyer 0.';
        } catch (e) {
          return traduireErreur(e);
        }
        allerA(sim, v.total(1, 2), 0);
      },
      check(sim) {
        if (sim.frog.x === 3 && sim.mangees > 0) return true;
        return `Le castor est sur la case ${sim.frog.x} au lieu de la case 3.`;
      },
      bravo() {
        return '🎉 Rest et spread maîtrisés ! Il reste à assembler la boîte à outils complète : le PROJET du barrage 🦫';
      },
    },
    {
      titre: 'PROJET — Le chantier du barrage',
      lecon: `🦫 Grand jour sur le chantier : le castor reçoit des chargements de rondins de
      taille variable, parfois un bonus d'énergie… et un règlement strict (jamais plus de
      8 pas par voyage). Plutôt qu'un gros bloc de code, tu vas construire une <b>boîte à
      outils</b> : trois petites fonctions, chacune avec un seul travail, qui s'appellent
      entre elles.
      <br><br>💼 <b>Dans une vraie appli :</b> c'est comme ça qu'on écrit du code
      professionnel : des petites fonctions à responsabilité unique
      (<code>total</code> → additionner, <code>plafonne</code> → limiter,
      <code>distanceFinale</code> → composer les deux), testables séparément et
      réutilisables ailleurs. Ce projet rassemble <b>tout le monde 4</b> : déclaration,
      paramètres, défauts, rest/spread, return et fléchées.`,
      objectif: `Construis la boîte à outils : <code>total(...nombres)</code> additionne
      <b>tous</b> ses arguments (rest) ; <code>plafonne</code>, une <b>fléchée</b>, limite
      une distance à <code>pasMax</code> ; <code>distanceFinale(d, bonus = 0)</code> ajoute
      le bonus (0 par défaut) puis plafonne. Calcule <code>cible</code> avec
      <code>charges</code> (un tableau : spread !) et <code>bonus</code>, puis
      <code>marcheA(cible)</code>.`,
      decortiquer: [
        {
          titre: 'Une boîte à outils, pas un gros bloc',
          code: `// Trois petites fonctions à responsabilité unique :
function total(...n) { /* additionner */ }
const plafonne = d => { /* limiter */ };
function distanceFinale(d, bonus = 0) {
  return plafonne(d + bonus);   // composer les deux autres
}
// Chacune se comprend, se teste et se réutilise seule.`,
        },
        {
          titre: "Le trajet d'une donnée",
          code: `// charges = [2, 3], bonus = 1, pasMax = 8
total(...charges)          // spread → total(2, 3) → 5
distanceFinale(5, 1)       // 5 + 1 = 6, puis plafonne(6)
plafonne(6)                // 6 ≤ 8 → 6
marcheA(6)                 // le castor part case 6`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>function f(x = 5) { return x; }</code> — que renvoie
          <code>f(undefined)</code> ?`,
          options: ['undefined', '5', 'une erreur'],
          bonne: 1,
          explication:
            "Passer undefined, c'est comme ne rien passer : la valeur par défaut prend le relais. Pratique quand une donnée absente traverse ton code !",
        },
        {
          type: 'refactoriser',
          enonce: `Trois fois le même calcul copié-collé… Écris une fonction <code>carre(n)</code>
          (classique ou fléchée) et utilise-la trois fois — mêmes résultats (9, 25, 49).`,
          codeInitial: 'let aire1 = 3 * 3;\nlet aire2 = 5 * 5;\nlet aire3 = 7 * 7;',
          solution:
            'const carre = n => n * n;\nlet aire1 = carre(3);\nlet aire2 = carre(5);\nlet aire3 = carre(7);',
          extract: ['aire1', 'aire2', 'aire3'],
          verifie: (v, code) => {
            if (!/function|=>/.test(code))
              return 'Déclare une fonction carre (function ou fléchée).';
            if (/3\s*\*\s*3|5\s*\*\s*5|7\s*\*\s*7/.test(code))
              return 'Plus aucun calcul copié-collé : chaque aire passe par carre(...).';
            if (v.aire1 !== 9 || v.aire2 !== 25 || v.aire3 !== 49)
              return 'Le comportement a changé ! Les aires doivent rester 9, 25 et 49.';
            return true;
          },
          indice: 'const carre = n => n * n; puis let aire1 = carre(3); etc.',
        },
        {
          type: 'lire',
          enonce: `Lis l'atelier du castor <b>en entier</b>, puis remplace les trois
          <code>___</code> : le mot-clé qui renvoie, la valeur renvoyée quand la charge dépasse,
          et la variable affichée.`,
          codeInitial: `// ── L'atelier du castor ──────────────────
// Additionne tous les poids reçus (rest)
function total(...poids) {
  let somme = 0;
  for (const p of poids) somme = somme + p;
  ___ somme;                // renvoie le résultat
}

// Limite une charge au maximum autorisé
const limite = (charge, max = 10) =>
  charge > max ? ___ : charge;

// Le chargement du jour
let brut = total(4, 5, 6);
let charge = limite(brut);
parle(___);                 // affiche la charge retenue`,
          solution: `function total(...poids) {
  let somme = 0;
  for (const p of poids) somme = somme + p;
  return somme;
}
const limite = (charge, max = 10) => (charge > max ? max : charge);
let brut = total(4, 5, 6);
let charge = limite(brut);
parle(charge);`,
          extract: ['brut', 'charge'],
          verifie: (v, code) => {
            if (v.brut !== 15) return 'total(4, 5, 6) doit renvoyer 15 — il manque le return ?';
            if (v.charge !== 10)
              return '15 dépasse le max (10) : la limite doit renvoyer max, donc 10.';
            if (!/parle\s*\(\s*charge\s*\)/.test(code))
              return 'Le dernier trou : affiche la variable charge avec parle(charge).';
            return true;
          },
          indice: "Trous dans l'ordre : return, max (la valeur plafond), charge.",
        },
        {
          type: 'predire',
          enonce: `<code>charges</code> vaut <code>[2, 3]</code> et <code>total</code> attend des
          nombres séparés. Comment l'appeler ?`,
          options: ['total(charges)', 'total(...charges)', 'total[charges]'],
          bonne: 1,
          explication:
            'Le spread étale le tableau en arguments séparés : total(...charges) équivaut à total(2, 3).',
        },
      ],
      codeInitial: `// ─── LE CHANTIER DU BARRAGE ─────────────────────────
// Données : charges (un TABLEAU de rondins) et bonus
// (un nombre… ou undefined !). Règle : 8 pas max.

// 1. CONFIGURER
const pasMax = 8;

// 2. OUTILS — ta boîte à outils
//    total(...nombres) : additionne TOUS ses arguments
function total() {
  return 0;
}

//    plafonne : une FLÉCHÉE qui limite d à pasMax
const plafonne = null;

//    distanceFinale(d, bonus = 0) : d + bonus, plafonné
function distanceFinale(d) {
  return d;
}

// 3. CALCULER — la case cible (pense au spread !)
let cible = 0;

// 4. AGIR
marcheA(cible);
`,
      indice:
        'total : function total(...nombres) { let s = 0; for (const n of nombres) s = s + n; return s; }. plafonne : d => (d > pasMax ? pasMax : d). distanceFinale(d, bonus = 0) : return plafonne(d + bonus). Puis cible = distanceFinale(total(...charges), bonus).',
      solution: `// 1. CONFIGURER
const pasMax = 8;

// 2. OUTILS
function total(...nombres) {
  let s = 0;
  for (const n of nombres) {
    s = s + n;
  }
  return s;
}

const plafonne = d => (d > pasMax ? pasMax : d);

function distanceFinale(d, bonus = 0) {
  return plafonne(d + bonus);
}

// 3. CALCULER
let cible = distanceFinale(total(...charges), bonus);

// 4. AGIR
marcheA(cible);`,
      requis: [
        {
          re: /\.\.\./,
          msg: "total rassemble ses arguments avec le rest (...) — et le tableau charges s'étale avec le spread !",
        },
        { re: /=>/, msg: 'plafonne doit être une fonction fléchée (=>) !' },
        { re: /=\s*0\s*\)/, msg: 'Donne au bonus une valeur par défaut : (d, bonus = 0).' },
      ],
      scenarios: [
        {
          label: 'charges [2, 3], bonus 1 → case 6',
          env: { charges: [2, 3], bonus: 1 },
          etang: etang(10, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
          ]),
        },
        {
          label: 'gros chargement [4, 5], bonus 2 → plafonné à 8',
          env: { charges: [4, 5], bonus: 2 },
          etang: etang(10, 1, 0, 0, [
            [0, 0],
            [8, 0, 'mouche'],
          ]),
        },
        {
          label: 'bonus absent (undefined) → défaut 0',
          env: { charges: [1, 2], bonus: undefined },
          etang: etang(10, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        return { marcheA: x => allerA(sim, x, 0) };
      },
      extract: ['total', 'distanceFinale', 'cible'],
      after(v) {
        if (typeof v.total !== 'function') return 'Il faut une fonction total(...nombres) !';
        if (typeof v.distanceFinale !== 'function')
          return 'Il faut une fonction distanceFinale(d, bonus = 0) !';
        try {
          if (v.total(1, 2, 3) !== 6)
            return 'total(1, 2, 3) doit renvoyer 6 — additionne TOUS les arguments (rest).';
          if (v.total() !== 0) return 'total() sans argument doit renvoyer 0.';
          if (v.distanceFinale(3) !== 3)
            return 'distanceFinale(3) doit renvoyer 3 (bonus par défaut : 0).';
          if (v.distanceFinale(5, 10) !== 8)
            return 'distanceFinale(5, 10) doit renvoyer 8 : le plafond pasMax = 8 !';
        } catch (e) {
          return traduireErreur(e);
        }
        if (typeof v.cible !== 'number')
          return 'cible doit contenir un nombre calculé avec ta boîte à outils.';
      },
      check(sim, v, env) {
        const brut = env.charges.reduce((a, b) => a + b, 0) + (env.bonus ?? 0);
        const attendu = Math.min(brut, 8);
        if (sim.frog.x === attendu && sim.mangees > 0) return true;
        return `Le castor est en case ${sim.frog.x}, le rondin en case ${attendu}. Trajet attendu : total(...charges) → + bonus → plafonné à 8.`;
      },
      bravo() {
        return `🦫🏅 Barrage terminé ! Trois petites fonctions composées entre elles, chacune
        avec un seul travail : c'est exactement comme ça qu'on architecture le code d'une
        vraie application. Fin du monde des fonctions ⚙️`;
      },
    },
  ],
};

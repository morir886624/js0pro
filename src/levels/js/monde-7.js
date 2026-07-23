// Monde 7 (piste js). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, traduireErreur, cibleEvenements } from '../_helpers.js';

export default {
  id: 7,
  piste: 'js',
  nom: 'DOM & événements',
  emoji: '🖱️',
  description: 'addEventListener, écouteurs, objet événement',
  mascotte: {
    emoji: '🦆',
    nom: 'le canard',
    verbe: 'nage()',
    butin: '🍞',
    pouvoir:
      'Le canard réagit à tout ! Branche des écouteurs avec addEventListener : chaque clic et chaque touche du clavier le font nager vers les miettes de pain 🍞.',
    bulleMiam: 'Une miette ! 🍞',
    msgHorsLimites: "😱 Le canard a nagé hors de l'étang ! Vérifie tes valeurs.",
    msgChute: x =>
      `🪤 Le canard s'est emmêlé dans les roseaux (case ${x}) ! Il ne peut nager que sur les cases dégagées.`,
  },
  memo: `
    <h3>Brancher</h3>
    <pre>bouton.addEventListener("clic", maFonction);   // SANS ()
bouton.addEventListener("clic", () => { … }); // écrit sur place</pre>
    <h3>L'objet événement</h3>
    <pre>clavier.addEventListener("touche", e => {
  e.touche      // la touche pressée
});
// vraie page : "click", "keydown", e.key, e.target…</pre>
    <h3>Débrancher</h3>
    <pre>function surClic() { … }               // nommée !
bouton.addEventListener("clic", surClic);
bouton.removeEventListener("clic", surClic);  // LA MÊME fonction</pre>
    <h3>Pièges classiques</h3>
    <p>Le callback se passe <b>sans parenthèses</b>. Chaque élément n'appelle que
    SES écouteurs. Une fléchée anonyme ne peut pas être débranchée — nomme
    tes écouteurs dès que tu devras les retirer.</p>`,
  niveaux: [
    {
      titre: 'Écouter un événement',
      lecon: `📖 Sur une page web, le code réagit aux <b>événements</b> : clics, touches, souris…
      On <b>branche une fonction</b> sur un événement avec :
      <code>bouton.addEventListener("clic", maFonction);</code>
      À chaque événement, la fonction est appelée. ⚠️ On la passe <b>sans parenthèses</b> —
      c'est le bouton qui l'appellera ! (Sur une vraie page, l'événement s'appelle <code>"click"</code>.)
      <br><br>💼 <b>Dans une vraie appli :</b> TOUT ce qui est interactif passe par là :
      « Ajouter au panier », « Envoyer », « J'aime »… Une page web, c'est du HTML posé là
      et des dizaines d'<code>addEventListener</code> qui attendent que quelque chose se passe.`,
      objectif: `Le public va cliquer <b>3 fois</b> sur le bouton. Branche la fonction <code>nage</code>
      sur l'événement <code>"clic"</code> du <code>bouton</code> : le canard avancera à chaque clic,
      jusqu'à la miette de pain 🍞 de la case 3.`,
      decortiquer: [
        {
          titre: 'Brancher un écouteur',
          code: `bouton.addEventListener("clic", maFonction);
// à chaque clic, le bouton appelle maFonction
// on la passe SANS parenthèses (sinon on passerait son résultat)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Dans <code>bouton.addEventListener("clic", nage)</code>, on passe <code>nage</code>… ?`,
          options: ['avec des parenthèses', 'sans parenthèses'],
          bonne: 1,
          explication:
            "On passe la fonction elle-même (sans ()) ; c'est le bouton qui l'appellera à chaque clic.",
        },
        {
          type: 'completer',
          enonce: `Complète pour brancher <code>avance</code> sur les clics (n doit valoir 2 après 2 clics).`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener("clic", ___);\nbouton.cliquer();\nbouton.cliquer();',
          solution:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener("clic", avance);\nbouton.cliquer();\nbouton.cliquer();',
          verifie: v => v.n === 2 || 'Branche avance : chaque clic doit faire n + 1.',
          indice: 'Passe avance sans parenthèses : addEventListener("clic", avance).',
        },
        {
          type: 'bug',
          enonce: `Le joueur a mis des parenthèses à <code>avance</code> : il passe son résultat, pas la fonction. Corrige.`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener("clic", avance());\nbouton.cliquer();\nbouton.cliquer();',
          solution:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener("clic", avance);\nbouton.cliquer();\nbouton.cliquer();',
          verifie: (v, code) =>
            (v.n === 2 && /avance\s*\)/.test(code)) ||
            'Enlève les () : passe la fonction avance, pas avance().',
          indice: 'addEventListener("clic", avance) — sans parenthèses après avance.',
        },
        {
          type: 'ecrire',
          enonce: `Branche toi-même <code>avance</code> sur l'événement <code>"clic"</code> (n doit valoir 3 après 3 clics).`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\n// branche avance sur "clic" ici\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();',
          solution:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener("clic", avance);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();',
          verifie: (v, code) =>
            (v.n === 3 && /addEventListener/.test(code)) || 'Après 3 clics, n doit valoir 3.',
          indice: 'bouton.addEventListener("clic", avance);',
        },
      ],
      codeInitial:
        "// bouton.addEventListener(type, fonction) branche une fonction sur un événement.\n// nage() avance le canard d'une case. Le public va cliquer 3 fois !\n\nnage();\n",
      indice:
        'bouton.addEventListener("clic", nage);  — sans parenthèses après nage : le bouton appellera la fonction à chaque clic.',
      solution: 'bouton.addEventListener("clic", nage);',
      requis: [
        {
          re: /addEventListener\s*\(\s*["']clic["']\s*,\s*nage\s*\)/,
          msg: 'Branche la fonction sans parenthèses : bouton.addEventListener("clic", nage);',
        },
      ],
      etang: etang(5, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0, 'mouche'],
      ]),
      api(sim) {
        sim.bouton = cibleEvenements();
        return {
          bouton: sim.bouton,
          nage: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
        };
      },
      after(v, sim) {
        try {
          for (let i = 0; i < 3; i++) sim.bouton._declencher('clic');
        } catch (e) {
          return traduireErreur(e);
        }
      },
      check(sim) {
        if (sim.frog.x === 3 && sim.mangees > 0) return true;
        return `Après les 3 clics, le canard est sur la case ${sim.frog.x} au lieu de la case 3.`;
      },
    },
    {
      titre: 'Un écouteur sur mesure',
      lecon: `📖 L'écouteur peut être une <b>fonction fléchée</b> écrite sur place :
      <code>bouton.addEventListener("clic", () =&gt; { ... });</code>
      Pratique quand la réaction n'existe pas toute prête :
      tu écris exactement ce qui doit se passer à chaque événement.
      <br><br>💼 <b>Dans une vraie appli :</b> la plupart des écouteurs réels sont écrits sur
      place, en fléchée : <code>fermer.addEventListener("click", () =&gt;
      fenetre.classList.add("cachee"))</code>. Court, lisible, à côté de l'élément concerné.`,
      objectif: `Cette fois, le public ne cliquera que <b>2 fois</b>, mais la miette 🍞 est sur la case 4 !
      Branche un écouteur fléché qui appelle <code>nage()</code> <b>deux fois</b> par clic.`,
      decortiquer: [
        {
          titre: 'Un écouteur écrit sur place',
          code: `bouton.addEventListener("clic", () => {
  // ce bloc s'exécute à CHAQUE clic
});`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Un écouteur fléché <code>() => { ... }</code> s'exécute… ?`,
          options: ['une seule fois tout de suite', 'à chaque événement'],
          bonne: 1,
          explication: "Le bloc de l'écouteur est rejoué à chaque fois que l'événement se produit.",
        },
        {
          type: 'completer',
          enonce: `Complète pour nager <b>deux fois</b> par clic (n doit valoir 4 après 2 clics).`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener("clic", () => {\n  avance();\n  ___;\n});\nbouton.cliquer();\nbouton.cliquer();',
          solution:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener("clic", () => {\n  avance();\n  avance();\n});\nbouton.cliquer();\nbouton.cliquer();',
          verifie: v => v.n === 4 || 'Deux appels à avance() par clic × 2 clics = 4.',
          indice: "Ajoute un second avance(); dans le bloc de l'écouteur.",
        },
        {
          type: 'bug',
          enonce: `Il manque la flèche <code>=&gt;</code> : ce n'est pas une fonction valide. Corrige.`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener("clic", () {\n  avance();\n  avance();\n});\nbouton.cliquer();\nbouton.cliquer();',
          solution:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener("clic", () => {\n  avance();\n  avance();\n});\nbouton.cliquer();\nbouton.cliquer();',
          verifie: (v, code) =>
            (v.n === 4 && /=>/.test(code)) || 'Une fléchée a besoin de => entre () et { }.',
          indice: 'Ajoute la flèche : () => { ... }.',
        },
        {
          type: 'ecrire',
          enonce: `Écris un écouteur fléché qui nage <b>3 fois</b> par clic (n doit valoir 3 après 1 clic).`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\n// écris ton écouteur fléché ici\nbouton.cliquer();',
          solution:
            'let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener("clic", () => {\n  avance();\n  avance();\n  avance();\n});\nbouton.cliquer();',
          verifie: (v, code) =>
            (v.n === 3 && /=>/.test(code) && /addEventListener/.test(code)) ||
            'Un clic doit déclencher 3 nages.',
          indice: 'bouton.addEventListener("clic", () => { avance(); avance(); avance(); });',
        },
      ],
      codeInitial:
        '// 2 clics seulement, mais 4 cases à franchir...\n// Écris un écouteur fléché qui nage DEUX fois par clic !\n\nbouton.addEventListener("clic", nage);\n',
      indice:
        'bouton.addEventListener("clic", () => { nage(); nage(); });  — la fléchée est appelée à chaque clic.',
      solution: 'bouton.addEventListener("clic", () => {\n  nage();\n  nage();\n});',
      requis: [
        {
          re: /addEventListener\s*\(\s*["']clic["']/,
          msg: 'Branche un écouteur sur l\'événement "clic" du bouton !',
        },
        { re: /=>/, msg: "Écris l'écouteur en fonction fléchée : () => { ... }" },
      ],
      etang: etang(6, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0],
        [4, 0, 'mouche'],
      ]),
      api(sim) {
        sim.bouton = cibleEvenements();
        return {
          bouton: sim.bouton,
          nage: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
        };
      },
      after(v, sim) {
        try {
          for (let i = 0; i < 2; i++) sim.bouton._declencher('clic');
        } catch (e) {
          return traduireErreur(e);
        }
      },
      check(sim) {
        if (sim.frog.x === 4 && sim.mangees > 0) return true;
        return `Après les 2 clics, le canard est sur la case ${sim.frog.x} au lieu de la case 4. Chaque clic doit le faire nager DEUX fois !`;
      },
    },
    {
      titre: "L'objet événement",
      lecon: `📖 L'écouteur reçoit un <b>objet événement</b> qui décrit ce qui s'est passé :
      <code>clavier.addEventListener("touche", e =&gt; { ... });</code>
      Ici, <code>e.touche</code> contient le nom de la touche pressée.
      (Sur une vraie page : l'événement <code>"keydown"</code> et la propriété <code>e.key</code>.)
      <br><br>💼 <b>Dans une vraie appli :</b> l'objet événement dit tout : <code>e.key</code>
      pour les raccourcis clavier, <code>e.target</code> pour savoir quel élément a été cliqué,
      <code>e.clientX/Y</code> pour le glisser-déposer. Un seul écouteur bien renseigné
      remplace dix écouteurs aveugles.`,
      objectif: `Le public va pianoter ! À chaque touche pressée, <code>e.touche</code> vaut
      <code>"droite"</code> ou <code>"bas"</code>. Fais nager le canard dans la bonne direction
      avec <code>droite()</code> ou <code>bas()</code> — la suite de touches change à chaque situation !`,
      decortiquer: [
        {
          titre: "L'écouteur reçoit un objet événement",
          code: `clavier.addEventListener("touche", e => {
  // e décrit l'événement
  // e.touche contient le nom de la touche pressée
});`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `L'écouteur reçoit un paramètre qui décrit l'événement. On le nomme souvent… ?`,
          options: ['e', 'clic', 'touche'],
          bonne: 0,
          explication:
            "Par convention on l'appelle e (pour « event ») ; il porte les détails de l'événement.",
        },
        {
          type: 'completer',
          enonce: `Complète pour lire le nom de la touche pressée (dir doit valoir "droite").`,
          extract: ['dir'],
          codeInitial:
            'let dir = "";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\nclavier.addEventListener("touche", e => {\n  dir = e.___;\n});\nclavier.presser({ touche: "droite" });',
          solution:
            'let dir = "";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\nclavier.addEventListener("touche", e => {\n  dir = e.touche;\n});\nclavier.presser({ touche: "droite" });',
          verifie: v => v.dir === 'droite' || "Lis la propriété touche de l'événement : e.touche.",
          indice: 'dir = e.touche;',
        },
        {
          type: 'bug',
          enonce: `Le joueur range <code>e</code> entier au lieu de la propriété. Corrige pour obtenir le texte de la touche.`,
          extract: ['dir'],
          codeInitial:
            'let dir = "";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\nclavier.addEventListener("touche", e => {\n  dir = e;\n});\nclavier.presser({ touche: "bas" });',
          solution:
            'let dir = "";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\nclavier.addEventListener("touche", e => {\n  dir = e.touche;\n});\nclavier.presser({ touche: "bas" });',
          verifie: v => v.dir === 'bas' || "e est l'objet entier ; ce qu'il te faut est e.touche.",
          indice: 'Ajoute .touche : dir = e.touche.',
        },
        {
          type: 'ecrire',
          enonce: `Écris l'écouteur pour ranger <code>e.touche</code> dans <code>dir</code> (attendu : "haut").`,
          extract: ['dir'],
          codeInitial:
            'let dir = "";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\n// écris ton écouteur "touche" ici\nclavier.presser({ touche: "haut" });',
          solution:
            'let dir = "";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\nclavier.addEventListener("touche", e => {\n  dir = e.touche;\n});\nclavier.presser({ touche: "haut" });',
          verifie: (v, code) =>
            (v.dir === 'haut' && /e\.touche/.test(code)) || 'dir doit recevoir e.touche.',
          indice: 'clavier.addEventListener("touche", e => { dir = e.touche; });',
        },
      ],
      codeInitial:
        '// e.touche vaut "droite" ou "bas".\n// droite() et bas() font nager le canard d\'une case.\n\nclavier.addEventListener("touche", e => {\n  droite();\n});\n',
      indice: 'Dans l\'écouteur : if (e.touche === "droite") { droite(); } else { bas(); }',
      solution:
        'clavier.addEventListener("touche", e => {\n  if (e.touche === "droite") {\n    droite();\n  } else {\n    bas();\n  }\n});',
      requis: [
        {
          re: /addEventListener\s*\(\s*["']touche["']/,
          msg: 'Branche un écouteur sur l\'événement "touche" du clavier !',
        },
        { re: /\bif\s*\(/, msg: 'Teste e.touche avec un if pour choisir la direction !' },
      ],
      scenarios: [
        {
          label: 'touches pressées : droite, droite, bas',
          env: { touches: ['droite', 'droite', 'bas'] },
          etang: etang(4, 2, 0, 0, [
            [0, 0],
            [1, 0],
            [2, 0],
            [2, 1, 'mouche'],
          ]),
        },
        {
          label: 'touches pressées : bas, droite',
          env: { touches: ['bas', 'droite'] },
          etang: etang(3, 2, 0, 0, [
            [0, 0],
            [0, 1],
            [1, 1, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        sim.clavier = cibleEvenements();
        return {
          clavier: sim.clavier,
          droite: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
          bas: () => allerA(sim, sim.frog.x, sim.frog.y + 1),
        };
      },
      after(v, sim, env) {
        try {
          for (const t of env.touches) sim.clavier._declencher('touche', { touche: t });
        } catch (e) {
          return traduireErreur(e);
        }
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        return `Le canard est en (${sim.frog.x},${sim.frog.y}) : il n'a pas suivi les touches jusqu'à la miette. Lis bien e.touche !`;
      },
    },
    {
      titre: 'Plusieurs écouteurs',
      lecon: `📖 Une page peut avoir <b>plusieurs éléments</b> qui écoutent chacun leurs événements :
      chaque bouton a SES écouteurs, et seul le bouton cliqué appelle les siens.
      <code>boutonA.addEventListener("clic", faireA);</code>
      <code>boutonB.addEventListener("clic", faireB);</code>
      <br><br>💼 <b>Dans une vraie appli :</b> un simple lecteur vidéo écoute déjà « lecture »,
      « pause », « plein écran », la barre de progression, le volume… Une interface est un
      orchestre d'éléments qui écoutent chacun leur partition, indépendamment les uns des autres.`,
      objectif: `Deux boutons commandent le canard : branche <code>droite</code> sur <code>boutonDroite</code>
      et <code>bas</code> sur <code>boutonBas</code>. Le public cliquera sur les deux,
      dans un ordre qui change à chaque situation !`,
      decortiquer: [
        {
          titre: 'Chaque élément a ses écouteurs',
          code: `boutonA.addEventListener("clic", faireA);
boutonB.addEventListener("clic", faireB);
// seul le bouton réellement cliqué appelle SES écouteurs`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>boutonA</code> écoute <code>faireA</code>. Si on clique sur <code>boutonB</code>… ?`,
          options: ["faireA s'exécute", "faireA ne s'exécute pas"],
          bonne: 1,
          explication:
            "Seul le bouton cliqué déclenche ses propres écouteurs : boutonB n'appelle pas faireA.",
        },
        {
          type: 'completer',
          enonce: `Complète pour brancher le 2e écouteur sur <code>boutonB</code> (a = 1, b = 2 attendus).`,
          extract: ['a', 'b'],
          codeInitial:
            'let a = 0, b = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonA = fab(), boutonB = fab();\nboutonA.addEventListener("clic", () => { a = a + 1; });\n___.addEventListener("clic", () => { b = b + 1; });\nboutonA.cliquer();\nboutonB.cliquer();\nboutonB.cliquer();',
          solution:
            'let a = 0, b = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonA = fab(), boutonB = fab();\nboutonA.addEventListener("clic", () => { a = a + 1; });\nboutonB.addEventListener("clic", () => { b = b + 1; });\nboutonA.cliquer();\nboutonB.cliquer();\nboutonB.cliquer();',
          verifie: v => (v.a === 1 && v.b === 2) || 'Le 2e écouteur va sur boutonB : a = 1, b = 2.',
          indice: 'Remplace ___ par boutonB.',
        },
        {
          type: 'bug',
          enonce: `Les deux écouteurs sont branchés sur <code>boutonA</code> : <code>boutonB</code> ne fait rien. Corrige.`,
          extract: ['a', 'b'],
          codeInitial:
            'let a = 0, b = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonA = fab(), boutonB = fab();\nboutonA.addEventListener("clic", () => { a = a + 1; });\nboutonA.addEventListener("clic", () => { b = b + 1; });\nboutonA.cliquer();\nboutonB.cliquer();\nboutonB.cliquer();',
          solution:
            'let a = 0, b = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonA = fab(), boutonB = fab();\nboutonA.addEventListener("clic", () => { a = a + 1; });\nboutonB.addEventListener("clic", () => { b = b + 1; });\nboutonA.cliquer();\nboutonB.cliquer();\nboutonB.cliquer();',
          verifie: v =>
            (v.a === 1 && v.b === 2) ||
            'Le 2e écouteur doit être sur boutonB, sinon b ne bouge pas (a = 1, b = 2).',
          indice: 'Branche le second écouteur sur boutonB, pas boutonA.',
        },
        {
          type: 'ecrire',
          enonce: `Branche sur <code>boutonBas</code> un écouteur qui fait <code>y = y + 1</code> (attendu x = 1, y = 1).`,
          extract: ['x', 'y'],
          codeInitial:
            'let x = 0, y = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonDroite = fab(), boutonBas = fab();\nboutonDroite.addEventListener("clic", () => { x = x + 1; });\n// branche un écouteur sur boutonBas ici\nboutonDroite.cliquer();\nboutonBas.cliquer();',
          solution:
            'let x = 0, y = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonDroite = fab(), boutonBas = fab();\nboutonDroite.addEventListener("clic", () => { x = x + 1; });\nboutonBas.addEventListener("clic", () => { y = y + 1; });\nboutonDroite.cliquer();\nboutonBas.cliquer();',
          verifie: (v, code) =>
            (v.x === 1 && v.y === 1 && /boutonBas\.addEventListener/.test(code)) ||
            'Branche un écouteur sur boutonBas qui fait y + 1.',
          indice: 'boutonBas.addEventListener("clic", () => { y = y + 1; });',
        },
      ],
      codeInitial:
        '// Deux boutons, deux directions... mais un seul est branché !\n\nboutonDroite.addEventListener("clic", droite);\n',
      indice: 'Ajoute la deuxième ligne : boutonBas.addEventListener("clic", bas);',
      solution:
        'boutonDroite.addEventListener("clic", droite);\nboutonBas.addEventListener("clic", bas);',
      requis: [
        {
          re: /boutonDroite\s*\.\s*addEventListener/,
          msg: 'Branche un écouteur sur boutonDroite !',
        },
        {
          re: /boutonBas\s*\.\s*addEventListener/,
          msg: 'Branche aussi un écouteur sur boutonBas !',
        },
      ],
      scenarios: [
        {
          label: 'clics : droite, bas, droite',
          env: { clics: ['droite', 'bas', 'droite'] },
          etang: etang(4, 2, 0, 0, [
            [0, 0],
            [1, 0],
            [1, 1],
            [2, 1, 'mouche'],
          ]),
        },
        {
          label: 'clics : bas, droite',
          env: { clics: ['bas', 'droite'] },
          etang: etang(3, 2, 0, 0, [
            [0, 0],
            [0, 1],
            [1, 1, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        sim.boutons = { droite: cibleEvenements(), bas: cibleEvenements() };
        return {
          boutonDroite: sim.boutons.droite,
          boutonBas: sim.boutons.bas,
          droite: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
          bas: () => allerA(sim, sim.frog.x, sim.frog.y + 1),
        };
      },
      after(v, sim, env) {
        try {
          for (const c of env.clics) sim.boutons[c]._declencher('clic');
        } catch (e) {
          return traduireErreur(e);
        }
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        return `Le canard est en (${sim.frog.x},${sim.frog.y}) : chaque clic doit le faire nager dans la direction de SON bouton !`;
      },
    },
    {
      titre: 'Débrancher un écouteur',
      lecon: `📖 <code>removeEventListener(type, fonction)</code> <b>débranche</b> un écouteur :
      l'événement ne l'appellera plus. ⚠️ Il faut passer <b>exactement la même fonction</b>
      qu'au branchement — c'est pour ça qu'on lui donne un nom au lieu d'une fléchée anonyme !
      <br><br>💼 <b>Dans une vraie appli :</b> un écouteur jamais débranché continue de vivre
      en coulisses : c'est la « fuite mémoire », qui ralentit les pages au fil du temps.
      Brancher au montage, débrancher au démontage — en React, c'est exactement le rôle
      du nettoyage de <code>useEffect</code>.`,
      objectif: `Le public va cliquer <b>5 fois</b>… mais la miette 🍞 est sur la case 3, et après,
      ce sont les roseaux ! Exécute le code pour voir le problème, puis complète <code>surClic</code> :
      quand <code>position()</code> vaut 3, débranche l'écouteur pour que le canard s'arrête.`,
      decortiquer: [
        {
          titre: 'Débrancher un écouteur',
          code: `bouton.addEventListener("clic", surClic);
bouton.removeEventListener("clic", surClic);  // il faut LA MÊME fonction
// → on nomme la fonction (pas de fléchée anonyme, impossible à retrouver)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Pour débrancher un écouteur, on doit passer à <code>removeEventListener</code>… ?`,
          options: ["n'importe quelle fonction", 'exactement la même fonction'],
          bonne: 1,
          explication:
            'removeEventListener ne retire que si on lui redonne LA MÊME fonction (même référence).',
        },
        {
          type: 'completer',
          enonce: `Complète pour débrancher après le 2e clic (n doit s'arrêter à 2).`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  if (n === 2) bouton.___("clic", surClic);\n}\nbouton.addEventListener("clic", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();',
          solution:
            'let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  if (n === 2) bouton.removeEventListener("clic", surClic);\n}\nbouton.addEventListener("clic", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();',
          verifie: v => v.n === 2 || 'Débranche avec removeEventListener quand n vaut 2.',
          indice: 'bouton.removeEventListener("clic", surClic);',
        },
        {
          type: 'bug',
          enonce: `Le joueur passe une <b>nouvelle</b> fléchée à removeEventListener : rien n'est débranché. Corrige.`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  if (n === 2) bouton.removeEventListener("clic", () => {});\n}\nbouton.addEventListener("clic", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();',
          solution:
            'let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  if (n === 2) bouton.removeEventListener("clic", surClic);\n}\nbouton.addEventListener("clic", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();',
          verifie: (v, code) =>
            (v.n === 2 &&
              /removeEventListener\s*\(\s*["']clic["']\s*,\s*surClic\s*\)/.test(code)) ||
            'Passe la MÊME fonction surClic, pas une nouvelle fléchée.',
          indice: 'Redonne la fonction nommée : removeEventListener("clic", surClic).',
        },
        {
          type: 'ecrire',
          enonce: `Complète <code>surClic</code> pour se débrancher quand <code>n</code> vaut <b>3</b> (5 clics, n doit s'arrêter à 3).`,
          extract: ['n'],
          codeInitial:
            'let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  // quand n vaut 3, débranche surClic\n}\nbouton.addEventListener("clic", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();',
          solution:
            'let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  if (n === 3) bouton.removeEventListener("clic", surClic);\n}\nbouton.addEventListener("clic", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();',
          verifie: (v, code) =>
            (v.n === 3 && /removeEventListener/.test(code)) ||
            "n doit s'arrêter à 3 grâce au débranchement.",
          indice: 'if (n === 3) bouton.removeEventListener("clic", surClic);',
        },
      ],
      codeInitial:
        '// 5 clics, mais l\'étang s\'arrête après la case 3 !\n// Complète surClic : à la case 3, débranche l\'écouteur\n// avec bouton.removeEventListener("clic", surClic);\n\nfunction surClic() {\n  nage();\n}\n\nbouton.addEventListener("clic", surClic);\n',
      indice:
        'Dans surClic, après nage() : if (position() === 3) { bouton.removeEventListener("clic", surClic); }',
      solution:
        'function surClic() {\n  nage();\n  if (position() === 3) {\n    bouton.removeEventListener("clic", surClic);\n  }\n}\n\nbouton.addEventListener("clic", surClic);',
      requis: [
        {
          re: /function\s+surClic/,
          msg: "Garde la fonction nommée surClic — on ne peut débrancher qu'une fonction qui a un nom !",
        },
      ],
      etang: etang(5, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0, 'mouche'],
      ]),
      api(sim) {
        sim.bouton = cibleEvenements();
        return {
          bouton: sim.bouton,
          nage: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
          position: () => sim.frog.x,
        };
      },
      after(v, sim) {
        try {
          for (let i = 0; i < 5; i++) sim.bouton._declencher('clic');
        } catch (e) {
          return traduireErreur(e);
        }
      },
      check(sim) {
        if (sim.frog.x === 3 && sim.mangees > 0) return true;
        return `Le canard est sur la case ${sim.frog.x} : il devait s'arrêter pile sur la miette de la case 3 !`;
      },
      bravo() {
        return "🎉 Débrancher au bon moment, c'est acquis ! Dernière représentation : le PROJET du grand stand 🦆";
      },
    },
    {
      titre: 'PROJET — Le grand stand de la mare',
      lecon: `🦆 Jour de fête à la mare : le public commande le canard avec un <b>bouton</b> ET
      un <b>clavier</b>, dans le désordre. Ton programme branche les deux, lit l'objet
      événement… et surtout <b>sait s'arrêter</b> : à la miette, tout est débranché — le
      public peut marteler les commandes, le canard reste bien au sec.
      <br><br>💼 <b>Dans une vraie appli :</b> c'est le cycle de vie complet d'un composant
      interactif : brancher plusieurs écouteurs nommés, réagir selon les détails de
      l'événement, et tout nettoyer quand c'est fini pour ne rien laisser fuir. Ce projet
      rassemble <b>tout le monde 7</b> : addEventListener, écouteurs multiples, objet
      événement et removeEventListener.`,
      objectif: `Écris deux réactions <b>nommées</b> : <code>surClic()</code> (le bouton →
      <code>droite()</code>) et <code>surTouche(e)</code> (le clavier → <code>droite()</code>
      ou <code>bas()</code> selon <code>e.touche</code>). Après chaque mouvement, si
      <code>position()</code> vaut <b>3</b>, débranche <b>les deux</b> écouteurs. Branche le
      tout — et laisse le public se déchaîner 🍞.`,
      decortiquer: [
        {
          titre: 'Des réactions nommées, un garde-fou partagé',
          code: `function surClic() { droite(); verifier(); }
function surTouche(e) { …; verifier(); }

function verifier() {          // appelé après CHAQUE mouvement
  if (position() === 3) {
    bouton.removeEventListener("clic", surClic);
    clavier.removeEventListener("touche", surTouche);
  }
}
// Nommées → débranchables. Anonymes → introuvables.`,
        },
        {
          titre: 'Pourquoi débrancher ?',
          code: `// Sans débranchement, le 4e clic du public...
bouton._clic();   // → droite() → les roseaux 🪤

// Avec : les événements suivants ne trouvent
// plus personne au bout du fil. Le canard est
// sourd aux commandes — et bien au sec.`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Pourquoi écrire <code>function surClic() { … }</code> plutôt qu'une fléchée
          anonyme directement dans <code>addEventListener</code> ?`,
          options: [
            'les fonctions nommées sont plus rapides',
            'pour pouvoir la débrancher ensuite avec removeEventListener',
            'les fléchées ne marchent pas dans addEventListener',
          ],
          bonne: 1,
          explication:
            'removeEventListener exige LA MÊME fonction : une fléchée anonyme est impossible à redonner, donc impossible à débrancher.',
        },
        {
          type: 'refactoriser',
          enonce: `Les deux boutons font exactement la même chose, en double. Écris <b>une</b>
          fonction nommée <code>surClic</code> et branche-la sur les deux (résultat inchangé :
          <code>n</code> vaut <b>4</b>).`,
          codeInitial:
            'let n = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonA = fab(), boutonB = fab();\nboutonA.addEventListener("clic", () => { n = n + 2; });\nboutonB.addEventListener("clic", () => { n = n + 2; });\nboutonA.cliquer();\nboutonB.cliquer();',
          solution:
            'let n = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonA = fab(), boutonB = fab();\nfunction surClic() { n = n + 2; }\nboutonA.addEventListener("clic", surClic);\nboutonB.addEventListener("clic", surClic);\nboutonA.cliquer();\nboutonB.cliquer();',
          extract: ['n'],
          verifie: (v, code) => {
            if (!/function\s+surClic/.test(code))
              return 'Déclare une fonction nommée surClic, partagée par les deux boutons.';
            if ((code.match(/n\s*=\s*n\s*\+\s*2/g) || []).length > 1)
              return "Le corps « n = n + 2 » ne doit plus exister qu'en UN exemplaire.";
            if (v.n !== 4) return 'Le comportement a changé ! n doit toujours valoir 4.';
            return true;
          },
          indice:
            'function surClic() { n = n + 2; } puis boutonA.addEventListener("clic", surClic); et pareil pour boutonB.',
        },
        {
          type: 'lire',
          enonce: `Lis le stand de tir <b>en entier</b>, puis remplace les trois <code>___</code> :
          la propriété de l'événement, la méthode qui ferme le stand, et la variable affichée.`,
          codeInitial: `// ── Le stand de tir aux miettes ──────────
let score = 0;
const cible = { fns: [], addEventListener(t, fn) { this.fns.push(fn); },
  removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); },
  tirer(e) { this.fns.slice().forEach(f => f(e)); } };

// Chaque tir rapporte ses points… jusqu'à 10
function surTir(e) {
  score = score + e.___;         // les points de CE tir
  if (score >= 10) {
    cible.___("tir", surTir);    // on ferme le stand
  }
}
cible.addEventListener("tir", surTir);
cible.tirer({ points: 4 });
cible.tirer({ points: 7 });
cible.tirer({ points: 5 });      // trop tard : stand fermé !
parle(___);                      // affiche le score final`,
          solution: `let score = 0;
const cible = { fns: [], addEventListener(t, fn) { this.fns.push(fn); },
  removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); },
  tirer(e) { this.fns.slice().forEach(f => f(e)); } };
function surTir(e) {
  score = score + e.points;
  if (score >= 10) {
    cible.removeEventListener("tir", surTir);
  }
}
cible.addEventListener("tir", surTir);
cible.tirer({ points: 4 });
cible.tirer({ points: 7 });
cible.tirer({ points: 5 });
parle(score);`,
          extract: ['score'],
          verifie: (v, code) => {
            if (v.score !== 11)
              return 'score doit finir à 11 (4 + 7, le 3e tir arrive stand fermé) : lis e.points et débranche à 10.';
            if (!/removeEventListener/.test(code))
              return 'Le stand se ferme avec removeEventListener("tir", surTir).';
            if (!/parle\s*\(\s*score\s*\)/.test(code))
              return 'Le dernier trou : affiche la variable score.';
            return true;
          },
          indice: "Trous dans l'ordre : points (e.points), removeEventListener, score.",
        },
        {
          type: 'predire',
          enonce: `L'écouteur <code>surClic</code> vient d'être débranché. Le public re-clique
          sur le bouton : que se passe-t-il ?`,
          options: [
            "surClic s'exécute une dernière fois",
            "rien : plus personne n'écoute cet événement",
            'une erreur',
          ],
          bonne: 1,
          explication:
            "Un événement sans écouteur ne fait rien du tout — c'est silencieux et sans danger. Le canard reste sourd, et au sec.",
        },
      ],
      codeInitial: `// ─── LE GRAND STAND DE LA MARE ──────────────────────
// Le public va marteler bouton ET clavier, plus de
// commandes qu'il n'en faut ! La miette est en x = 3 :
// arrivé là, TOUT doit être débranché.

// 1. RÉACTIONS — nommées (sinon, indébranchables !)
function surClic() {
  droite();
}

function surTouche(e) {
  // e.touche vaut "droite" ou "bas"
  droite();
}

// 2. ARRÊT — si position() vaut 3, débranche les deux

// 3. BRANCHER
bouton.addEventListener("clic", surClic);
clavier.addEventListener("touche", surTouche);
`,
      indice:
        'Écris function verifier() { if (position() === 3) { bouton.removeEventListener("clic", surClic); clavier.removeEventListener("touche", surTouche); } } et appelle verifier() à la fin de surClic ET de surTouche. Dans surTouche : if (e.touche === "droite") droite(); else bas();',
      solution: `// 1. RÉACTIONS
function surClic() {
  droite();
  verifier();
}

function surTouche(e) {
  if (e.touche === "droite") {
    droite();
  } else {
    bas();
  }
  verifier();
}

// 2. ARRÊT
function verifier() {
  if (position() === 3) {
    bouton.removeEventListener("clic", surClic);
    clavier.removeEventListener("touche", surTouche);
  }
}

// 3. BRANCHER
bouton.addEventListener("clic", surClic);
clavier.addEventListener("touche", surTouche);`,
      requis: [
        {
          re: /addEventListener\s*\(\s*["']clic["']/,
          msg: 'Branche un écouteur sur le "clic" du bouton !',
        },
        {
          re: /addEventListener\s*\(\s*["']touche["']/,
          msg: 'Branche un écouteur sur la "touche" du clavier !',
        },
        {
          re: /e\s*\.\s*touche|\(\s*\{\s*touche/,
          msg: "Lis la direction dans l'objet événement : e.touche !",
        },
        {
          re: /removeEventListener/,
          msg: 'À la miette (x = 3), débranche tout avec removeEventListener !',
        },
      ],
      scenarios: [
        {
          label: 'bouton, touche bas, bouton, bouton… + 2 commandes de trop',
          env: {
            sequence: [
              ['clic'],
              ['touche', 'bas'],
              ['clic'],
              ['clic'],
              ['clic'],
              ['touche', 'droite'],
            ],
          },
          etang: etang(5, 2, 0, 0, [
            [0, 0],
            [1, 0],
            [1, 1],
            [2, 1],
            [3, 1, 'mouche'],
          ]),
        },
        {
          label: 'clavier seul : droite ×3, puis une commande de trop',
          env: {
            sequence: [['touche', 'droite'], ['touche', 'droite'], ['touche', 'droite'], ['clic']],
          },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0],
            [2, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: 'mélange : clic, touche droite, clic, puis touche bas de trop',
          env: {
            sequence: [['clic'], ['touche', 'droite'], ['clic'], ['touche', 'bas']],
          },
          etang: etang(5, 2, 0, 0, [
            [0, 0],
            [1, 0],
            [2, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        sim.bouton = cibleEvenements();
        sim.clavier = cibleEvenements();
        return {
          bouton: sim.bouton,
          clavier: sim.clavier,
          droite: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
          bas: () => allerA(sim, sim.frog.x, sim.frog.y + 1),
          position: () => sim.frog.x,
        };
      },
      after(v, sim, env) {
        try {
          for (const ev of env.sequence) {
            if (ev[0] === 'clic') sim.bouton._declencher('clic');
            else sim.clavier._declencher('touche', { touche: ev[1] });
          }
        } catch (e) {
          return traduireErreur(e);
        }
      },
      check(sim) {
        if (sim.frog.x === 3 && sim.mangees > 0) return true;
        if (sim.frog.x > 3)
          return `Le canard a dépassé la miette (case ${sim.frog.x}) : les commandes de trop sont passées. Débranche les DEUX écouteurs à la case 3 !`;
        return `Le canard est en (${sim.frog.x},${sim.frog.y}) au lieu de la miette (x = 3). Vérifie surClic, surTouche et e.touche.`;
      },
      bravo() {
        return `🦆🏅 Le stand ferme sur un triomphe ! Brancher, réagir selon l'événement,
        tout débrancher à la fin : tu viens d'écrire le cycle de vie complet d'un composant
        interactif — sans fuite. Fin du monde des événements 🖱️`;
      },
    },
  ],
};

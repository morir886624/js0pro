// Monde 2 (piste js). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, attendre } from '../_helpers.js';

export default {
  id: 2,
  piste: 'js',
  nom: 'Les conditions',
  emoji: '🔀',
  description: 'if/else, comparaisons, ternaires, &&/||, switch, ??',
  mascotte: {
    emoji: '🐢',
    nom: 'la tortue',
    verbe: 'avance()',
    butin: '🥬',
    pouvoir:
      "Lente et prudente, la tortue n'avance QUE si les conditions sont bonnes. Guide-la vers la laitue 🥬 avec if/else, en évitant l'eau profonde, les rochers 🪨 et les serpents 🐍 !",
    bulleMiam: 'Croc ! 🥬',
    bulleAttend: 'Prudence… 😌',
    msgDanger: '🐍 Aïe ! Un serpent attendait sur ce nénuphar et a mordu la tortue !',
    msgHorsLimites: "😱 La tortue est sortie de l'étang ! Vérifie tes valeurs.",
    msgChute: x =>
      `💦 Plouf ! La tortue a coulé dans l'eau profonde (case ${x}). Elle ne peut avancer que sur les nénuphars !`,
  },
  memo: `
    <h3>Décider</h3>
    <pre>if (condition) { … } else { … }
condition ? siVrai : siFaux      // ternaire : produit une valeur
switch (x) {
  case "a": … break;             // break : on sort du switch
  default:  …                    // si aucun case ne correspond
}</pre>
    <h3>Comparer</h3>
    <pre>===  égal        !==  différent
&gt;    plus grand   &gt;=   plus grand ou égal
&lt;    plus petit   &lt;=   plus petit ou égal</pre>
    <h3>Combiner</h3>
    <pre>a && b    ET  — vrai si les DEUX sont vrais
a || b    OU  — vrai si AU MOINS UN est vrai
!a        NON — inverse un booléen
x ?? y    y seulement si x est null/undefined</pre>
    <h3>Pièges classiques</h3>
    <p><code>=</code> range une valeur, <code>===</code> compare. Chaque <code>case</code>
    se termine par <code>break</code>. <code>??</code> ne réagit qu'à
    <code>null</code>/<code>undefined</code> (pas à 0 ni "").</p>`,
  niveaux: [
    {
      titre: 'Le if',
      lecon: `📖 Avec <code>if</code>, ton code peut <b>prendre des décisions</b> :
      <code>if (condition) { ... }</code> — le bloc entre accolades ne s'exécute que si la condition est vraie.
      Pour comparer deux valeurs, on utilise le triple égal : <code>===</code>
      (le simple <code>=</code> sert à ranger une valeur, pas à comparer !).
      <br><br>💼 <b>Dans une vraie appli :</b> chaque clic, chaque saisie déclenche des décisions —
      afficher ou masquer un bouton, accepter ou refuser un formulaire, montrer « Bonjour Léa »
      ou « Connexion ». Le <code>if</code> est l'instruction de décision la plus utilisée de tout JavaScript.`,
      objectif: `La tortue rêve de la laitue 🥬, mais elle n'avance que si la voie est sûre.
      La variable <code>caseSuivante</code> vaut <code>"nenuphar"</code> ou <code>"eau"</code>.
      Appelle <code>avance()</code> <b>seulement</b> si c'est un nénuphar — sinon, plouf !`,
      decortiquer: [
        {
          titre: 'Une décision avec if',
          code: `let feu = "vert";
let passe = false;
if (feu === "vert") {   // === compare deux valeurs
  passe = true;         // exécuté seulement si la condition est vraie
}
// passe vaut true`,
        },
      ],
      exos: [
        {
          type: 'completer',
          enonce: `La case est un nénuphar : fais passer <code>sur</code> à <b>true</b>.`,
          env: { caseSuivante: 'nenuphar' },
          extract: ['sur'],
          codeInitial: 'let sur = false;\nif (caseSuivante === "nenuphar") {\n  sur = ___;\n}',
          solution: 'let sur = false;\nif (caseSuivante === "nenuphar") {\n  sur = true;\n}',
          verifie: v => v.sur === true || 'sur doit valoir true quand la case est un nénuphar.',
          indice: 'Dans le bloc du if, écris sur = true;',
        },
        {
          type: 'predire',
          enonce: `Pour <b>comparer</b> deux valeurs dans un <code>if</code>, on écrit… ?`,
          options: ['=', '==', '==='],
          bonne: 2,
          explication:
            '=== compare deux valeurs ; un seul = sert à RANGER une valeur dans une variable.',
        },
        {
          type: 'bug',
          enonce: `Le joueur voulait comparer, mais a écrit un seul <code>=</code>. Corrige-le.`,
          env: { couleur: 'vert' },
          extract: ['go'],
          codeInitial: 'let go = false;\nif (couleur = "vert") {\n  go = true;\n}',
          solution: 'let go = false;\nif (couleur === "vert") {\n  go = true;\n}',
          verifie: (v, code) =>
            (v.go === true && /===/.test(code)) ||
            'Compare avec === (trois signes égal), pas avec un seul =.',
          indice: 'Remplace le = de la condition par === : if (couleur === "vert").',
        },
        {
          type: 'ecrire',
          enonce: `Écris un <code>if</code> qui met <code>avance</code> à <b>true</b> si <code>terrain</code> vaut <code>"sol"</code>.`,
          env: { terrain: 'sol' },
          extract: ['avance'],
          codeInitial: 'let avance = false;\n// écris ton if ici\n',
          solution: 'let avance = false;\nif (terrain === "sol") {\n  avance = true;\n}',
          verifie: (v, code) =>
            (v.avance === true && /\bif\b/.test(code)) ||
            'Utilise un if qui met avance à true quand terrain vaut "sol".',
          indice: 'if (terrain === "sol") { avance = true; }',
        },
      ],
      codeInitial:
        '// caseSuivante vaut "nenuphar" ou "eau"\n// avance() fait avancer la tortue d\'une case\n\nif (caseSuivante === "???") {\n  avance();\n}\n',
      indice:
        "Remplace ??? par nenuphar (en gardant les guillemets). La comparaison s'écrit avec trois signes égal : ===.",
      solution: 'if (caseSuivante === "nenuphar") {\n  avance();\n}',
      requis: [{ re: /\bif\s*\(/, msg: 'Utilise une instruction if ( ... ) { ... } !' }],
      scenarios: [
        {
          label: 'la case suivante est un nénuphar',
          env: { caseSuivante: 'nenuphar' },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: "la case suivante est de l'eau",
          env: { caseSuivante: 'eau' },
          etang: etang(5, 1, 0, 0, [[0, 0]]),
        },
      ],
      api(sim) {
        return { avance: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
      },
      check(sim, v, env) {
        if (env.caseSuivante === 'nenuphar') {
          if (sim.frog.x === 1) return true;
          return 'La case suivante est un nénuphar : la tortue aurait dû avancer ! Appelle avance() dans le if.';
        }
        if (sim.frog.x === 0) return true;
        return "La case suivante est de l'eau profonde : la tortue ne devait pas bouger !";
      },
    },
    {
      titre: 'if / else',
      lecon: `📖 <code>else</code> veut dire « sinon » :
      <code>if (condition) { planA } else { planB }</code>
      Si la condition est vraie, le plan A s'exécute ; sinon c'est le plan B.
      Exactement un des deux blocs s'exécute, jamais les deux.
      <br><br>💼 <b>Dans une vraie appli :</b> le plan B est aussi important que le plan A :
      mot de passe correct → ouvrir la session, <b>sinon</b> → afficher l'erreur. Un code sans
      <code>else</code> qui oublie le cas d'échec, c'est un bug classique en production.`,
      objectif: `La variable <code>terrain</code> vaut <code>"nenuphar"</code> ou <code>"rocher"</code>.
      Si c'est un nénuphar, <code>avance()</code>. Sinon, <code>attends()</code> sagement — se cogner à un rocher 🪨, ça fait mal, même avec une carapace !`,
      decortiquer: [
        {
          titre: 'Un plan A et un plan B',
          code: `let heure = 21;
let action = "";
if (heure < 20) {
  action = "jouer";   // exécuté si la condition est vraie
} else {
  action = "dormir";  // exécuté SINON
}
// action vaut "dormir" (exactement un bloc s'exécute)`,
        },
      ],
      exos: [
        {
          type: 'completer',
          enonce: `Complète le <code>else</code> pour que <code>plan</code> vaille <b>"B"</b> quand ce n'est pas ouvert.`,
          env: { ouvert: false },
          extract: ['plan'],
          codeInitial:
            'let plan = "";\nif (ouvert === true) {\n  plan = "A";\n} else {\n  plan = ___;\n}',
          solution:
            'let plan = "";\nif (ouvert === true) {\n  plan = "A";\n} else {\n  plan = "B";\n}',
          verifie: v => v.plan === 'B' || 'Dans le else, plan doit valoir "B".',
          indice: 'Dans le bloc else : plan = "B";',
        },
        {
          type: 'predire',
          enonce: `Avec <code>if (false) { a = 1 } else { a = 2 }</code>, que vaut <code>a</code> ?`,
          options: ['1', '2', 'rien'],
          bonne: 1,
          explication: "La condition est fausse, donc c'est le bloc else qui s'exécute : a vaut 2.",
        },
        {
          type: 'bug',
          enonce: `Le joueur a écrit <code>elif</code> — ça n'existe pas en JavaScript. Corrige.`,
          env: { pluie: true },
          extract: ['sortie'],
          codeInitial:
            'let sortie = "dehors";\nif (pluie === true) {\n  sortie = "dedans";\n} elif {\n  sortie = "dehors";\n}',
          solution:
            'let sortie = "dehors";\nif (pluie === true) {\n  sortie = "dedans";\n} else {\n  sortie = "dehors";\n}',
          verifie: (v, code) =>
            (v.sortie === 'dedans' && !/elif/.test(code)) ||
            "En JavaScript, « sinon » s'écrit else, pas elif.",
          indice: 'Remplace elif par else (et enlève ses conditions).',
        },
        {
          type: 'ecrire',
          enonce: `Écris un <code>if/else</code> : si <code>note</code> ≥ 10, <code>resultat</code> vaut <b>"reçu"</b>, sinon <b>"raté"</b>.`,
          env: { note: 7 },
          extract: ['resultat'],
          codeInitial: 'let resultat = "";\n// ton if/else ici\n',
          solution:
            'let resultat = "";\nif (note >= 10) {\n  resultat = "reçu";\n} else {\n  resultat = "raté";\n}',
          verifie: (v, code) =>
            (v.resultat === 'raté' && /\belse\b/.test(code)) ||
            'Avec note = 7, resultat doit valoir "raté" (via un else).',
          indice: 'if (note >= 10) { resultat = "reçu"; } else { resultat = "raté"; }',
        },
      ],
      codeInitial:
        '// terrain vaut "nenuphar" ou "rocher"\n// avance()  - avance d\'une case\n// attends() - la tortue attend sagement\n\nif (terrain === "nenuphar") {\n  // ...\n} else {\n  // ...\n}\n',
      indice:
        'Mets avance(); dans le premier bloc entre accolades, et attends(); dans le bloc du else.',
      solution: 'if (terrain === "nenuphar") {\n  avance();\n} else {\n  attends();\n}',
      requis: [{ re: /\belse\b/, msg: 'Utilise un bloc else pour le cas du rocher !' }],
      scenarios: [
        {
          label: 'le terrain est un nénuphar',
          env: { terrain: 'nenuphar' },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'le terrain est un rocher',
          env: { terrain: 'rocher' },
          etang: etang(5, 1, 0, 0, [[0, 0]], [[1, 0, 'rocher']]),
        },
      ],
      api(sim) {
        return {
          avance: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
          attends: () => attendre(sim),
        };
      },
      check(sim, v, env) {
        if (env.terrain === 'nenuphar') {
          if (sim.frog.x === 1) return true;
          return "C'est un nénuphar : la tortue devait avancer dessus !";
        }
        if (sim.cogne)
          return "Ouille ! La tortue s'est cognée contre le rocher. Appelle attends() dans le bloc else !";
        if (!sim.attendu) return 'Face à un rocher, la tortue doit appeler attends() !';
        return true;
      },
    },
    {
      titre: 'Comparer des nombres',
      lecon: `📖 Pour comparer des nombres :
      <code>&gt;</code> plus grand, <code>&lt;</code> plus petit,
      <code>&gt;=</code> plus grand ou égal, <code>&lt;=</code> plus petit ou égal.
      Ces comparaisons donnent un booléen (<code>true</code> ou <code>false</code>),
      parfait pour un <code>if</code> : <code>if (age &gt;= 18) { ... }</code>
      <br><br>💼 <b>Dans une vraie appli :</b> les seuils sont partout — panier minimum pour la
      livraison gratuite, stock sous lequel on réapprovisionne, note qui valide un examen.
      Et le choix entre <code>&gt;</code> et <code>&gt;=</code> (inclure la limite ou non)
      est une source de bugs si fréquente qu'elle a un nom : l'erreur « off-by-one ».`,
      objectif: `La variable <code>energie</code> contient un nombre entre 0 et 10.
      Si <code>energie</code> est <b>supérieure ou égale à 5</b>, fais un <code>grandPas()</code> (3 cases d'un coup).
      Sinon, un <code>petitPas()</code> (1 case) — un grand pas épuiserait la tortue !`,
      decortiquer: [
        {
          titre: 'Comparer des nombres',
          code: `let age = 15;
let acces = age >= 18;   // >= : supérieur ou égal → false ici
let mineur = age < 18;   // <  : strictement plus petit → true
// une comparaison donne un booléen (true / false)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>7 &gt;= 5</code> ?`,
          options: ['true', 'false', '7'],
          bonne: 0,
          explication: '7 est supérieur ou égal à 5, donc la comparaison vaut true.',
        },
        {
          type: 'completer',
          enonce: `Complète l'opérateur pour tester « <code>score</code> <b>strictement plus grand</b> que 100 ».`,
          env: { score: 150 },
          extract: ['gagne'],
          codeInitial: 'let gagne = score ___ 100;',
          solution: 'let gagne = score > 100;',
          verifie: (v, code) =>
            (v.gagne === true && />/.test(code) && !/>=/.test(code)) ||
            'Utilise > (strictement plus grand) : score > 100.',
          indice: "« Strictement plus grand » s'écrit avec un seul chevron : >.",
        },
        {
          type: 'bug',
          enonce: `Le joueur voulait « au moins 5 » mais a écrit <code>&gt; 5</code> (qui exclut 5). Corrige pour inclure 5.`,
          env: { energie: 5 },
          extract: ['assez'],
          codeInitial: 'let assez = energie > 5;',
          solution: 'let assez = energie >= 5;',
          verifie: (v, code) =>
            (v.assez === true && />=/.test(code)) || '« Au moins 5 » inclut 5 : utilise >= .',
          indice: 'Pour inclure la valeur 5, utilise >= (supérieur OU égal).',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>ouvert</code> = vrai si <code>heure</code> est <b>entre 9 et 17 inclus</b> (utilise <code>&&</code>).`,
          env: { heure: 12 },
          extract: ['ouvert'],
          codeInitial: 'let ouvert = ___;',
          solution: 'let ouvert = heure >= 9 && heure <= 17;',
          verifie: (v, code) =>
            (v.ouvert === true && /&&/.test(code)) ||
            'Combine deux comparaisons avec && : heure >= 9 && heure <= 17.',
          indice: 'Deux conditions reliées par && : heure >= 9 && heure <= 17.',
        },
      ],
      codeInitial:
        "// energie contient un nombre entre 0 et 10\n// grandPas() - 3 cases d'un coup (fatigant !)\n// petitPas() - une seule case\n\n// Fais un grand pas si l'energie est suffisante, sinon un petit pas\n",
      indice:
        "if (energie >= 5) { grandPas(); } else { petitPas(); }  — la comparaison « supérieur ou égal » s'écrit >=.",
      solution: 'if (energie >= 5) {\n  grandPas();\n} else {\n  petitPas();\n}',
      requis: [
        { re: /\bif\s*\(/, msg: 'Utilise une instruction if !' },
        { re: /(>=|<=|>|<)/, msg: 'Compare energie avec un opérateur comme >= !' },
      ],
      scenarios: [
        {
          label: 'energie vaut 8 (en pleine forme)',
          env: { energie: 8 },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: 'energie vaut 2 (fatiguée)',
          env: { energie: 2 },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        return {
          grandPas: () => allerA(sim, sim.frog.x + 3, sim.frog.y),
          petitPas: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
        };
      },
      check(sim, v, env) {
        if (env.energie >= 5) {
          if (sim.frog.x === 3) return true;
          return `Avec energie = ${env.energie}, la tortue a assez de force pour un grandPas() jusqu'à la case 3 !`;
        }
        if (sim.frog.x === 1) return true;
        return `Avec energie = ${env.energie}, un grand pas est trop fatigant ! Fais un petitPas().`;
      },
    },
    {
      titre: "L'opérateur ternaire",
      lecon: `📖 Le <b>ternaire</b> est un mini if/else qui <b>produit une valeur</b> :
      <code>condition ? valeurSiVrai : valeurSiFaux</code>
      Exemple : <code>let prix = age &lt; 12 ? 5 : 10;</code>
      → prix vaut 5 pour les enfants, 10 sinon. Pratique pour choisir entre deux valeurs en une ligne !
      <br><br>💼 <b>Dans une vraie appli :</b> le ternaire est roi dans l'affichage :
      <code>connecte ? "Déconnexion" : "Se connecter"</code>, <code>erreurs ? "rouge" : "vert"</code>…
      Dès qu'une interface choisit entre deux textes, deux couleurs ou deux états, il y a
      un ternaire derrière.`,
      objectif: `La variable <code>distance</code> contient le nombre de cases jusqu'à la laitue 🥬,
      mais la tortue ne peut pas avancer de <b>plus de 4 cases</b> d'un coup.
      Avec un ternaire, donne à <code>pas</code> la valeur de <code>distance</code> si elle est ≤ 4, et 4 sinon.`,
      decortiquer: [
        {
          titre: 'Un if/else qui produit une valeur',
          code: `let age = 8;
let prix = age < 12 ? 5 : 10;   // condition ? siVrai : siFaux
// age < 12 est vrai → prix vaut 5
// (équivaut à un if/else, mais en une seule expression)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>let m = 3 &gt; 5 ? "oui" : "non";</code> ?`,
          options: ['"oui"', '"non"', '3'],
          bonne: 1,
          explication:
            '3 > 5 est faux, donc le ternaire renvoie la valeur d\'après les deux-points : "non".',
        },
        {
          type: 'completer',
          enonce: `Complète le ternaire : <code>tarif</code> vaut <b>0</b> si <code>membre</code> est vrai, sinon <b>20</b>.`,
          env: { membre: true },
          extract: ['tarif'],
          codeInitial: 'let tarif = membre ? ___ : 20;',
          solution: 'let tarif = membre ? 0 : 20;',
          verifie: v => v.tarif === 0 || 'Quand membre est vrai, tarif doit valoir 0.',
          indice: 'La valeur « si vrai » va juste après le ? : membre ? 0 : 20.',
        },
        {
          type: 'bug',
          enonce: `Ce ternaire utilise <code>;</code> au lieu de <code>:</code>. Corrige-le.`,
          env: { pluie: false },
          extract: ['sac'],
          codeInitial: 'let sac = pluie ? "parapluie" ; "lunettes";',
          solution: 'let sac = pluie ? "parapluie" : "lunettes";',
          verifie: (v, code) =>
            (v.sac === 'lunettes' && /\?[^;]*:/.test(code)) ||
            'Un ternaire sépare ses deux valeurs par deux-points : condition ? a : b.',
          indice: 'Remplace le point-virgule du milieu par deux-points :',
        },
        {
          type: 'ecrire',
          enonce: `Avec un ternaire, écris <code>etat</code> = <b>"chaud"</b> si <code>temp</code> &gt; 25, sinon <b>"frais"</b>.`,
          env: { temp: 30 },
          extract: ['etat'],
          codeInitial: 'let etat = ___;',
          solution: 'let etat = temp > 25 ? "chaud" : "frais";',
          verifie: (v, code) =>
            (v.etat === 'chaud' && /\?/.test(code) && /:/.test(code)) ||
            'Utilise un ternaire : temp > 25 ? "chaud" : "frais".',
          indice: 'condition ? siVrai : siFaux → temp > 25 ? "chaud" : "frais".',
        },
      ],
      codeInitial:
        "// La variable distance contient le nombre de cases a franchir.\n// Mais la tortue ne peut pas avancer de plus de 4 cases d'un coup !\n// Remplace 0 par une expression ternaire.\n\nlet pas = 0;\n",
      indice:
        'La forme du ternaire : let pas = condition ? valeurSiVrai : valeurSiFaux. Ici la condition est distance <= 4.',
      solution: 'let pas = distance <= 4 ? distance : 4;',
      requis: [
        { re: /\?/, msg: 'Utilise un opérateur ternaire : condition ? valeurA : valeurB' },
        { re: /:/, msg: 'Il manque le deux-points du ternaire : condition ? valeurA : valeurB' },
      ],
      scenarios: [
        {
          label: 'distance vaut 3 (cible proche)',
          env: { distance: 3 },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: 'distance vaut 6 (cible trop loin)',
          env: { distance: 6 },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [4, 0],
            [6, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['pas'],
      after(v, sim) {
        if (typeof v.pas !== 'number')
          return 'pas doit contenir un nombre calculé avec le ternaire.';
        allerA(sim, sim.frog.x + v.pas, sim.frog.y);
      },
      check(sim, v, env) {
        const attendu = env.distance <= 4 ? env.distance : 4;
        if (sim.frog.x === attendu) return true;
        return `Avec distance = ${env.distance}, le pas devrait être de ${attendu} cases, mais la tortue est sur la case ${sim.frog.x}.`;
      },
    },
    {
      titre: 'ET logique (&&)',
      lecon: `📖 On peut <b>combiner des conditions</b> :
      <code>a && b</code> est vrai si <b>les deux</b> sont vraies (ET),
      <code>a || b</code> est vrai si <b>au moins une</b> est vraie (OU),
      <code>!a</code> inverse un booléen (NON).
      Exemple : <code>if (faim && !danger) { manger(); }</code>
      <br><br>💼 <b>Dans une vraie appli :</b> les garde-fous se combinent toujours :
      « connecté <b>ET</b> compte vérifié <b>ET</b> pas banni » avant de publier un message.
      Le <code>&&</code> encode ces règles métier en une ligne lisible.`,
      objectif: `Deux variables : <code>caseSuivante</code> (<code>"nenuphar"</code> ou <code>"eau"</code>)
      et <code>serpent</code> (<code>true</code> s'il y a un serpent 🐍 dessus).
      Avance <b>seulement</b> si la case est un nénuphar <b>ET</b> qu'il n'y a pas de serpent !`,
      decortiquer: [
        {
          titre: 'Combiner des conditions',
          code: `let faim = true;
let danger = false;
let mange = faim && !danger;   // && : ET (les deux vrais) ; ! : NON (inverse)
// faim est vrai ET danger inversé est vrai → mange vaut true
let bouge = faim || danger;    // || : OU (au moins un vrai) → true`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>true && false</code> ?`,
          options: ['true', 'false'],
          bonne: 1,
          explication: "&& (ET) n'est vrai que si LES DEUX côtés sont vrais ; ici l'un est faux.",
        },
        {
          type: 'predire',
          enonce: `Que vaut <code>false || true</code> ?`,
          options: ['true', 'false'],
          bonne: 0,
          explication: "|| (OU) est vrai dès qu'AU MOINS UN côté est vrai.",
        },
        {
          type: 'completer',
          enonce: `Avance seulement si nénuphar <b>ET</b> pas de serpent : complète l'opérateur.`,
          env: { caseSuivante: 'nenuphar', serpent: false },
          extract: ['avance'],
          codeInitial: 'let avance = caseSuivante === "nenuphar" ___ serpent === false;',
          solution: 'let avance = caseSuivante === "nenuphar" && serpent === false;',
          verifie: (v, code) =>
            (v.avance === true && /&&/.test(code)) ||
            'Il faut les DEUX conditions : relie-les avec &&.',
          indice: '« ET » s\'écrit && : ... === "nenuphar" && serpent === false.',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>ok</code> = vrai si <code>age</code> ≥ 18 <b>OU</b> <code>accompagne</code> est vrai (utilise <code>||</code>).`,
          env: { age: 15, accompagne: true },
          extract: ['ok'],
          codeInitial: 'let ok = ___;',
          solution: 'let ok = age >= 18 || accompagne === true;',
          verifie: (v, code) =>
            (v.ok === true && /\|\|/.test(code)) ||
            'Utilise || (OU) : age >= 18 || accompagne === true.',
          indice: "« OU » s'écrit || : age >= 18 || accompagne === true.",
        },
      ],
      codeInitial:
        '// caseSuivante vaut "nenuphar" ou "eau"\n// serpent vaut true ou false\n// Avance seulement si nenuphar ET pas de serpent !\n\n',
      indice:
        'Combine les deux conditions avec && : caseSuivante === "nenuphar" && serpent === false (ou !serpent).',
      solution: 'if (caseSuivante === "nenuphar" && serpent === false) {\n  avance();\n}',
      requis: [{ re: /&&/, msg: "Combine les deux conditions avec l'opérateur && !" }],
      scenarios: [
        {
          label: 'un nénuphar, pas de serpent',
          env: { caseSuivante: 'nenuphar', serpent: false },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'un nénuphar avec un serpent dessus',
          env: { caseSuivante: 'nenuphar', serpent: true },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'serpent'],
          ]),
        },
        {
          label: "de l'eau, pas de serpent",
          env: { caseSuivante: 'eau', serpent: false },
          etang: etang(5, 1, 0, 0, [[0, 0]]),
        },
      ],
      api(sim) {
        return { avance: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
      },
      check(sim, v, env) {
        const doitAvancer = env.caseSuivante === 'nenuphar' && !env.serpent;
        if (doitAvancer) {
          if (sim.frog.x === 1) return true;
          return 'La voie est libre : la tortue aurait dû avancer !';
        }
        if (sim.frog.x === 0) return true;
        return 'La tortue ne devait pas bouger dans cette situation !';
      },
      bravo() {
        return "🎉 Bien joué ! Le ET (<code>&&</code>) n'a plus de secret pour toi. Encore une condition à combiner…";
      },
    },
    {
      titre: 'OU logique (||)',
      lecon: `📖 L'opérateur <code>||</code> (OU) est vrai <b>dès qu'au moins une</b> des conditions est vraie.
      C'est l'inverse de <code>&&</code> (qui exige les deux).
      On s'en sert quand <b>plusieurs valeurs sont acceptables</b> :
      <code>if (jour === "samedi" || jour === "dimanche") { repos(); }</code>
      <br><br>💼 <b>Dans une vraie appli :</b> « admin OU modérateur peut supprimer »,
      « paiement par carte OU virement accepté » : dès qu'une règle admet plusieurs cas
      valables, c'est un <code>||</code>. Combiné au <code>&&</code>, il exprime presque
      toutes les règles d'accès d'un site.`,
      objectif: `La tortue peut marcher sur deux sortes de cases sûres : un <b>nénuphar</b> 🪷 ou un <b>tronc</b> flottant 🪵.
      La variable <code>caseSuivante</code> vaut <code>"nenuphar"</code>, <code>"tronc"</code> ou <code>"eau"</code>.
      Avance <b>si c'est un nénuphar OU un tronc</b> — mais jamais dans l'eau !`,
      decortiquer: [
        {
          titre: 'Au moins une condition vraie',
          code: `let jour = "dimanche";
let repos = jour === "samedi" || jour === "dimanche";
// samedi ? non. dimanche ? oui. → au moins un vrai → repos vaut true

let sur = "tronc" === "nenuphar" || "tronc" === "tronc"; // false || true → true`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>false || false</code> ?`,
          options: ['true', 'false'],
          bonne: 1,
          explication: "|| (OU) n'est faux que si LES DEUX côtés sont faux.",
        },
        {
          type: 'predire',
          enonce: `<code>x</code> vaut <code>"tronc"</code>. Que vaut <code>x === "nenuphar" || x === "tronc"</code> ?`,
          options: ['true', 'false'],
          bonne: 0,
          explication:
            'Le premier côté est faux, mais le second est vrai : avec ||, un seul suffit.',
        },
        {
          type: 'completer',
          enonce: `Avance si la case est un nénuphar <b>OU</b> un tronc : complète l'opérateur.`,
          env: { caseSuivante: 'tronc' },
          extract: ['avance'],
          codeInitial: 'let avance = caseSuivante === "nenuphar" ___ caseSuivante === "tronc";',
          solution: 'let avance = caseSuivante === "nenuphar" || caseSuivante === "tronc";',
          verifie: (v, code) =>
            (v.avance === true && /\|\|/.test(code)) ||
            'Deux valeurs acceptables : relie-les avec ||.',
          indice: '« OU » s\'écrit || : ... === "nenuphar" || caseSuivante === "tronc".',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>libre</code> = vrai si <code>feu</code> vaut <code>"vert"</code> <b>OU</b> <code>"orange"</code> (utilise <code>||</code>).`,
          env: { feu: 'orange' },
          extract: ['libre'],
          codeInitial: 'let libre = ___;',
          solution: 'let libre = feu === "vert" || feu === "orange";',
          verifie: (v, code) =>
            (v.libre === true && /\|\|/.test(code)) ||
            'Utilise || : feu === "vert" || feu === "orange".',
          indice: '« OU » s\'écrit || : feu === "vert" || feu === "orange".',
        },
      ],
      codeInitial:
        '// caseSuivante vaut "nenuphar", "tronc" ou "eau"\n// Avance si c\'est un nénuphar OU un tronc !\n\n',
      indice:
        'Combine deux comparaisons avec || : caseSuivante === "nenuphar" || caseSuivante === "tronc".',
      solution: 'if (caseSuivante === "nenuphar" || caseSuivante === "tronc") {\n  avance();\n}',
      requis: [{ re: /\|\|/, msg: "Combine les deux cas acceptables avec l'opérateur || !" }],
      scenarios: [
        {
          label: 'la case suivante est un nénuphar',
          env: { caseSuivante: 'nenuphar' },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'la case suivante est un tronc flottant',
          env: { caseSuivante: 'tronc' },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: "la case suivante est de l'eau",
          env: { caseSuivante: 'eau' },
          etang: etang(5, 1, 0, 0, [[0, 0]]),
        },
      ],
      api(sim) {
        return { avance: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
      },
      check(sim, v, env) {
        const doitAvancer = env.caseSuivante === 'nenuphar' || env.caseSuivante === 'tronc';
        if (doitAvancer) {
          if (sim.frog.x === 1) return true;
          return 'La case est sûre (nénuphar ou tronc) : la tortue aurait dû avancer !';
        }
        if (sim.frog.x === 0) return true;
        return "C'était de l'eau : la tortue ne devait pas bouger !";
      },
      bravo() {
        return '🎉 Bien vu ! Le OU (<code>||</code>) ouvre plusieurs chemins possibles.';
      },
    },
    {
      titre: 'Aiguiller avec switch',
      lecon: `📖 Quand une même variable peut prendre <b>plusieurs valeurs</b> menant chacune à une action,
      <code>switch</code> est plus clair qu'une pile de <code>if/else</code> :
      <code>switch (x) { case "a": … break; case "b": … break; }</code>.
      Chaque <code>case</code> se termine par <code>break</code> pour ne pas déborder sur le suivant !
      <br><br>💼 <b>Dans une vraie appli :</b> le <code>switch</code> aiguille les actions d'un
      utilisateur (« like », « partager », « signaler »…), les statuts d'une commande, les types
      de notification. Le cœur de nombreuses applis (dont… le module de sauvegarde de ce jeu !)
      est un grand <code>switch</code> sur le type d'action reçue.`,
      objectif: `La tortue lit un <code>signal</code> : <code>"vert"</code> (avance de 2), <code>"orange"</code> (avance de 1),
      ou <code>"rouge"</code> (ne bouge pas). Utilise un <code>switch</code> pour appeler <code>avance()</code> le bon nombre de fois.`,
      decortiquer: [
        {
          titre: 'Un aiguillage à plusieurs voies',
          code: `let animal = "chat";
let cri = "";
switch (animal) {
  case "chat":  cri = "miaou"; break;  // break : on sort du switch
  case "chien": cri = "ouaf";  break;
  default:      cri = "?";             // si aucun case ne correspond
}
// cri vaut "miaou"`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `À quoi sert <code>break</code> à la fin d'un <code>case</code> ?`,
          options: ['à sortir du switch', 'à recommencer'],
          bonne: 0,
          explication:
            "Sans break, l'exécution « déborde » sur les cases suivantes. break sort du switch.",
        },
        {
          type: 'completer',
          enonce: `Complète le <code>case</code> pour que <code>points</code> vaille 3 quand <code>rang</code> vaut <code>"or"</code>.`,
          env: { rang: 'or' },
          extract: ['points'],
          codeInitial: 'let points = 0;\nswitch (rang) {\n  ___ "or": points = 3; break;\n}',
          solution: 'let points = 0;\nswitch (rang) {\n  case "or": points = 3; break;\n}',
          verifie: v => v.points === 3 || 'Utilise case "or": points = 3; break;',
          indice: 'Un cas se déclare avec le mot-clé case : case "or": …',
        },
        {
          type: 'ecrire',
          enonce: `Écris un <code>switch</code> sur <code>jour</code> : si <code>"lundi"</code>, mets <code>ouvert</code> à <code>true</code>.`,
          env: { jour: 'lundi' },
          extract: ['ouvert'],
          codeInitial: 'let ouvert = false;\n// écris ton switch ici\n',
          solution:
            'let ouvert = false;\nswitch (jour) {\n  case "lundi": ouvert = true; break;\n}',
          verifie: (v, code) =>
            (v.ouvert === true && /switch/.test(code)) ||
            'Fais un switch (jour) avec case "lundi": ouvert = true; break;',
          indice: 'switch (jour) { case "lundi": ouvert = true; break; }',
        },
        {
          type: 'predire',
          enonce: `Le <code>case</code> exécuté ne correspond à aucune valeur : quel mot-clé sert de « sinon » ?`,
          options: ['default', 'else'],
          bonne: 0,
          explication: "Dans un switch, le cas par défaut s'écrit default: (pas else).",
        },
      ],
      codeInitial:
        '// signal vaut "vert", "orange" ou "rouge"\n// vert = avance 2 fois, orange = 1 fois, rouge = 0\n\n',
      indice:
        'switch (signal) { case "vert": avance(); avance(); break; case "orange": avance(); break; case "rouge": break; }',
      solution:
        'switch (signal) {\n  case "vert":\n    avance();\n    avance();\n    break;\n  case "orange":\n    avance();\n    break;\n  case "rouge":\n    break;\n}',
      requis: [{ re: /switch\s*\(/, msg: 'Utilise une instruction switch ( ... ) { ... } !' }],
      scenarios: [
        {
          label: 'signal vert (avance de 2)',
          env: { signal: 'vert' },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0],
            [2, 0, 'mouche'],
          ]),
        },
        {
          label: 'signal orange (avance de 1)',
          env: { signal: 'orange' },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'signal rouge (ne bouge pas)',
          env: { signal: 'rouge' },
          etang: etang(5, 1, 0, 0, [[0, 0]]),
        },
      ],
      api(sim) {
        return { avance: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
      },
      check(sim, v, env) {
        const attendu = env.signal === 'vert' ? 2 : env.signal === 'orange' ? 1 : 0;
        if (sim.frog.x === attendu) return true;
        return `Signal ${env.signal} : la tortue devait être sur la case ${attendu}, pas ${sim.frog.x}.`;
      },
      bravo() {
        return '🎉 Bel aiguillage ! Le switch trie proprement les cas.';
      },
    },
    {
      titre: 'Une valeur par défaut (??)',
      lecon: `📖 L'opérateur <code>??</code> (coalescence des nuls) fournit une <b>valeur de secours</b>
      quand la valeur de gauche est <code>null</code> ou <code>undefined</code> :
      <code>let pseudo = entree ?? "Anonyme";</code> — si <code>entree</code> est absente, on prend <code>"Anonyme"</code>.
      Pratique quand une donnée peut manquer !
      <br><br>💼 <b>Dans une vraie appli :</b> les données manquent tout le temps — champ de
      profil jamais rempli, réglage pas encore choisi, réponse de serveur incomplète.
      <code>??</code> pose une valeur par défaut sûre au lieu de planter ou d'afficher
      « undefined » à l'utilisateur (le grand classique des sites mal finis).`,
      objectif: `La tortue reçoit parfois une <code>consigne</code> (<code>"stop"</code> ou <code>"avance"</code>),
      mais parfois elle est <b>absente</b> (<code>null</code>). Avec <code>??</code>, choisis <code>"avance"</code> par défaut,
      puis avance si l'action retenue est <code>"avance"</code>.`,
      decortiquer: [
        {
          titre: 'Une valeur de secours',
          code: `let saisi = null;
let nom = saisi ?? "Invité";   // saisi est null → on prend "Invité"

let score = 0;
let s = score ?? 10;           // 0 n'est PAS null → s vaut 0 (?? ne réagit qu'à null/undefined)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>null ?? "defaut"</code> ?`,
          options: ['null', '"defaut"'],
          bonne: 1,
          explication: '?? fournit la valeur de droite quand la gauche est null ou undefined.',
        },
        {
          type: 'predire',
          enonce: `Que vaut <code>0 ?? 5</code> ?`,
          options: ['0', '5'],
          bonne: 0,
          explication: "0 n'est ni null ni undefined : ?? garde la valeur de gauche, donc 0.",
        },
        {
          type: 'completer',
          enonce: `Donne à <code>ville</code> la valeur <code>lieu</code>, ou <code>"Paris"</code> si <code>lieu</code> est absent.`,
          env: { lieu: null },
          extract: ['ville'],
          codeInitial: 'let ville = lieu ___ "Paris";',
          solution: 'let ville = lieu ?? "Paris";',
          verifie: (v, code) =>
            (v.ville === 'Paris' && /\?\?/.test(code)) || 'Utilise ?? : lieu ?? "Paris".',
          indice: 'La coalescence des nuls s\'écrit ?? : lieu ?? "Paris".',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>vies</code> = la valeur de <code>reste</code>, ou <code>3</code> si <code>reste</code> est <code>undefined</code>.`,
          env: {},
          extract: ['vies'],
          codeInitial: 'let reste;\nlet vies = ___;',
          solution: 'let reste;\nlet vies = reste ?? 3;',
          verifie: (v, code) =>
            (v.vies === 3 && /\?\?/.test(code)) ||
            'Utilise reste ?? 3 : reste est undefined, donc vies vaut 3.',
          indice: 'let vies = reste ?? 3;',
        },
      ],
      codeInitial:
        '// consigne vaut "stop", "avance", ou null (absente)\n// Par défaut (si null) : "avance".\n\n',
      indice: 'let action = consigne ?? "avance"; puis if (action === "avance") { avance(); }',
      solution: 'let action = consigne ?? "avance";\nif (action === "avance") {\n  avance();\n}',
      requis: [{ re: /\?\?/, msg: "Choisis une valeur par défaut avec l'opérateur ?? !" }],
      scenarios: [
        {
          label: 'pas de consigne (null) → avance par défaut',
          env: { consigne: null },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'consigne "stop" → ne bouge pas',
          env: { consigne: 'stop' },
          etang: etang(5, 1, 0, 0, [[0, 0]]),
        },
        {
          label: 'consigne "avance"',
          env: { consigne: 'avance' },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        return { avance: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
      },
      check(sim, v, env) {
        const action = env.consigne ?? 'avance';
        const doitAvancer = action === 'avance';
        if (doitAvancer) {
          if (sim.frog.x === 1) return true;
          return 'L\'action retenue était "avance" : la tortue aurait dû avancer !';
        }
        if (sim.frog.x === 0) return true;
        return 'L\'action était "stop" : la tortue ne devait pas bouger !';
      },
      bravo() {
        return "🎉 Magnifique ! Les valeurs par défaut n'ont plus de secret pour toi. Dernière étape : le PROJET du monde 🐢";
      },
    },
    {
      titre: "PROJET — La vigie de l'étang",
      lecon: `🐢 La tortue prend son poste de vigie : à chaque tour, elle décide de sa traversée
      en croisant <b>plusieurs informations</b> — le signal du héron (pas toujours transmis !),
      son énergie, et la présence d'un serpent. Un vrai programme de décision suit toujours
      le même ordre : <b>valider les données</b>, <b>calculer la décision</b>, <b>appliquer
      les règles de sécurité</b>, <b>agir</b>.
      <br><br>💼 <b>Dans une vraie appli :</b> c'est exactement la logique d'un contrôle d'accès
      ou d'un pilote automatique : des entrées pas fiables (<code>??</code>), un aiguillage
      (<code>switch</code>), des règles de sécurité qui priment sur tout le reste
      (<code>&&</code>, <code>!</code>). Ce projet rassemble <b>tout le monde 2</b> :
      if/else, comparaisons, ternaire, ET/OU, switch et ??.`,
      objectif: `Écris le programme complet de la vigie : choisis <code>signalFiable</code>
      (le <code>signal</code> reçu, ou <code>"rouge"</code> s'il est absent), calcule
      <code>pas</code> selon le signal (vert = 2, orange = 1, rouge = 0), puis
      <code>pasFinal</code> : le pas prévu, <b>sauf</b> si un serpent guette ou si l'énergie
      est trop basse (alors 0). Termine par <code>enRoute</code> (vrai si la tortue bouge).`,
      decortiquer: [
        {
          titre: 'La cascade de décision',
          code: `// D'abord fiabiliser, ensuite décider, enfin sécuriser :
let commande = recue ?? "stop";       // 1. donnée fiable
let vitesse = 0;
switch (commande) {                   // 2. décision nominale
  case "roule": vitesse = 50; break;
  case "ralenti": vitesse = 20; break;
}
let vitesseFinale =                   // 3. la sécurité a le dernier mot
  freinUrgence ? 0 : vitesse;`,
        },
        {
          titre: 'La sécurité prime toujours',
          code: `// Mauvais : le cas dangereux est noyé dans la logique
if (signal === "vert" && !serpent && energie >= 3) { ... }

// Mieux : la décision nominale, PUIS le veto de sécurité
let pas = signal === "vert" ? 2 : 0;
let pasFinal = !serpent && energie >= 3 ? pas : 0;
// → on voit d'un coup d'œil QUI peut annuler le mouvement`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Le héron n'a rien transmis : <code>signal</code> vaut <code>null</code>.
          Que vaut <code>signal ?? "rouge"</code> ?`,
          options: ['null', '"rouge"', '"vert"'],
          bonne: 1,
          explication:
            'signal est null, donc ?? fournit la valeur de secours "rouge" — le choix le plus prudent par défaut.',
        },
        {
          type: 'refactoriser',
          enonce: `Cette pile de <code>if</code> indépendants fonctionne, mais un <code>switch</code>
          dirait la même chose bien plus clairement. Réécris-la avec un <code>switch</code>
          (même résultat : avec <code>signal = "orange"</code>, <code>pas</code> vaut <b>1</b>).`,
          env: { signal: 'orange' },
          codeInitial:
            'let pas = 0;\nif (signal === "vert") {\n  pas = 2;\n}\nif (signal === "orange") {\n  pas = 1;\n}\nif (signal === "rouge") {\n  pas = 0;\n}',
          solution:
            'let pas = 0;\nswitch (signal) {\n  case "vert":\n    pas = 2;\n    break;\n  case "orange":\n    pas = 1;\n    break;\n}',
          extract: ['pas'],
          verifie: (v, code) => {
            if (!/switch\s*\(/.test(code)) return 'Utilise un switch (signal) { … }.';
            if (/\bif\s*\(/.test(code)) return 'Plus aucun if : le switch couvre tous les cas.';
            if (v.pas !== 1) return 'Le comportement a changé ! Avec "orange", pas doit valoir 1.';
            return true;
          },
          indice:
            'switch (signal) { case "vert": pas = 2; break; case "orange": pas = 1; break; } — le cas "rouge" est déjà couvert par la valeur de départ.',
        },
        {
          type: 'lire',
          enonce: `Lis le rapport de traversée <b>en entier</b>, puis remplace les trois
          <code>___</code> : le seuil du jour (7 h), l'opérateur qui exige les deux conditions,
          et le message d'attente exact <code>"On attend."</code>`,
          codeInitial: `// ── Rapport de traversée ─────────────────
const heureDepart = 9;

// Il fait jour à partir de 7 h
let jour = heureDepart >= ___;

// Le vent souffle à 40 km/h (limite : 30)
let vent = 40;
let ventOk = vent <= 30;

// On part seulement s'il fait jour ET que le vent est correct
let depart = jour ___ ventOk;

// Le message affiché à la vigie
let message = depart ? "En route !" : ___;
parle(message);`,
          solution: `const heureDepart = 9;
let jour = heureDepart >= 7;
let vent = 40;
let ventOk = vent <= 30;
let depart = jour && ventOk;
let message = depart ? "En route !" : "On attend.";
parle(message);`,
          extract: ['jour', 'depart', 'message'],
          verifie: v => {
            if (v.jour !== true)
              return 'À 9 h, il fait jour (seuil : 7 h) — jour doit valoir true.';
            if (v.depart !== false)
              return 'Le vent est trop fort : depart doit valoir false (les DEUX conditions sont exigées).';
            if (v.message !== 'On attend.')
              return 'Avec depart à false, le ternaire doit donner exactement "On attend.".';
            return true;
          },
          indice: 'Trous dans l\'ordre : 7 (le seuil du jour), && (ET), "On attend." (le message).',
        },
        {
          type: 'predire',
          enonce: `Signal vert… mais un serpent guette sur le chemin. Que doit faire une tortue
          bien programmée ?`,
          options: [
            'avancer : le signal est prioritaire',
            'rester : la règle de sécurité annule la décision nominale',
            'avancer à moitié, pour voir',
          ],
          bonne: 1,
          explication:
            "Dans tout système bien conçu, les règles de sécurité ont un droit de veto : elles s'appliquent APRÈS la décision nominale et peuvent l'annuler.",
        },
      ],
      codeInitial: `// ─── LA VIGIE DE L'ÉTANG ────────────────────────────
// Données reçues : signal ("vert"/"orange"/"rouge"…
// ou null !), energie (0 à 10), serpentDevant (booléen).

// 1. CONFIGURER — l'énergie minimale pour bouger
const energieMin = 3;

// 2. VALIDER — signalFiable : le signal reçu, ou
//    "rouge" s'il est absent (la prudence avant tout)
let signalFiable = "rouge";

// 3. CALCULER — pas : 2 si vert, 1 si orange, 0 sinon
let pas = 0;

//    … puis pasFinal : pas, SAUF si serpentDevant ou
//    energie < energieMin (dans ce cas : 0)
let pasFinal = pas;

// 4. AGIR — enRoute : la tortue bouge-t-elle ?
let enRoute = false;
`,
      indice:
        'Étape 2 : signal ?? "rouge". Étape 3 : un switch sur signalFiable, puis pasFinal = energie >= energieMin && !serpentDevant ? pas : 0. Étape 4 : enRoute = pasFinal > 0.',
      solution: `// 1. CONFIGURER
const energieMin = 3;

// 2. VALIDER — jamais confiance au signal reçu
let signalFiable = signal ?? "rouge";

// 3. CALCULER — la décision nominale…
let pas = 0;
switch (signalFiable) {
  case "vert":
    pas = 2;
    break;
  case "orange":
    pas = 1;
    break;
}
// …puis le veto de sécurité
let pasFinal = energie >= energieMin && !serpentDevant ? pas : 0;

// 4. AGIR
let enRoute = pasFinal > 0;`,
      requis: [
        { re: /\?\?/, msg: 'Étape 2 : le signal peut être absent — fiabilise-le avec ?? !' },
        {
          re: /switch\s*\(|if\s*\(/,
          msg: 'Étape 3 : aiguille selon le signal (switch, ou if/else).',
        },
        { re: /&&|\|\|/, msg: 'La règle de sécurité combine deux conditions : && ou || !' },
      ],
      scenarios: [
        {
          label: 'signal vert, énergie 8, pas de serpent',
          env: { signal: 'vert', energie: 8, serpentDevant: false },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0],
            [2, 0, 'mouche'],
          ]),
        },
        {
          label: 'pas de signal (null) → prudence',
          env: { signal: null, energie: 8, serpentDevant: false },
          etang: etang(5, 1, 0, 0, [[0, 0]]),
        },
        {
          label: 'signal orange, mais un serpent guette',
          env: { signal: 'orange', energie: 8, serpentDevant: true },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'serpent'],
          ]),
        },
        {
          label: 'signal orange, voie libre',
          env: { signal: 'orange', energie: 5, serpentDevant: false },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'signal vert, mais énergie épuisée (2)',
          env: { signal: 'vert', energie: 2, serpentDevant: false },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0],
            [2, 0],
          ]),
        },
      ],
      extract: ['signalFiable', 'pasFinal', 'enRoute'],
      after(v, sim) {
        if (typeof v.signalFiable !== 'string')
          return 'signalFiable doit contenir un texte — le signal reçu, ou "rouge" par défaut (étape 2).';
        if (typeof v.pasFinal !== 'number')
          return 'pasFinal doit contenir un nombre (étapes 3 : décision + sécurité).';
        if (v.enRoute !== v.pasFinal > 0)
          return 'enRoute doit valoir true exactement quand pasFinal est supérieur à 0 (étape 4).';
        if (v.pasFinal > 0) allerA(sim, v.pasFinal, 0);
      },
      check(sim, v, env) {
        const s = env.signal ?? 'rouge';
        let pas = s === 'vert' ? 2 : s === 'orange' ? 1 : 0;
        if (env.energie < 3 || env.serpentDevant) pas = 0;
        if (sim.frog.x === pas) return true;
        if (pas === 0)
          return `Dans cette situation (signal ${env.signal === null ? 'absent' : env.signal}, énergie ${env.energie}, serpent ${env.serpentDevant ? 'présent' : 'absent'}), la tortue ne devait PAS bouger.`;
        return `La tortue est en case ${sim.frog.x}, attendu : ${pas}. Revois la cascade signal → pas → sécurité.`;
      },
      bravo() {
        return `🐢🏅 Vigie exemplaire ! Tu viens d'écrire un vrai programme de décision :
        données fiabilisées, aiguillage, veto de sécurité. C'est le même schéma que dans un
        contrôle d'accès ou un pilote automatique. Fin du monde des conditions 🔀`;
      },
    },
  ],
};

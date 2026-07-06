# 🐸 JS Froggy

Un jeu éducatif de type *Flexbox Froggy* pour apprendre **JavaScript** : le joueur écrit
du vrai code dans un éditeur, le code est exécuté dans un sandbox sécurisé, et la
grenouille s'anime sur l'étang selon le résultat. Interface en français.

## Lancer

```bash
npm install
npm run dev      # serveur de développement (Vite)
npm run build    # build de production dans dist/
npm test         # tests du moteur et des niveaux (Node, sans navigateur)
```

## Architecture

```
src/
  engine.js            Moteur pur (simulation de l'étang, sandbox new Function,
                       garde anti-boucle-infinie, erreurs traduites en français).
                       Aucune dépendance DOM/React : testé directement sous Node.
  levels.js            TOUTES les données pédagogiques. Pour ajouter les mondes
                       3 à 8 : remplir leur tableau `niveaux` et retirer
                       `verrouille: true`. Rien d'autre à modifier.
  App.jsx              État global (useReducer) : niveau courant, progression,
                       échecs, brouillons.
  components/
    WorldMap.jsx       Carte des mondes, niveaux verrouillés/déverrouillés.
    Level.jsx          Conteneur d'un niveau (orchestration exécution/animation).
    Lesson.jsx         Leçon + objectif.
    CodeEditor.jsx     Éditeur avec numéros de ligne et coloration syntaxique.
    Pond.jsx           L'étang : grille, grenouille animée, mouches, effets.
    Controls.jsx       Exécuter / Réinitialiser / Indice / Solution.
    Feedback.jsx       Messages pédagogiques, victoire, solution.
    ProgressBar.jsx    Progression globale.
```

## Concepts clés

- **Scénarios multiples** : un niveau peut tester le code du joueur dans plusieurs
  situations (`scenarios` dans levels.js). C'est ce qui rend un `if` réellement
  nécessaire : le même code doit fonctionner quand la case est un nénuphar ET
  quand c'est de l'eau. Le premier scénario est celui affiché à l'écran.
- **Sandbox** : le code passe dans `new Function` en mode strict, avec `window`,
  `document`, `fetch`, etc. masqués par des paramètres `undefined`. Un garde
  injecté dans les corps de boucles compte les itérations et surveille l'horloge
  (1,5 s max) pour stopper les boucles infinies.
- **Solution débloquée après 3 échecs**, indice disponible à tout moment,
  progression et brouillons conservés en état React (mémoire de session).

Le prototype précédent (fichier unique sans framework) est conservé dans
`vanilla-prototype/`.

// Configuration ESLint « flat » (ESLint 9) pour un projet React + Vite + ESM.
// Objectif : attraper les vrais bugs (variables non définies, imports morts,
// règles des Hooks…) sans imposer un style contraire à l'existant — le
// formatage est délégué à Prettier (eslint-config-prettier neutralise les
// règles de style en conflit). Le contenu pédagogique est en français et
// injecté en HTML : on n'active donc pas les règles typographiques JSX.
import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import prettier from 'eslint-config-prettier';

export default [
  { ignores: ['dist/**', 'coverage/**', 'vanilla-prototype/**', 'node_modules/**'] },

  js.configs.recommended,

  // Code applicatif : moteur (isomorphe) + composants React. Tourne dans le
  // navigateur (et sous Node pour les tests) : globaux navigateur suffisants.
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react, 'react-hooks': reactHooks },
    settings: { react: { version: 'detect' } },
    rules: {
      ...react.configs.recommended.rules,
      // Base « React + Vite » classique : la règle des Hooks en erreur (vrais
      // bugs), les dépendances d'effets en avertissement (non bloquant). On
      // n'active PAS les règles expérimentales du React Compiler livrées par
      // eslint-plugin-react-hooks v7 : ce projet ne l'utilise pas et elles
      // exigeraient de réécrire des composants qui fonctionnent.
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react/react-in-jsx-scope': 'off', // transform JSX moderne (Vite)
      'react/prop-types': 'off', // pas de PropTypes dans ce projet
      'react/no-unescaped-entities': 'off', // texte français + HTML injecté
      // Les arguments non utilisés sont tolérés (signatures uniformes des
      // méthodes de niveau : check(sim, vars, env, code)…), mais on garde
      // l'erreur sur les vraies variables/imports morts.
      'no-unused-vars': ['error', { args: 'none', ignoreRestSiblings: true }],
    },
  },

  // Fichiers Node : tests Vitest et fichiers de configuration.
  {
    files: ['tests/**/*.js', '**/*.config.js', '.lintstagedrc.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.node },
    },
  },

  // Service worker PWA : tourne dans un contexte worker (self, caches,
  // fetch, Response, clients…), pas dans la page ni sous Node.
  {
    files: ['public/sw.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: { ...globals.serviceworker },
    },
  },

  prettier,
];

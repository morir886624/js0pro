// Validation de schéma (Zod) de la sauvegarde localStorage. Deux garanties :
//   1. une sauvegarde LÉGITIME (y compris une ancienne, sans les champs
//      récents) est acceptée — on ne détruit jamais une partie valide ;
//   2. une sauvegarde corrompue ou d'une forme inattendue est rejetée
//      (chargerEtat repart alors de l'état initial).
import { describe, it, expect } from 'vitest';
import { SchemaSauvegarde } from '../src/App.jsx';

// Forme complète telle que produite par sauvegarderEtat().
const sauvegardeComplete = {
  mondeIdx: 2,
  niveauIdx: 1,
  faits: ['1-1', '1-2', '2-1'],
  echecs: { '1-3': 2 },
  brouillons: { '2-2': 'let x = 4;' },
  mondesVus: [1, 2, 9],
  victoireVue: false,
  etoiles: { '1-1': 3, '1-2': 2 },
  stats: { '1-1': { tentatives: 3, tempsMs: 12000, lignes: 1, codeReussi: 'let position = 4;' } },
  defis: { '1-2': true },
  exos: { '1-1': { 0: { premierCoup: true }, 1: { premierCoup: false } } },
};

describe('SchemaSauvegarde — sauvegardes légitimes acceptées', () => {
  it('accepte une sauvegarde complète', () => {
    expect(SchemaSauvegarde.safeParse(sauvegardeComplete).success).toBe(true);
  });

  it('accepte une sauvegarde vide (nouvelle partie)', () => {
    expect(SchemaSauvegarde.safeParse({}).success).toBe(true);
  });

  it('accepte une ancienne sauvegarde sans etoiles/stats/defis/exos', () => {
    const ancienne = {
      mondeIdx: 0,
      niveauIdx: 0,
      faits: ['1-1'],
      echecs: {},
      brouillons: {},
      mondesVus: [1],
      victoireVue: false,
    };
    expect(SchemaSauvegarde.safeParse(ancienne).success).toBe(true);
  });

  it('préserve le contenu des sous-objets riches (stats non vidées)', () => {
    const r = SchemaSauvegarde.safeParse(sauvegardeComplete);
    expect(r.success).toBe(true);
    expect(r.data.stats['1-1'].tentatives).toBe(3);
    expect(r.data.exos['1-1']['0'].premierCoup).toBe(true);
  });
});

describe('SchemaSauvegarde — sauvegardes corrompues rejetées', () => {
  const corrompues = {
    "faits n'est pas un tableau": { faits: 'coucou' },
    'echecs a une mauvaise valeur': { echecs: { '1-1': 'beaucoup' } },
    'mondesVus contient du texte': { mondesVus: ['un', 'deux'] },
    'victoireVue non booléen': { victoireVue: 'oui' },
    'stats est un scalaire': { stats: 42 },
    'defis mal typé': { defis: { '1-1': 3 } },
    'racine non-objet': ['pas', 'un', 'objet'],
  };
  for (const [nom, valeur] of Object.entries(corrompues)) {
    it(`rejette : ${nom}`, () => {
      expect(SchemaSauvegarde.safeParse(valeur).success).toBe(false);
    });
  }
});

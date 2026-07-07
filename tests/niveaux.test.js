// Contrat de test par niveau (migré de l'ancien tests/run-tests.js).
// Un `it` par niveau des deux pistes, généré dynamiquement depuis levels.js :
// la solution officielle passe les `requis` et TOUS les scénarios, et le
// codeInitial ne réussit PAS le niveau. Idem pour chaque micro-exercice.
import { describe, it, expect } from 'vitest';
import { MONDES, cleNiveau, themeDuMonde, badgeExos } from '../src/levels.js';
import { executerScenario, executerNiveau, executerExtrait, compterLignes } from '../src/engine.js';

// 1-4. Contrat de chaque niveau.
describe('Contrat par niveau', () => {
  for (const [mi, monde] of MONDES.entries()) {
    const theme = themeDuMonde(monde);
    for (const [ni, niv] of monde.niveaux.entries()) {
      const id = cleNiveau(mi, ni);
      const scens = niv.scenarios || [{ env: {}, etang: niv.etang, label: null }];

      it(`${id} — la solution passe requis, scénarios et executerNiveau ; le codeInitial échoue`, async () => {
        // requis : la solution officielle satisfait chaque regex imposée.
        for (const r of niv.requis || []) {
          expect(r.re.test(niv.solution), `requis non passé : ${r.msg}`).toBe(true);
        }

        // Chaque scénario du niveau doit être réussi par la solution.
        for (let si = 0; si < scens.length; si++) {
          const r = await executerScenario(niv, scens[si], niv.solution, null, theme);
          expect(r.erreur, `scénario ${si} en erreur : ${r.erreur}`).toBeFalsy();
          expect(r.ok, `scénario ${si} rejeté : ${r.message}`).toBe(true);
        }

        // Point d'entrée haut niveau : la solution valide, le codeInitial non.
        expect((await executerNiveau(niv, niv.solution, theme)).statut).toBe('succes');
        // NB : on garde le prédicat lâche `!== 'succes'` (certains codeInitial
        // produisent une erreur plutôt qu'un échec propre).
        expect((await executerNiveau(niv, niv.codeInitial, theme)).statut).not.toBe('succes');

        // Mode défi ⚡ : quand un seuil existe, la solution ne le dépasse pas.
        if (niv.defiLignes != null) {
          expect(
            compterLignes(niv.solution),
            `défi inatteignable : ${compterLignes(niv.solution)} > ${niv.defiLignes}`,
          ).toBeLessThanOrEqual(niv.defiLignes);
        }
      });
    }
  }
});

// 4bis. Contrat des micro-exercices (niveaux enrichis) : pour chaque exo de
// code, la solution passe son verifie() et le codeInitial NE le passe PAS.
// Pour les QCM « prédire », l'option désignée par `bonne` doit exister.
async function exoPasse(exo, code) {
  const res = await executerExtrait(code, exo.extract, exo.env || {});
  if (res.erreur) return false;
  // verifie peut appeler une fonction extraite : une récursion cassée
  // déborde la pile ici → on traite ça comme un échec, pas un crash.
  try {
    return exo.verifie(res.vars, code) === true;
  } catch {
    return false;
  }
}

describe('Contrat des micro-exercices', () => {
  for (const [mi, monde] of MONDES.entries()) {
    for (const [ni, niv] of monde.niveaux.entries()) {
      if (!Array.isArray(niv.exos)) continue;
      const id = cleNiveau(mi, ni);
      for (const [ei, exo] of niv.exos.entries()) {
        const eid = `${id} exo ${ei + 1}`;
        it(eid, async () => {
          expect(exo.enonce, 'énoncé manquant').toBeTruthy();
          if (exo.type === 'predire') {
            expect(
              Array.isArray(exo.options) && exo.options.length >= 2,
              'QCM : options manquantes',
            ).toBe(true);
            expect(
              exo.options[exo.bonne],
              'QCM : `bonne` ne pointe sur aucune option',
            ).toBeDefined();
          } else {
            expect(
              typeof exo.verifie === 'function' && Array.isArray(exo.extract),
              'exo de code : verifie/extract manquant',
            ).toBe(true);
            expect(
              await exoPasse(exo, exo.solution),
              "la solution de l'exo ne passe pas verifie()",
            ).toBe(true);
            expect(
              await exoPasse(exo, exo.codeInitial || ''),
              "le codeInitial de l'exo réussit déjà !",
            ).toBe(false);
          }
        });
      }
    }
  }
});

// 4ter. Badge 🎯 : gagné seulement si TOUS les exos sont réussis du premier coup.
describe('Badge 🎯 des micro-exercices', () => {
  const nivExos = MONDES[0].niveaux[0]; // 1-1, enrichi (4 exos)
  const tousPremierCoup = Object.fromEntries(
    nivExos.exos.map((_, i) => [i, { premierCoup: true }]),
  );
  const avecUneRate = { ...tousPremierCoup, 0: { premierCoup: false } };

  it('gagné quand tout est réussi du premier coup', () => {
    expect(badgeExos(nivExos, tousPremierCoup)).toBeTruthy();
  });
  it('perdu si un exo a été raté', () => {
    expect(badgeExos(nivExos, avecUneRate)).toBeFalsy();
  });
  it('perdu sans exos faits', () => {
    expect(badgeExos(nivExos, {})).toBeFalsy();
  });
  it('robuste à exosNiveau undefined', () => {
    expect(badgeExos(MONDES[0].niveaux[0], undefined)).toBe(false);
  });
});

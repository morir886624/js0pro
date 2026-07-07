// Mascottes des mondes et progression des deux pistes (migré de run-tests.js).
import { describe, it, expect } from 'vitest';
import {
  MONDES,
  listeNiveaux,
  estDebloque,
  prochainNiveau,
  themeDuMonde,
  mondesDePiste,
} from '../src/levels.js';
import { executerScenario, executerNiveau } from '../src/engine.js';

// 6. Mascottes : un personnage par monde JS (🐸🐢🐝🦫🐟🦉🦆🐉),
// la grenouille sur la piste Algo, et des thèmes complets.
describe('Mascottes et thèmes', () => {
  const EMOJIS_JS = { 1: '🐸', 2: '🐢', 3: '🐝', 4: '🦫', 5: '🐟', 6: '🦉', 7: '🦆', 8: '🐉' };

  for (const monde of MONDES) {
    it(`monde ${monde.id} : mascotte complète et thème fusionné`, () => {
      const m = monde.mascotte;
      expect(
        m && m.emoji && m.nom && m.pouvoir,
        'mascotte incomplète (emoji, nom, pouvoir requis)',
      ).toBeTruthy();
      const t = themeDuMonde(monde);
      expect(
        t.butin && t.obstacle && t.danger && typeof t.msgChute === 'function',
        'thème incomplet après fusion avec THEME_DEFAUT',
      ).toBeTruthy();
      const attendu = monde.piste === 'js' ? EMOJIS_JS[monde.id] : '🐸';
      expect(m.emoji).toBe(attendu);
    });
  }

  it('thème tortue : le message de chute parle de la tortue', async () => {
    // La tortue avance sans condition -> chute dans l'eau au scénario « eau ».
    const niv21 = MONDES[1].niveaux[0];
    const scenEau = niv21.scenarios[1];
    const r21 = await executerScenario(niv21, scenEau, 'avance();', null, themeDuMonde(MONDES[1]));
    expect(r21.ok).toBeFalsy();
    expect(r21.message).toMatch(/tortue/);
  });

  it('événements canard : 3 clics simulés = 3 déplacements', async () => {
    const monde7 = mondesDePiste('js')[6];
    const niv71 = monde7.niveaux[0];
    const r71 = await executerNiveau(niv71, niv71.solution, themeDuMonde(monde7));
    const sauts = r71.actions.filter(a => a.type === 'saut').length;
    expect(r71.statut).toBe('succes');
    expect(sauts).toBe(3);
  });
});

// 7. Progression : deux pistes indépendantes, déverrouillage séquentiel.
describe('Progression des pistes', () => {
  const listeJs = listeNiveaux('js');
  const listeAlgo = listeNiveaux('algo');

  it('listeNiveaux() couvre exactement les deux pistes', () => {
    expect(listeNiveaux().length).toBe(listeJs.length + listeAlgo.length);
    expect(listeJs.length).toBeGreaterThan(0);
    expect(listeAlgo.length).toBeGreaterThan(0);
  });

  it('déverrouillage séquentiel dans le monde 1', () => {
    const aucun = new Set();
    expect(estDebloque(0, 0, aucun), 'le 1-1 doit être débloqué au départ').toBe(true);
    expect(estDebloque(0, 1, aucun), 'le 1-2 doit être verrouillé au départ').toBe(false);
    expect(estDebloque(0, 1, new Set(['1-1'])), 'le 1-2 se débloque après le 1-1').toBe(true);
  });

  it("la piste Algo est indépendante : son 1er niveau est débloqué d'office", () => {
    const aucun = new Set();
    const premierAlgoIdx = MONDES.findIndex(m => m.piste === 'algo');
    expect(estDebloque(premierAlgoIdx, 0, aucun)).toBe(true);
  });

  it("chaque monde s'ouvre d'emblée : son 1er niveau est jouable", () => {
    const aucun = new Set();
    expect(estDebloque(1, 0, aucun), 'le 2-1 doit être débloqué dès le départ').toBe(true);
    expect(estDebloque(1, 1, aucun), 'le 2-2 doit rester verrouillé au départ').toBe(false);
    expect(estDebloque(1, 1, new Set(['2-1'])), 'le 2-2 se débloque après le 2-1').toBe(true);
  });

  it("prochainNiveau enchaîne les mondes et s'arrête en fin de piste", () => {
    const dernierM1 = MONDES[0].niveaux.length - 1;
    const p = prochainNiveau(0, dernierM1);
    expect(p).toMatchObject({ mondeIdx: 1, niveauIdx: 0 });

    const dernierJs = listeJs[listeJs.length - 1];
    expect(prochainNiveau(dernierJs.mondeIdx, dernierJs.niveauIdx)).toBeNull();
    const dernierAlgo = listeAlgo[listeAlgo.length - 1];
    expect(prochainNiveau(dernierAlgo.mondeIdx, dernierAlgo.niveauIdx)).toBeNull();
  });
});

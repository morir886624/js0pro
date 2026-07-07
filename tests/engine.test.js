// Tests unitaires ciblés du moteur (src/engine.js) : traduction des erreurs,
// gardes du sandbox, masquage des globaux, et cas limites de la simulation.
import { describe, it, expect } from 'vitest';
import {
  traduireErreur,
  executerExtrait,
  executerScenario,
  executerNiveau,
  creerSim,
  allerA,
  attendre,
  etang,
  celluleDe,
} from '../src/engine.js';
import { MONDES } from '../src/levels.js';

// ---------- traduireErreur : une catégorie d'erreur → un message français ----------
describe('traduireErreur', () => {
  const cas = [
    ['BOUCLE_INFINIE', new Error('BOUCLE_INFINIE'), /Boucle infinie/],
    ['TROP_LONG', new Error('TROP_LONG'), /ne se termine jamais/],
    [
      'récursion (pile débordée)',
      new Error('Maximum call stack size exceeded'),
      /Récursion infinie/,
    ],
    ['variable inexistante', new Error('machin is not defined'), /« machin » n'existe pas/],
    [
      'pas une fonction (préfixe retiré)',
      new Error('obj.saute is not a function'),
      /« saute » n'est pas une fonction/,
    ],
    ['affectation à une constante', new Error('Assignment to constant variable.'), /const/],
    [
      'const sans valeur',
      new Error('Missing initializer in const declaration'),
      /constante doit recevoir/,
    ],
    ['fin de code inattendue', new Error('Unexpected end of input'), /accolade/],
    ['jeton invalide', new Error('Invalid or unexpected token'), /caractère inattendu/],
    ['jeton inattendu', new Error("Unexpected token ')'"), /Erreur de syntaxe près de/],
    [
      'double déclaration',
      new Error("Identifier 'x' has already been declared"),
      /déclarée deux fois/,
    ],
    [
      'erreur générique (repli)',
      new Error('quelque chose de bizarre'),
      /^Erreur : quelque chose de bizarre/,
    ],
  ];
  for (const [nom, err, attendu] of cas) {
    it(nom, () => {
      expect(traduireErreur(err)).toMatch(attendu);
    });
  }
});

// ---------- Gardes du sandbox ----------
describe('Gardes du sandbox', () => {
  it('boucle infinie for/while → BOUCLE_INFINIE (message « infinie »)', async () => {
    const res = await executerExtrait('while (true) {}', []);
    expect(res.erreur).toMatch(/infinie/);
  });

  it('boucle infinie do...while → garde aussi le corps du do', async () => {
    const res = await executerExtrait('do { } while (true);', []);
    expect(res.erreur).toMatch(/infinie/);
  });

  it('récursion sans cas de base → message « Récursion »', async () => {
    const res = await executerExtrait('function f(){ return f(); } f();', []);
    expect(res.erreur).toMatch(/Récursion/);
  });

  it('promesse jamais résolue coupée à 2 s → TROP_LONG (« jamais »)', async () => {
    const res = await executerExtrait('await new Promise(() => {});', []);
    expect(res.erreur).toMatch(/jamais/);
  }, 6000);
});

// ---------- Masquage des globaux dangereux ----------
describe('Masquage des globaux dans le sandbox', () => {
  for (const g of ['window', 'document', 'fetch', 'setTimeout']) {
    it(`${g} est undefined`, async () => {
      const res = await executerExtrait(`let t = typeof ${g};`, ['t']);
      expect(res.erreur).toBeFalsy();
      expect(res.vars.t).toBe('undefined');
    });
  }
});

// ---------- Simulation : creerSim / allerA / attendre ----------
describe("Simulation de l'étang", () => {
  // Grille 5×1 : nénuphar simple (1,0), butin (2,0), danger (3,0), rocher (4,0).
  const plan = etang(
    5,
    1,
    0,
    0,
    [
      [1, 0],
      [2, 0, 'mouche'],
      [3, 0, 'serpent'],
    ],
    [[4, 0, 'rocher']],
  );
  const sim = () => creerSim(plan);

  it('creerSim initialise la grenouille et les drapeaux', () => {
    const s = sim();
    expect(s.frog).toEqual({ x: 0, y: 0 });
    expect(s.actions).toEqual([]);
    expect(s.morte).toBe(false);
    expect(s.mangees).toBe(0);
  });

  it('celluleDe retrouve une cellule et renvoie null hors cellule', () => {
    expect(celluleDe(plan, 1, 0)).toMatchObject({ type: 'nenuphar' });
    expect(celluleDe(plan, 0, 0)).toBeNull();
  });

  it('atterrissage sur un nénuphar : saut, pas de mort', () => {
    const s = sim();
    allerA(s, 1, 0);
    expect(s.morte).toBe(false);
    expect(s.frog).toEqual({ x: 1, y: 0 });
    expect(s.actions).toContainEqual({ type: 'saut', x: 1, y: 0 });
  });

  it('hors limites : horsLimites + mort + saut recadré puis splash', () => {
    const s = sim();
    allerA(s, 10, 0);
    expect(s.horsLimites).toBe(true);
    expect(s.morte).toBe(true);
    expect(s.actions.some(a => a.type === 'splash')).toBe(true);
  });

  it('coordonnée non finie → horsLimites', () => {
    const s = sim();
    allerA(s, NaN, 0);
    expect(s.horsLimites).toBe(true);
    expect(s.morte).toBe(true);
  });

  it('atterrissage hors pad (eau) : tombee + splash', () => {
    const s = sim();
    allerA(s, 0, 0); // case sans nénuphar
    expect(s.tombee).toBe(true);
    expect(s.morte).toBe(true);
    expect(s.actions).toContainEqual({ type: 'splash' });
  });

  it('danger (serpent) : mordu + action serpent', () => {
    const s = sim();
    allerA(s, 3, 0);
    expect(s.mordu).toBe(true);
    expect(s.morte).toBe(true);
    expect(s.actions.some(a => a.type === 'serpent')).toBe(true);
  });

  it('obstacle (rocher) : cogne + bonk, sans avancer', () => {
    const s = sim();
    allerA(s, 4, 0);
    expect(s.cogne).toBe(true);
    expect(s.frog).toEqual({ x: 0, y: 0 }); // resté sur place
    expect(s.actions).toContainEqual({ type: 'bonk' });
  });

  it('butin (mouche) : mangees++ et action mange', () => {
    const s = sim();
    allerA(s, 2, 0);
    expect(s.mangees).toBe(1);
    expect(s.actions.some(a => a.type === 'mange')).toBe(true);
  });

  it("attendre pose le drapeau et l'action, mais pas si morte", () => {
    const s = sim();
    attendre(s);
    expect(s.attendu).toBe(true);
    expect(s.actions).toContainEqual({ type: 'attend' });

    const morte = sim();
    allerA(morte, 0, 0); // tombe -> morte
    const nb = morte.actions.length;
    attendre(morte); // ignoré
    expect(morte.actions.length).toBe(nb);
  });

  it('allerA est ignoré une fois la grenouille morte', () => {
    const s = sim();
    allerA(s, 0, 0); // morte
    const nb = s.actions.length;
    allerA(s, 1, 0);
    expect(s.actions.length).toBe(nb);
  });
});

// ---------- Chemin complet sur le niveau 1-1 (sandbox + console + messages) ----------
describe('Sandbox de bout en bout (niveau 1-1)', () => {
  const niv = MONDES[0].niveaux[0];
  const scen = { env: {}, etang: niv.etang };

  it('console.log est capturé dans les logs', async () => {
    const res = await executerNiveau(niv, 'let position = 4; console.log("coucou", 1 + 1);');
    expect(res.statut).toBe('succes');
    expect(res.logs[0]).toBe('coucou 2');
  });

  it('parle(...) est capturé comme la console', async () => {
    const res = await executerNiveau(niv, 'let position = 4; parle("x vaut", 2 + 3);');
    expect(res.statut).toBe('succes');
    expect(res.logs[0]).toBe('x vaut 5');
  });

  it('document masqué : typeof donne "undefined", refusé proprement sans planter', async () => {
    const r = await executerScenario(niv, scen, 'let position = typeof document;', null);
    expect(r.erreur).toBeFalsy();
    expect(r.ok).toBeFalsy();
  });

  it("atterrissage dans l'eau (case 2) : message Splash", async () => {
    const r = await executerScenario(niv, scen, 'let position = 2;', null);
    expect(r.ok).toBeFalsy();
    expect(r.message).toMatch(/Splash/);
  });

  it('erreur const propagée et traduite', async () => {
    const r = await executerScenario(niv, scen, 'const a = 1; a = 2; let position = 4;', null);
    expect(r.erreur).toMatch(/const/);
  });
});

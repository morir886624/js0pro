// Harnais de test : stubs DOM minimaux + moteur extrait + assertions.
function makeEl(){
  return {
    style: { setProperty: function(){} },
    classList: { add: function(){}, remove: function(){}, toggle: function(){} },
    value: '', innerHTML: '', textContent: '', scrollTop: 0, scrollLeft: 0,
    clientWidth: 600, selectionStart: 0, selectionEnd: 0, title: '', className: '',
    id: '', disabled: false, onclick: null,
    addEventListener: function(){}, appendChild: function(){}, remove: function(){},
    querySelector: function(){ return makeEl(); }
  };
}
const _cache = {};
global.document = {
  querySelector: function(sel){ return _cache[sel] || (_cache[sel] = makeEl()); },
  createElement: function(){ return makeEl(); },
  addEventListener: function(){}
};
global.window = { addEventListener: function(){} };

const fs = require('fs');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
eval(script + '\n' + tests.toString() + '\ntests();');

function tests(){
  let echecs = 0;
  MONDES.forEach(function(monde, mi){
    monde.niveaux.forEach(function(niv, ni){
      const id = monde.id + '-' + (ni + 1);
      const scens = niv.scenarios || [{ env: {}, etang: niv.etang, label: null }];

      // 1. La solution officielle doit satisfaire les "requis"
      (niv.requis || []).forEach(function(r){
        if (!r.re.test(niv.solution)){ console.log('REQUIS KO', id, r.msg); echecs++; }
      });

      // 2. La solution doit réussir tous les scénarios
      scens.forEach(function(s, si){
        const r = executerScenario(niv, s, niv.solution, false);
        if (r.erreur || !r.ok){
          console.log('SOLUTION KO', id, 'scénario', si, r.erreur || r.message);
          echecs++;
        }
      });

      // 3. Le code initial ne doit PAS réussir le niveau
      let toutOk = true;
      for (let i = 0; i < scens.length; i++){
        const r = executerScenario(niv, scens[i], niv.codeInitial, false);
        if (r.erreur || !r.ok){ toutOk = false; break; }
      }
      if (toutOk){ console.log('INITIAL PASSE ?!', id); echecs++; }
    });
  });

  // 4. Sécurité et messages d'erreur
  const niv = MONDES[0].niveaux[0];
  const scen = { env: {}, etang: niv.etang };
  let r = executerScenario(niv, scen, 'let position = 4; while(true){ }', false);
  if (!r.erreur || r.erreur.indexOf('infinie') === -1){ console.log('GARDE BOUCLE KO', r.erreur); echecs++; }
  r = executerScenario(niv, scen, 'let position = machinInconnu;', false);
  if (!r.erreur || r.erreur.indexOf('machinInconnu') === -1){ console.log('ERREUR TRADUITE KO', r.erreur); echecs++; }
  r = executerScenario(niv, scen, 'let position = typeof document;', false);
  // document est masqué -> typeof donne "undefined" -> position n'est pas un nombre
  if (r.erreur){ console.log('SANDBOX KO', r.erreur); echecs++; }
  r = executerScenario(niv, scen, 'const a = 1; a = 2; let position = 4;', false);
  if (!r.erreur || r.erreur.indexOf('const') === -1){ console.log('ERREUR CONST KO', r.erreur); echecs++; }
  r = executerScenario(niv, scen, 'let position = 2;', false); // case 2 = eau
  if (r.ok || !/Splash/.test(r.message || '')){ console.log('SPLASH KO', r.message); echecs++; }

  console.log(echecs === 0 ? 'TOUS LES TESTS OK' : 'ECHECS : ' + echecs);
  if (echecs) process.exit(1);
}

import { useState, useEffect, useRef } from 'react';
import { celluleDe, THEME_DEFAUT } from '../engine.js';

export default function Pond({ etang, run, onFin, theme = THEME_DEFAUT }) {
  const [frog, setFrog] = useState({ x: etang.frog.x, y: etang.frog.y });
  const [mangees, setMangees] = useState(() => new Set());
  const [effet, setEffet] = useState(''); // '' | 'saut' | 'coule' | 'secoue' | 'celebre' | 'triste'
  const [bulle, setBulle] = useState(null);
  const [splash, setSplash] = useState(false);
  const [etincelles, setEtincelles] = useState(false); // ✨ de célébration (réussite)
  const etangRef = useRef(null);
  const onFinRef = useRef(onFin);
  onFinRef.current = onFin;

  // Taille des cases (pour dimensionner les emojis) recalculée au redimensionnement.
  useEffect(() => {
    const el = etangRef.current;
    const maj = () => el.style.setProperty('--cell', el.clientWidth / etang.cols + 'px');
    maj();
    const ro = new ResizeObserver(maj);
    ro.observe(el);
    return () => ro.disconnect();
  }, [etang]);

  // Joue la séquence d'actions du dernier run.
  useEffect(() => {
    setFrog({ x: etang.frog.x, y: etang.frog.y });
    setMangees(new Set());
    setEffet('');
    setBulle(null);
    setSplash(false);
    setEtincelles(false);
    if (!run) return;

    let annule = false;
    let coulee = false; // la mascotte a fini sous l'eau : pas de mimique par-dessus
    const timers = [];
    const pause = ms => new Promise(r => timers.push(setTimeout(r, ms)));

    (async () => {
      await pause(200);
      for (const a of run.actions) {
        if (annule) return;
        switch (a.type) {
          case 'saut':
            setEffet('saut');
            setFrog({ x: a.x, y: a.y });
            await pause(460);
            setEffet('');
            await pause(100);
            break;
          case 'mange':
            setMangees(prev => new Set(prev).add(a.x + ',' + a.y));
            setBulle(theme.bulleMiam);
            await pause(650);
            setBulle(null);
            break;
          case 'splash':
            setSplash(true);
            setEffet('coule');
            coulee = true;
            await pause(900);
            break;
          case 'bonk':
            setEffet('secoue');
            setBulle(theme.bulleOuille);
            await pause(520);
            setEffet('');
            setBulle(null);
            await pause(180);
            break;
          case 'serpent':
            setBulle(theme.bulleDanger);
            setEffet('secoue');
            await pause(500);
            setEffet('coule');
            coulee = true;
            await pause(500);
            setBulle(null);
            break;
          case 'attend':
            setBulle(theme.bulleAttend);
            await pause(800);
            setBulle(null);
            break;
          default:
            break;
        }
      }
      if (!annule) {
        // Épilogue purement visuel selon le verdict déjà calculé par le
        // moteur : célébration si réussite, mimique dépitée si échec « à
        // sec » (après une noyade, la mascotte reste coulée). Non bloquant :
        // onFin est appelé au même moment qu'avant, l'animation continue.
        if (run.resultat?.statut === 'succes') {
          setEffet('celebre');
          setEtincelles(true);
        } else if (!coulee) {
          setEffet('triste');
        }
        await pause(250);
        if (!annule) onFinRef.current();
      }
    })();

    return () => {
      annule = true;
      timers.forEach(clearTimeout);
    };
  }, [run, etang]);

  const posStyle = {
    left: (frog.x * 100) / etang.cols + '%',
    top: (frog.y * 100) / etang.rows + '%',
    width: 100 / etang.cols + '%',
    height: 100 / etang.rows + '%',
  };

  const cases = [];
  for (let y = 0; y < etang.rows; y++) {
    for (let x = 0; x < etang.cols; x++) {
      const cell = celluleDe(etang, x, y);
      cases.push(
        <div key={x + ',' + y} className={'case' + (cell ? '' : ' eau')}>
          <span className="etiquette">{etang.rows === 1 ? x : x + ',' + y}</span>
          {cell && cell.type === 'nenuphar' && <div className="nenuphar-pad" />}
          {cell && (
            <span className="contenu">
              {cell.type === 'rocher'
                ? theme.obstacle
                : cell.serpent
                  ? theme.danger
                  : cell.mouche && !mangees.has(x + ',' + y)
                    ? theme.butin
                    : ''}
            </span>
          )}
        </div>,
      );
    }
  }

  return (
    <div
      className="etang"
      ref={etangRef}
      style={{ gridTemplateColumns: `repeat(${etang.cols}, 1fr)` }}
      role="img"
      aria-label={`Étang de jeu : ${theme.nom} est en case ${etang.rows === 1 ? frog.x : `(${frog.x},${frog.y})`}`}
    >
      {cases}
      <div className="perso" style={posStyle}>
        <span className={'corps' + (effet ? ' ' + effet : '')} role="img" aria-label={theme.nom}>
          {theme.emoji}
        </span>
        {bulle && <div className="bulle">{bulle}</div>}
      </div>
      {splash && (
        <div className="eclabousse" style={posStyle}>
          💦
        </div>
      )}
      {etincelles && (
        <div className="etincelles" style={posStyle} aria-hidden="true">
          <span>✨</span>
          <span>🎉</span>
          <span>✨</span>
        </div>
      )}
    </div>
  );
}

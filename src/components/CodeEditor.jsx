import { useRef } from 'react';
import { echapper } from '../engine.js';
import TexteRiche from './TexteRiche.jsx';

const TOKEN_RE =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|\b(let|const|var|if|else|for|while|do|switch|case|break|continue|function|return|new|class|extends|typeof|instanceof|of|in|try|catch|finally|throw|async|await)\b|\b(true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_$][\w$]*)(?=\s*\()/g;

function colorer(code) {
  let out = '',
    dernier = 0,
    m;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(code)) !== null) {
    out += echapper(code.slice(dernier, m.index));
    const cls = m[1]
      ? 'tok-com'
      : m[2]
        ? 'tok-str'
        : m[3]
          ? 'tok-kw'
          : m[4]
            ? 'tok-lit'
            : m[5]
              ? 'tok-num'
              : 'tok-fn';
    out += `<span class="${cls}">${echapper(m[0])}</span>`;
    dernier = m.index + m[0].length;
  }
  return out + echapper(code.slice(dernier)) + '\n';
}

export default function CodeEditor({ code, onChange, onExecuter, fichier = 'grenouille.js' }) {
  const surbrillanceRef = useRef(null);
  const gutterRef = useRef(null);
  const nbLignes = code.split('\n').length;

  function surScroll(e) {
    if (surbrillanceRef.current) {
      surbrillanceRef.current.scrollTop = e.target.scrollTop;
      surbrillanceRef.current.scrollLeft = e.target.scrollLeft;
    }
    if (gutterRef.current) gutterRef.current.scrollTop = e.target.scrollTop;
  }

  function surTouche(e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = e.target;
      const debut = ta.selectionStart,
        fin = ta.selectionEnd;
      onChange(code.slice(0, debut) + '  ' + code.slice(fin));
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = debut + 2;
      });
    }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      onExecuter();
    }
  }

  return (
    <div className="editeur">
      <div className="barre-editeur">
        <span className="pastille" style={{ background: '#ff5f57' }} />
        <span className="pastille" style={{ background: '#febc2e' }} />
        <span className="pastille" style={{ background: '#28c840' }} />
        <span className="titre-fichier">{fichier}</span>
      </div>
      <div className="editeur-corps">
        <div className="gutter" ref={gutterRef} aria-hidden="true">
          {Array.from({ length: nbLignes }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <div className="editeur-zone">
          {/* colorer() échappe chaque fragment du code joueur (voir echapper). */}
          <TexteRiche
            as="pre"
            className="surbrillance"
            ref={surbrillanceRef}
            aria-hidden="true"
            html={colorer(code)}
          />
          <textarea
            className="saisie-code"
            value={code}
            onChange={e => onChange(e.target.value)}
            onScroll={surScroll}
            onKeyDown={surTouche}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-label="Éditeur de code JavaScript"
          />
        </div>
      </div>
    </div>
  );
}

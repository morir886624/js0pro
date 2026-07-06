export default function ProgressBar({ faits, total }){
  const pct = total === 0 ? 0 : Math.round(faits * 100 / total);
  return (
    <div className="progression" title={`${faits} niveau(x) réussi(s) sur ${total}`}>
      <div className="progression-barre">
        <div className="progression-remplie" style={{ width: pct + '%' }} />
      </div>
      <span className="progression-texte">{faits} / {total} ✓</span>
    </div>
  );
}

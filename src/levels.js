// ============================================================
// Compat : les données pédagogiques sont désormais éclatées en un
// fichier par monde sous src/levels/ (src/levels/js/monde-1..8.js,
// src/levels/algo/monde-1..6.js), réassemblés par src/levels/index.js.
// Ce fichier ne fait que réexporter l'API publique inchangée pour que
// tous les imports existants de « ./levels.js » continuent de marcher.
// ============================================================
export * from './levels/index.js';

/* ==========================================================================
 * 给右右的科学馆 · YOUYOU 3D MUSEUM
 * Shared Brand Identity & Catalog Registry (Zero Backend · Zero Stamps)
 * ========================================================================== */

export const MUSEUM_BRAND = {
  cn: '给右右的科学馆',
  en: 'YOUYOU 3D MUSEUM',
  tagline: 'INTERACTIVE ENGINEERING GALLERY',
  prefsKey: 'youyou_museum_prefs_v1'
};

export const BRAND_EMBLEM_SVG = `
<svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
  <circle cx="14" cy="14" r="11.5" stroke="#D9A74A" stroke-width="1.35" stroke-dasharray="5 3"/>
  <polygon points="14,4.5 22.2,18.8 5.8,18.8" stroke="#2EC4A6" stroke-width="1.55" fill="rgba(15,92,77,0.22)"/>
  <circle cx="14" cy="14.5" r="2.2" fill="#D9A74A"/>
</svg>`.trim();

export const FALLBACK_CATALOG = [
  { id: 'big-boy-4014', year: 1941, title: 'Big Boy 4014', shortTitle: '大男孩蒸汽机车', category: 'rail', categoryLabel: '轨道传奇', url: 'exhibits/big-boy-4014.html' },
  { id: 'saturn-v', year: 1969, title: 'NASA 土星五号', shortTitle: '土星五号', category: 'space', categoryLabel: '航天探索', url: 'exhibits/saturn-v.html' },
  { id: 'concorde', year: 1976, title: '协和超音速客机', shortTitle: '协和号', category: 'aviation', categoryLabel: '超音速航空', url: 'exhibits/concorde.html' },
  { id: 'iss', year: 1998, title: '国际空间站 ISS', shortTitle: '国际空间站', category: 'space', categoryLabel: '航天探索', url: 'exhibits/iss.html' },
  { id: 'shandong-cv17', year: 2019, title: '山东舰航母 CV-17', shortTitle: '山东舰', category: 'ocean', categoryLabel: '深蓝海洋', url: 'exhibits/shandong-cv17.html' },
  { id: 'starship', year: 2026, title: 'SpaceX 星舰', shortTitle: 'SpaceX 星舰', category: 'space', categoryLabel: '航天探索', url: 'exhibits/starship.html' },
  { id: 'f1-racing-car', year: 2026, title: 'F1 2026 极速赛车', shortTitle: 'F1 赛车', category: 'land', categoryLabel: '陆地极速', url: 'exhibits/f1-racing-car.html' },
  { id: 'disney-adventure', year: 2026, title: '迪士尼探险号邮轮', shortTitle: '迪士尼探险号', category: 'ocean', categoryLabel: '深蓝海洋', url: 'exhibits/disney-adventure.html' },
  { id: 'offroad-pickup', year: 2026, title: '越野皮卡演进史', shortTitle: '越野皮卡', category: 'land', categoryLabel: '陆地极速', url: 'exhibits/offroad-pickup.html' }
];

/* -------------------- Shared Audio / UI Preferences -------------------- */
export function readPrefs() {
  try {
    const raw = localStorage.getItem(MUSEUM_BRAND.prefsKey);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function writePrefs(patch) {
  try {
    const cur = readPrefs();
    localStorage.setItem(MUSEUM_BRAND.prefsKey, JSON.stringify({ ...cur, ...patch }));
  } catch {}
}

/* -------------------- Dynamic Catalog Loader -------------------- */
export async function loadMuseumCatalog(isSubExhibit = false) {
  const url = isSubExhibit ? '../exhibits.json' : './exhibits.json';
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (Array.isArray(data.exhibits) && data.exhibits.length > 0) {
      return data.exhibits;
    }
  } catch {}
  return FALLBACK_CATALOG;
}

/* ==========================================================================
 * 给右右的科学馆 · YOUYOU 3D MUSEUM
 * Shared Unified Exhibit Shell Controller
 * Unifies: Branding, Quick Switcher, Primary Next-Stage CTA Parity,
 * Mutual-Exclusion Responsive Drawers, Swipe-to-Close, Mobile Explode Popover
 * (Zero Exploration Stamps / Zero Passport UI)
 * ========================================================================== */

import {
  MUSEUM_BRAND,
  BRAND_EMBLEM_SVG,
  FALLBACK_CATALOG,
  loadMuseumCatalog
} from './museum-nav.js';

function detectExhibitId() {
  const path = (window.location.pathname || '').split('/').pop() || '';
  const slug = path.replace(/\.html$/i, '');
  if (slug && slug !== 'index') return slug;
  return document.body?.dataset?.exhibitId || '';
}

function getPanelEl() {
  return document.getElementById('side-panel') || document.getElementById('panel');
}

function getPanelToggleBtn() {
  return document.getElementById('btn-toggle-panel') || document.getElementById('btn-panel-toggle');
}

function getBottomHudBar() {
  return document.getElementById('bottom-hud-bar') || document.querySelector('.bottom-hud-bar');
}

function getDockEl() {
  return (
    document.getElementById('bottom-dock') ||
    document.querySelector('.bottom-dock') ||
    document.getElementById('cam-bar') ||
    document.querySelector('.cam-bar') ||
    document.getElementById('shot-dock') ||
    document.querySelector('.shot-dock')
  );
}

function isPanelOpen(panel) {
  if (!panel) return false;
  if (document.body.classList.contains('panel-collapsed')) return false;
  if (panel.classList.contains('collapsed') || panel.classList.contains('cinema-hidden')) return false;
  return true;
}

function syncDrawerState(panel) {
  if (!panel) return;
  const open = isPanelOpen(panel);
  const narrow = window.innerWidth <= 900;
  document.body.classList.toggle('ym-drawer-open', open && narrow);
  const btn = getPanelToggleBtn();
  if (btn) {
    btn.classList.toggle('active', open);
    btn.setAttribute('aria-pressed', open ? 'true' : 'false');
  }
  updateBottomHudHeightVar();
}

function updateBottomHudHeightVar() {
  const bhb = getBottomHudBar();
  if (!bhb) return;
  const rect = bhb.getBoundingClientRect();
  if (rect.height > 20) {
    document.documentElement.style.setProperty('--ym-bottom-hud-h', `${Math.round(rect.height)}px`);
  }
}

/* -------------------- 1. Upgrade Header Brand & Quick Switcher -------------------- */
function upgradeBrandHeader(exhibitMeta) {
  const brandEl = document.querySelector('.top-bar .brand, .topbar .brand');
  if (!brandEl) return;

  const displayTitle = exhibitMeta ? (exhibitMeta.shortTitle || exhibitMeta.title) : document.title.split('·')[0].trim();
  const eyebrow = exhibitMeta ? `${exhibitMeta.year} · ${exhibitMeta.categoryLabel}` : MUSEUM_BRAND.cn;

  brandEl.classList.add('ym-brand-upgraded');
  brandEl.setAttribute('role', 'button');
  brandEl.setAttribute('tabindex', '0');
  brandEl.setAttribute('title', '快速切换展厅');
  brandEl.setAttribute('aria-label', `${displayTitle}，点击切换展厅`);

  const wrap = document.createElement('div');
  wrap.className = 'ym-brand-v18-inner';
  wrap.style.cssText = 'display:inline-flex;align-items:center;gap:8px;min-width:0;max-width:100%;';
  wrap.innerHTML = `
    <span class="ym-brand-emblem">${BRAND_EMBLEM_SVG}</span>
    <span class="ym-brand-meta">
      <span class="ym-brand-eyebrow">${eyebrow}</span>
      <span class="ym-brand-name-row">
        <span style="overflow:hidden;text-overflow:ellipsis;">${displayTitle}</span>
        <svg class="ym-switcher-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </span>
    </span>
  `;
  brandEl.appendChild(wrap);

  if (exhibitMeta) {
    document.title = `${exhibitMeta.title} · ${MUSEUM_BRAND.cn}`;
  }

  const openSwitcher = () => openMuseumSwitcher(exhibitMeta?.id || '', _liveCatalog);
  brandEl.addEventListener('click', openSwitcher);
  brandEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openSwitcher();
    }
  });
}

/* -------------------- 2. Full-Museum Quick Switcher Modal (Zero Stamps) -------------------- */
function buildSwitcherModal() {
  let backdrop = document.getElementById('ym-switcher-backdrop');
  if (backdrop) return backdrop;

  backdrop = document.createElement('div');
  backdrop.id = 'ym-switcher-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', '展厅快速切换导航');
  backdrop.innerHTML = `
    <div class="ym-switcher-panel">
      <div class="ym-switcher-head">
        <div class="ym-switcher-title-wrap">
          ${BRAND_EMBLEM_SVG}
          <div>
            <div class="ym-switcher-title">${MUSEUM_BRAND.cn}</div>
            <div style="font-family:var(--ym-font-mono);font-size:12px;color:var(--ym-ink-dark-muted);">${MUSEUM_BRAND.en}</div>
          </div>
          <span id="ym-catalog-count" class="ym-catalog-pill">9 座展厅</span>
        </div>
        <button id="ym-switcher-close" class="ym-switcher-close" type="button" aria-label="关闭展厅导航">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div id="ym-switcher-grid" class="ym-switcher-grid"></div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const close = () => backdrop.classList.remove('is-open');
  backdrop.querySelector('#ym-switcher-close').addEventListener('click', close);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) close();
  });

  return backdrop;
}

function openMuseumSwitcher(currentId, catalog) {
  const backdrop = buildSwitcherModal();
  const grid = backdrop.querySelector('#ym-switcher-grid');
  const countEl = backdrop.querySelector('#ym-catalog-count');
  if (countEl) countEl.textContent = `${catalog.length} 座展厅`;

  grid.innerHTML = catalog
    .map((item, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const isCur = item.id === currentId;
      const href = item.url.startsWith('./exhibits/')
        ? './' + item.url.replace('./exhibits/', '')
        : item.url.startsWith('exhibits/')
          ? './' + item.url.replace('exhibits/', '')
          : item.url;
      return `
        <a class="ym-switcher-card${isCur ? ' is-current' : ''}" href="${href}">
          <div class="ym-sc-top">
            <span>NO.${num} · ${item.year}</span>
            ${isCur ? '<span class="ym-sc-current">当前展厅</span>' : ''}
          </div>
          <div class="ym-sc-title">${item.title}</div>
          <div class="ym-sc-sub">${item.categoryLabel}</div>
        </a>
      `;
    })
    .join('') +
    `
      <a class="ym-switcher-card" href="../index.html" style="background:rgba(15,92,77,0.28);">
        <div class="ym-sc-top">
          <span>PORTAL</span>
          <span class="ym-sc-current">主馆星图</span>
        </div>
        <div class="ym-sc-title">返回 3D 工程星图主馆</div>
        <div class="ym-sc-sub">全景俯瞰全部 ${catalog.length} 座实景展台</div>
      </a>
    `;

  backdrop.classList.add('is-open');
}

/* -------------------- 3. Mobile Explode Slider Popover (Ergonomic 44px Touch) -------------------- */
function setupMobileExplodePopover() {
  const slider = document.getElementById('explode-slider');
  const dock = getDockEl();
  if (!slider || !dock) return;

  const triggerBtn = document.createElement('button');
  triggerBtn.type = 'button';
  triggerBtn.id = 'ym-mobile-explode-btn';
  triggerBtn.className = 'ym-mobile-explode-btn';
  triggerBtn.setAttribute('aria-pressed', 'false');
  triggerBtn.setAttribute('aria-label', '结构透视拆解');
  triggerBtn.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3l8 4-8 4-8-4 8-4z"/><path d="M4 12l8 4 8-4"/><path d="M4 17l8 4 8-4"/>
    </svg>
    <span>透视</span>
  `;

  const resetBtn = document.getElementById('btn-reset-cam');

  const camWrap = document.createElement('div');
  camWrap.className = 'ym-cam-scroll';
  const pinnedWrap = document.createElement('div');
  pinnedWrap.className = 'ym-dock-pinned';

  const existingChildren = Array.from(dock.children);
  const inlineExplodeNodes = [];
  existingChildren.forEach((child) => {
    if (child === resetBtn) return;
    if (child.querySelector && (child.querySelector('#explode-slider') || child.id === 'dock-explode-btn' || child.classList.contains('dock-explode-group'))) {
      inlineExplodeNodes.push(child);
      return;
    }
    if (child.classList.contains('dock-divider')) {
      inlineExplodeNodes.push(child);
      return;
    }
    camWrap.appendChild(child);
  });

  dock.innerHTML = '';
  dock.appendChild(camWrap);
  inlineExplodeNodes.forEach((n) => dock.appendChild(n));
  pinnedWrap.appendChild(triggerBtn);
  if (resetBtn) pinnedWrap.appendChild(resetBtn);
  dock.appendChild(pinnedWrap);

  const pop = document.createElement('div');
  pop.id = 'ym-explode-popover';
  pop.innerHTML = `
    <span style="font-size:12.5px;font-weight:700;white-space:nowrap;">结构透视</span>
    <input id="ym-pop-slider" type="range" min="${slider.min || 0}" max="${slider.max || 100}" step="${slider.step || 1}" value="${slider.value || 0}" style="flex:1 1 auto;width:auto !important;height:44px !important;background:transparent !important;" aria-label="结构透视拆解比例" />
    <span id="ym-pop-val" style="font-family:var(--ym-font-mono);font-size:13px;font-weight:700;color:var(--ym-brass-bright);min-width:38px;text-align:right;font-variant-numeric:tabular-nums;">${slider.value || 0}%</span>
    <button id="ym-pop-toggle" type="button" class="dock-btn" style="min-height:38px !important;padding:0 10px !important;">展开</button>
  `;
  document.body.appendChild(pop);

  const popSlider = pop.querySelector('#ym-pop-slider');
  const popVal = pop.querySelector('#ym-pop-val');
  const popToggle = pop.querySelector('#ym-pop-toggle');

  const syncFromMain = () => {
    const v = Math.round(Number(slider.value) || 0);
    popSlider.value = String(v);
    popVal.textContent = `${v}%`;
    popToggle.textContent = v >= 50 ? '合拢' : '展开';
    triggerBtn.classList.toggle('active', pop.classList.contains('is-open') || v > 0);
  };

  popSlider.addEventListener('input', () => {
    slider.value = popSlider.value;
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    syncFromMain();
  });

  popToggle.addEventListener('click', () => {
    const target = Number(slider.value) >= 50 ? 0 : 100;
    slider.value = String(target);
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    syncFromMain();
  });

  slider.addEventListener('input', syncFromMain);

  triggerBtn.addEventListener('click', () => {
    const willOpen = !pop.classList.contains('is-open');
    pop.classList.toggle('is-open', willOpen);
    triggerBtn.setAttribute('aria-pressed', willOpen ? 'true' : 'false');
    syncFromMain();
  });

  const obs = new MutationObserver(() => {
    if (document.body.classList.contains('ym-drawer-open')) {
      pop.classList.remove('is-open');
      triggerBtn.setAttribute('aria-pressed', 'false');
    }
  });
  obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
}

/* -------------------- 4. Swipe-Down-To-Close Drawer + Mutual Exclusion Sync -------------------- */
function setupDrawerInteractions() {
  const panel = getPanelEl();
  if (!panel) return;

  const enforceInitialNarrowCollapse = () => {
    if (window.innerWidth <= 900) {
      if (isPanelOpen(panel)) {
        const btn = getPanelToggleBtn();
        if (btn) btn.click();
        else {
          panel.classList.add('collapsed');
          document.body.classList.add('panel-collapsed');
        }
      }
    }
    syncDrawerState(panel);
  };

  const obs = new MutationObserver(() => syncDrawerState(panel));
  obs.observe(panel, { attributes: true, attributeFilter: ['class'] });
  obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  const togBtn = getPanelToggleBtn();
  if (togBtn) {
    togBtn.addEventListener('click', () => {
      syncDrawerState(panel);
      setTimeout(() => syncDrawerState(panel), 20);
    });
  }

  const handle = document.getElementById('drawer-handle-v83') || document.getElementById('sheet-handle');
  if (handle) {
    let startY = null;
    handle.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) startY = e.touches[0].clientY;
    }, { passive: true });
    handle.addEventListener('touchend', (e) => {
      if (startY === null) return;
      const endY = e.changedTouches?.[0]?.clientY ?? startY;
      if (endY - startY > 36 && isPanelOpen(panel)) {
        const btn = getPanelToggleBtn();
        if (btn) btn.click();
        else {
          panel.classList.add('collapsed');
          document.body.classList.add('panel-collapsed');
        }
      }
      startY = null;
    }, { passive: true });
  }

  setTimeout(enforceInitialNarrowCollapse, 120);
  window.addEventListener('resize', () => syncDrawerState(panel));
  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
      syncDrawerState(panel);
    }, 180);
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      updateBottomHudHeightVar();
      syncDrawerState(panel);
    });
  }
}

/* -------------------- 5. Unified Right-Panel Bottom Primary Next-Stage CTA Parity -------------------- */
function ensureStagePrimaryCta() {
  // Exhibits 1-8 already include #v171-ui-rules-script; this guarantees exhibit 9 (offroad-pickup) matches 1:1
  if (document.getElementById('v171-stage-primary-cta')) return;
  const panel = getPanelEl();
  const stageBtns = Array.from(document.querySelectorAll('.level-btn, .top-stage-btn'))
    .filter(el => !el.classList.contains('nose-stage-btn'));
  if (!panel || stageBtns.length < 2) return;

  const cleanStageName = (btn) => {
    const raw = (btn?.textContent || '').replace(/\s+/g, ' ').trim();
    return raw.replace(/^\d+\s*[·\-.:、]?\s*/, '').trim() || raw;
  };
  const getActiveIdx = (btns) => {
    const idx = btns.findIndex(b =>
      b.classList.contains('active') ||
      b.getAttribute('aria-pressed') === 'true' ||
      b.getAttribute('aria-current') === 'true'
    );
    return idx >= 0 ? idx : 0;
  };

  const footer = document.createElement('div');
  footer.className = 'v171-stage-cta-footer';
  footer.innerHTML =
    '<button type="button" class="v171-stage-primary-cta" id="v171-stage-primary-cta">' +
      '<span class="v171-cta-label"></span>' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>' +
    '</button>';
  panel.appendChild(footer);

  const ctaBtn = footer.querySelector('.v171-stage-primary-cta');
  const labelEl = footer.querySelector('.v171-cta-label');

  const syncLabel = () => {
    const btns = Array.from(document.querySelectorAll('.level-btn, .top-stage-btn'))
      .filter(el => !el.classList.contains('nose-stage-btn'));
    if (btns.length < 2) return;
    const activeIdx = getActiveIdx(btns);
    const isLast = activeIdx >= btns.length - 1;
    const nextIdx = isLast ? 0 : activeIdx + 1;
    const nextName = cleanStageName(btns[nextIdx]);
    labelEl.textContent = isLast ? `重温第 1 关 · ${nextName}` : `进入${nextName}`;
  };

  ctaBtn.addEventListener('click', () => {
    const btns = Array.from(document.querySelectorAll('.level-btn, .top-stage-btn'))
      .filter(el => !el.classList.contains('nose-stage-btn'));
    if (btns.length < 2) return;
    const activeIdx = getActiveIdx(btns);
    const nextIdx = activeIdx >= btns.length - 1 ? 0 : activeIdx + 1;
    btns[nextIdx]?.click();
    setTimeout(syncLabel, 60);
  });

  const stageParent = stageBtns[0].parentElement || document.body;
  new MutationObserver(syncLabel).observe(stageParent, { attributes: true, subtree: true, attributeFilter: ['class', 'aria-pressed', 'aria-current'] });
  new MutationObserver(() => {
    if (panel.lastElementChild !== footer) panel.appendChild(footer);
  }).observe(panel, { childList: true });
  syncLabel();
}

/* -------------------- 6. Touch Ergonomics -------------------- */
function setupTouchUXPolish() {
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const exitCinema = document.getElementById('btn-exit-cinema');
  if (exitCinema) {
    exitCinema.textContent = isTouch ? '退出纯净模式' : '退出纯净模式 (H)';
  }

  if (isTouch && !sessionStorage.getItem('ym_touch_tip_shown')) {
    sessionStorage.setItem('ym_touch_tip_shown', '1');
    const toast = document.createElement('div');
    toast.id = 'ym-touch-hint';
    toast.textContent = '单指旋转视角 · 双指缩放模型 · 点击左上角可快切展厅';
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('is-show'));
    setTimeout(() => {
      toast.classList.remove('is-show');
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  }
}

/* -------------------- 7. Unified Bootstrap (Synchronous First Paint + Async Catalog Sync) -------------------- */
let _liveCatalog = FALLBACK_CATALOG;

function initMuseumShell() {
  const exhibitId = detectExhibitId();
  const initialMeta = _liveCatalog.find(e => e.id === exhibitId) || null;

  upgradeBrandHeader(initialMeta);
  setupMobileExplodePopover();
  setupDrawerInteractions();
  ensureStagePrimaryCta();
  setupTouchUXPolish();
  updateBottomHudHeightVar();

  loadMuseumCatalog(true).then((fresh) => {
    if (Array.isArray(fresh) && fresh.length > 0) {
      _liveCatalog = fresh;
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMuseumShell);
} else {
  initMuseumShell();
}

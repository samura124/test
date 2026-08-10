/**
 * 株式会社しろとり 公式Webサイト JavaScript
 * 
 * 主な機能:
 * 1. ふりがな（ルビ）表示・非表示切替 ＆ localStorageでの状態保持
 * 2. 文字サイズ（標準・大）切替 ＆ localStorageでの状態保持
 * 3. 施設案内タブ切替（しろとり水海道 / しろとり則武）
 * 4. モバイル用ドロワーメニューの開閉制御
 * 5. ページ読み込み時の設定自動復元
 */

document.addEventListener('DOMContentLoaded', () => {
  // 保存されたユーザー設定の読み込み
  initAccessibilitySettings();
});

/* ==========================================
   1. アクセシビリティ：ふりがな（ルビ）切替
   ========================================== */
/**
 * ふりがなの表示・非表示を切り替えます
 * @param {boolean} show - true: 表示, false: 非表示
 */
function toggleRuby(show) {
  const body = document.body;
  const btnOn = document.getElementById('btn-ruby-on');
  const btnOff = document.getElementById('btn-ruby-off');

  if (!btnOn || !btnOff) return;

  if (show) {
    body.classList.remove('hide-ruby');
    btnOn.className = 'px-3 py-1 rounded-full bg-brand-pink text-white font-bold transition';
    btnOff.className = 'px-3 py-1 rounded-full text-gray-600 hover:text-brand-pink transition';
    localStorage.setItem('shirotori_ruby', 'on');
  } else {
    body.classList.add('hide-ruby');
    btnOff.className = 'px-3 py-1 rounded-full bg-brand-pink text-white font-bold transition';
    btnOn.className = 'px-3 py-1 rounded-full text-gray-600 hover:text-brand-pink transition';
    localStorage.setItem('shirotori_ruby', 'off');
  }
}

/* ==========================================
   2. アクセシビリティ：文字サイズ切替
   ========================================== */
/**
 * 全体の文字サイズを切り替えます
 * @param {'normal'|'large'} size - 文字サイズ
 */
function setTextSize(size) {
  const html = document.documentElement;
  const btnNormal = document.getElementById('btn-text-normal');
  const btnLarge = document.getElementById('btn-text-large');

  if (!btnNormal || !btnLarge) return;

  if (size === 'large') {
    html.classList.add('text-large');
    btnLarge.className = 'px-3 py-1 rounded-full bg-brand-blue text-white font-bold transition';
    btnNormal.className = 'px-3 py-1 rounded-full text-gray-600 hover:text-brand-blue transition';
    localStorage.setItem('shirotori_text_size', 'large');
  } else {
    html.classList.remove('text-large');
    btnNormal.className = 'px-3 py-1 rounded-full bg-brand-blue text-white font-bold transition';
    btnLarge.className = 'px-3 py-1 rounded-full text-gray-600 hover:text-brand-blue transition';
    localStorage.setItem('shirotori_text_size', 'normal');
  }
}

/* ==========================================
   3. アクセシビリティ設定の復元 (localStorage)
   ========================================== */
function initAccessibilitySettings() {
  // 保存されたルビ設定の適用
  const savedRuby = localStorage.getItem('shirotori_ruby');
  if (savedRuby === 'off') {
    toggleRuby(false);
  } else {
    toggleRuby(true);
  }

  // 保存された文字サイズ設定の適用
  const savedTextSize = localStorage.getItem('shirotori_text_size');
  if (savedTextSize === 'large') {
    setTextSize('large');
  } else {
    setTextSize('normal');
  }
}

/* ==========================================
   4. 施設案内 タブ切替機能
   ========================================== */
/**
 * 施設案内セクションの表示タブを切り替えます
 * @param {'mizukaido'|'noritake'} facility - 対象の施設キー
 */
function switchTab(facility) {
  const btnMizukaido = document.getElementById('tab-btn-mizukaido');
  const btnNoritake = document.getElementById('tab-btn-noritake');
  const contentMizukaido = document.getElementById('tab-content-mizukaido');
  const contentNoritake = document.getElementById('tab-content-noritake');

  if (!btnMizukaido || !btnNoritake || !contentMizukaido || !contentNoritake) return;

  const activeStyle = 'px-6 py-3 rounded-2xl font-bold text-lg bg-brand-pink text-white shadow-soft transition';
  const inactiveStyle = 'px-6 py-3 rounded-2xl font-bold text-lg bg-white text-gray-600 hover:bg-gray-100 border border-gray-200 transition';

  if (facility === 'mizukaido') {
    btnMizukaido.className = activeStyle;
    btnNoritake.className = inactiveStyle;
    contentMizukaido.classList.remove('hidden');
    contentNoritake.classList.add('hidden');
  } else if (facility === 'noritake') {
    btnNoritake.className = activeStyle;
    btnMizukaido.className = inactiveStyle;
    contentNoritake.classList.remove('hidden');
    contentMizukaido.classList.add('hidden');
  }
}

/* ==========================================
   5. モバイルメニュー 開閉制御
   ========================================== */
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}
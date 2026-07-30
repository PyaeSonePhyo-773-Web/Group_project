// ============================================================
//  FridgeChef — Language Switcher (EN / JP)
//  Include this script in every page:
//  <script src="lang.js"></script>
//  Call initLang() at the end of each page's DOMContentLoaded
// ============================================================

const LANG = {
  en: {
    // NAV
    nav_home:     'Home',
    nav_recipes:  'Recipes',
    nav_mealplan: 'Meal Plans',
    nav_shopping: '🛒 Shopping',

    // HOME PAGE
    home_hero_title:  'Cook Amazing Meals From Your Fridge',
    home_hero_sub:    'FridgeChef helps you find delicious recipes using what\'s already in your fridge. Save money, reduce waste, and make cooking smarter every day.',
    home_find:        'Find Recipes',
    home_explore:     'Explore Menu',

    // RECIPES PAGE
    recipes_fridge_title: '🧺 My Fridge',
    recipes_fridge_sub:   'Add what you bought — it updates your fridge stock instantly',
    recipes_search_title: '🔍 Find Any Recipe',
    recipes_search_sub:   'Search millions of recipes from TheMealDB — or match what\'s in your fridge',
    recipes_search_ph:    'Search any recipe... (e.g. pasta, sushi, curry)',
    recipes_search_btn:   'Search',
    recipes_match_btn:    '🥦 Match My Fridge',

    // MEAL PLAN PAGE
    meal_title:      'My meal plan',
    meal_sub:        'Built around what\'s already in your fridge — zero waste, full flavour.',
    meal_autogen:    '✨ Auto-generate week',
    meal_add:        '+ Add meal',
    meal_stat1:      'Meals planned this week',
    meal_stat2:      'Ingredients from your fridge',
    meal_stat3:      'Items left to buy',
    meal_stat4:      'Est. grocery cost',

    // SHOPPING PAGE
    shop_title:      'Shopping List',
    shop_sub:        'Missing ingredients from your recipes — check off as you shop',
    shop_stat1:      'Items to buy',
    shop_stat2:      'Already bought',
    shop_your_list:  'Your list',
    shop_clear:      '🗑 Clear bought',

    // FRIDGE STATUS
    in_stock:        'In Stock',
    running_low:     'Running Low',
    out_of_stock:    'Out of Stock',
    add_btn:         '+ Add',
    ing_placeholder:    'Ingredient (e.g. Chicken)',
    qty_placeholder:    'Qty',
    search_placeholder: 'Search any recipe... (e.g. pasta, sushi, curry)',

    // RECIPE PAGE CONTENT
    already_have:    'Already have',
    need_to_buy:     'Need to buy',
    add_missing:     'Add missing items to Shopping List',
    add_to_plan:     '+ Add to Meal Plan',
    ingredients:     'Ingredients',
    instructions:    'Instructions',
    match_fridge:    '🥦 Match My Fridge',
    cook_this:       '🍳 I cooked this! — Update my fridge',
    fridge_updated:  '✅ Fridge updated!',

    // SHOPPING LIST CONTENT
    left_to_buy:     'left',
    bought:          'bought',
    move_to_fridge:  'Move bought items to Fridge',
    view_details:    '👁 View Details',
    items_left:      'items left to buy',

    // MEAL PLAN CONTENT
    breakfast:       'Breakfast',
    lunch:           'Lunch',
    dinner:          'Dinner',
    add_meal_title:  '+ Add a meal',
    which_day:       'WHICH DAY?',
    which_meal:      'WHICH MEAL?',
    choose_recipe:   'CHOOSE A RECIPE',
    add_to_plan_btn: 'Add to plan',
    cancel_btn:      'Cancel',
    delete_meal:     '🗑 Delete this meal from my plan',
    generating:      '⏳ Generating...',
    all_good:        '🎉 You have everything! You can cook this right now.',
  },

  jp: {
    // NAV
    nav_home:     'ホーム',
    nav_recipes:  'レシピ',
    nav_mealplan: '食事計画',
    nav_shopping: '🛒 買い物リスト',

    // HOME PAGE
    home_hero_title:  '冷蔵庫の食材で美味しい料理を作ろう',
    home_hero_sub:    'FridgeChefは冷蔵庫にある食材を使って美味しいレシピを見つけるお手伝いをします。食費を節約し、食材を無駄なく使い、毎日の料理をもっとスマートに。',
    home_find:        'レシピを探す',
    home_explore:     'メニューを見る',

    // RECIPES PAGE
    recipes_fridge_title: '🧺 マイ冷蔵庫',
    recipes_fridge_sub:   '買ってきたものを追加 — 冷蔵庫の在庫がすぐに更新されます',
    recipes_search_title: '🔍 レシピを検索',
    recipes_search_sub:   'TheMealDBから何百万ものレシピを検索、または冷蔵庫の食材と照合できます',
    recipes_search_ph:    'レシピを検索... (例: パスタ、寿司、カレー)',
    recipes_search_btn:   '検索',
    recipes_match_btn:    '🥦 冷蔵庫と照合',

    // MEAL PLAN PAGE
    meal_title:      '食事プラン',
    meal_sub:        '冷蔵庫の食材を活用 — 無駄なし、美味しさ満点。',
    meal_autogen:    '✨ 1週間を自動生成',
    meal_add:        '+ 食事を追加',
    meal_stat1:      '今週の計画食事数',
    meal_stat2:      '冷蔵庫の食材使用率',
    meal_stat3:      '購入が必要なもの',
    meal_stat4:      '食材費の目安',

    // SHOPPING PAGE
    shop_title:      '買い物リスト',
    shop_sub:        'レシピに必要な食材 — 買ったらチェック',
    shop_stat1:      '購入が必要なもの',
    shop_stat2:      '購入済み',
    shop_your_list:  'リスト',
    shop_clear:      '🗑 購入済みを削除',

    // FRIDGE STATUS
    in_stock:        '在庫あり',
    running_low:     '残りわずか',
    out_of_stock:    '在庫なし',
    add_btn:         '+ 追加',
    ing_placeholder:    '食材 (例: 鶏肉)',
    qty_placeholder:    '数量',
    search_placeholder: 'レシピを検索... (例: パスタ、寿司、カレー)',

    // RECIPE PAGE CONTENT
    already_have:    '既に持っている',
    need_to_buy:     '購入が必要',
    add_missing:     '不足食材を買い物リストに追加',
    add_to_plan:     '+ 食事プランに追加',
    ingredients:     '食材',
    instructions:    '作り方',
    match_fridge:    '🥦 冷蔵庫と照合',
    cook_this:       '🍳 作りました！— 冷蔵庫を更新',
    fridge_updated:  '✅ 冷蔵庫を更新しました！',

    // SHOPPING LIST CONTENT
    left_to_buy:     '残り',
    bought:          '購入済み',
    move_to_fridge:  '購入済みを冷蔵庫に移動',
    view_details:    '👁 詳細を見る',
    items_left:      '購入が必要な食材',

    // MEAL PLAN CONTENT
    breakfast:       '朝食',
    lunch:           '昼食',
    dinner:          '夕食',
    add_meal_title:  '+ 食事を追加',
    which_day:       '曜日を選択',
    which_meal:      '食事を選択',
    choose_recipe:   'レシピを選択',
    add_to_plan_btn: 'プランに追加',
    cancel_btn:      'キャンセル',
    delete_meal:     '🗑 プランから削除',
    generating:      '⏳ 生成中...',
    all_good:        '🎉 全ての食材があります！今すぐ料理できます。',
  }
};

// ── Get / Set language ──────────────────────
function getLang() {
  return localStorage.getItem('fc_lang') || 'jp';
}

function setLang(lang) {
  localStorage.setItem('fc_lang', lang);
  applyLang(lang);
  applyAttrLang(lang);
  updateLangBtn(lang);
  // Re-render dynamic content if functions exist
  if (typeof renderFridge === 'function') renderFridge();
  if (typeof renderPage   === 'function') renderPage();
  if (typeof renderList   === 'function') renderList();
  if (typeof renderCalendar === 'function') renderCalendar();
}

function t(key) {
  const lang = getLang();
  return LANG[lang][key] || LANG['en'][key] || key;
}

// ── Apply translations to page ──────────────
function applyLang(lang) {
  const L = LANG[lang];

  // Elements with data-lang attribute
  document.querySelectorAll('[data-lang]').forEach(el => {
    const key = el.getAttribute('data-lang');
    if (L[key]) el.textContent = L[key];
  });

  // Status pills — In Stock / Running Low / Out of Stock
  document.querySelectorAll('.ing-status-pill, .ip-ok, .ip-low, .ip-miss').forEach(el => {
    const txt = el.textContent.trim();
    if (txt === 'In Stock'    || txt === '在庫あり')    el.textContent = L['in_stock'];
    if (txt === 'Running Low' || txt === '残りわずか')  el.textContent = L['running_low'];
    if (txt === 'Out of Stock'|| txt === '在庫なし')    el.textContent = L['out_of_stock'];
  });

  // Section headers with known text
  document.querySelectorAll('h2, h3, div, span, button, p').forEach(el => {
    if (el.children.length > 0) return; // skip parent elements
    const txt = el.textContent.trim();
    const map = {
      'Already have': 'already_have', '既に持っている': 'already_have',
      'Need to buy':  'need_to_buy',  '購入が必要':     'need_to_buy',
      'Ingredients':  'ingredients',  '食材':            'ingredients',
      'Instructions': 'instructions', '作り方':          'instructions',
      'Breakfast':    'breakfast',    '朝食':            'breakfast',
      'Lunch':        'lunch',        '昼食':            'lunch',
      'Dinner':       'dinner',       '夕食':            'dinner',
    };
    if (map[txt]) el.textContent = L[map[txt]] || txt;
  });

  // Buttons with known text
  const btnMap = {
    '+ Add':                        'add_btn',
    '追加':                          'add_btn',
    '🥦 Match My Fridge':           'match_fridge',
    '🥦 冷蔵庫と照合':               'match_fridge',
    '+ Add to Meal Plan':           'add_to_plan',
    '+ 食事プランに追加':             'add_to_plan',
    '🍳 I cooked this! — Update my fridge': 'cook_this',
    '🍳 作りました！— 冷蔵庫を更新':  'cook_this',
    'Cancel':                        'cancel_btn',
    'キャンセル':                     'cancel_btn',
    'Add to plan':                   'add_to_plan_btn',
    'プランに追加':                   'add_to_plan_btn',
  };
  document.querySelectorAll('button').forEach(btn => {
    const txt = btn.textContent.trim();
    if (btnMap[txt]) btn.textContent = L[btnMap[txt]] || txt;
  });

  // Placeholders via data-lang-ph attribute
  document.querySelectorAll('[data-lang-ph]').forEach(el => {
    const key = el.getAttribute('data-lang-ph');
    if (L[key]) el.setAttribute('placeholder', L[key]);
  });

  // Legacy placeholder map
  const phMap = {
    'Ingredient (e.g. Chicken)': 'ing_placeholder',
    '食材 (例: 鶏肉)':            'ing_placeholder',
  };
  document.querySelectorAll('input[placeholder]').forEach(inp => {
    const ph = inp.getAttribute('placeholder');
    if (phMap[ph]) inp.setAttribute('placeholder', L[phMap[ph]] || ph);
  });
}

// ── Update switcher dropdown ────────────────
function updateLangBtn(lang) {
  const sel = document.getElementById('lang-select');
  if (sel) sel.value = lang;
}

// ── Inject lang dropdown into nav ───────────
function injectLangBtn() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  // Don't add twice
  if (document.getElementById('lang-select-wrap')) return;

  // Create wrapper
  const wrap = document.createElement('div');
  wrap.id = 'lang-select-wrap';
  wrap.style.cssText = `
    position: relative;
    display: inline-flex;
    align-items: center;
    margin-left: .5rem;
  `;

  // Create select
  const sel = document.createElement('select');
  sel.id = 'lang-select';
  sel.style.cssText = `
    appearance: none;
    -webkit-appearance: none;
    background: #1C3A2B;
    color: #FBF7F0;
    border: 1px solid rgba(28,58,43,.3);
    padding: .42rem 2rem .42rem .75rem;
    border-radius: 2rem;
    font-size: .78rem;
    font-weight: 500;
    cursor: pointer;
    font-family: inherit;
    outline: none;
    transition: .2s;
  `;
  sel.onchange = () => setLang(sel.value);
  sel.onmouseover = () => sel.style.background = '#2d5a40';
  sel.onmouseout  = () => sel.style.background = '#1C3A2B';

  // Options
  const opts = [
    { value: 'en', label: '🇬🇧 English' },
    { value: 'jp', label: '🇯🇵 日本語' },
  ];
  opts.forEach(o => {
    const opt = document.createElement('option');
    opt.value = o.value;
    opt.textContent = o.label;
    if (o.value === getLang()) opt.selected = true;
    sel.appendChild(opt);
  });

  // Arrow icon
  const arrow = document.createElement('span');
  arrow.textContent = '▾';
  arrow.style.cssText = `
    position: absolute;
    right: .6rem;
    color: rgba(251,247,240,.8);
    font-size: .65rem;
    pointer-events: none;
  `;

  wrap.appendChild(sel);
  wrap.appendChild(arrow);

  // Insert before the user/login button
  const navBtn = nav.querySelector("#nav-user-btn") || nav.querySelector("#nav-login-btn") || nav.querySelector(".nav-btn") || nav.querySelector("button:last-of-type");
  if (navBtn) nav.insertBefore(wrap, navBtn);
  else nav.appendChild(wrap);
}

// ── Add data-lang attributes to nav links ───
function tagNavLinks() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  const links = nav.querySelectorAll('.nav-links a');
  const keys  = ['nav_home', 'nav_recipes', 'nav_mealplan', 'nav_shopping'];

  links.forEach((link, i) => {
    if (keys[i]) link.setAttribute('data-lang', keys[i]);
  });
}

// ── Tag headings based on page ──────────────
function tagPageElements() {
  const path = window.location.pathname;

  if (path.includes('home')) {
    tag('h1', 'home_hero_title');
    tagAll('.primary-btn',   'home_find');
    tagAll('.secondary-btn', 'home_explore');
  }

  if (path.includes('receipe')) {
    tagByText('🧺 My Fridge',       'recipes_fridge_title');
    tagByText('🔍 Find Any Recipe', 'recipes_search_title');
    tagAttr('#search-input', 'placeholder', 'recipes_search_ph');
    tagEl('.btn-dark',   'recipes_search_btn');
    tagEl('.btn-amber',  'recipes_match_btn');
  }

  if (path.includes('meal-plan')) {
    tag('h1',           'meal_title');
    tagEl('#btn-autogen', 'meal_autogen');
    tagEl('#stat-meals + .stat-label',  'meal_stat1');
    tagEl('#stat-fridge + .stat-label', 'meal_stat2');
  }

  if (path.includes('shopping')) {
    tag('h1',           'shop_title');
    tagEl('.toolbar h2', 'shop_your_list');
    tagEl('.btn-clear',  'shop_clear');
  }
}

// Helpers
function tag(selector, key)    { const el = document.querySelector(selector); if (el) el.setAttribute('data-lang', key); }
function tagAll(selector, key) { document.querySelectorAll(selector).forEach(el => el.setAttribute('data-lang', key)); }
function tagEl(selector, key)  { const el = document.querySelector(selector); if (el) el.setAttribute('data-lang', key); }
function tagAttr(sel, attr, key) {
  const el = document.querySelector(sel);
  if (!el) return;
  el.setAttribute('data-lang-attr', key);
  el.setAttribute('data-lang-attr-name', attr);
}

function tagByText(text, key) {
  document.querySelectorAll('h2, h3, div').forEach(el => {
    if (el.textContent.trim() === text) el.setAttribute('data-lang', key);
  });
}

// Apply placeholder translations
function applyAttrLang(lang) {
  const L = LANG[lang];
  document.querySelectorAll('[data-lang-attr]').forEach(el => {
    const key  = el.getAttribute('data-lang-attr');
    const attr = el.getAttribute('data-lang-attr-name');
    if (L[key]) el.setAttribute(attr, L[key]);
  });
}

// ── INIT ────────────────────────────────────
function initLang() {
  injectLangBtn();
  tagNavLinks();
  tagPageElements();
  const lang = getLang();
  applyLang(lang);
  applyAttrLang(lang);
}

// Auto init when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLang);
} else {
  initLang();
}
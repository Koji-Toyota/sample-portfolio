'use strict';

/* ============================================================
   Types (JSDoc)
   ============================================================ */
/**
 * @typedef {Object} Work
 * @property {number}   id
 * @property {string}   title
 * @property {string}   category
 * @property {string}   description
 * @property {string}   detail
 * @property {string[]} tech
 * @property {string}   image
 */

/* ============================================================
   Works Data
   ============================================================ */
/** @type {Work[]} */
const works = [
  {
    id: 1,
    title: 'AI チャットボット',
    category: '生成AI',
    description: 'LangChainとOpenAI APIを活用した業務効率化チャットボット',
    detail:
      'RAG（検索拡張生成）を実装し、社内ドキュメントへの質問応答を実現。LangChain + GPT-4 + Pineconeを組み合わせ、社内の技術文書・マニュアルを対象とした検索拡張生成（RAG）システムを構築。応答精度の向上とハルシネーション抑制を両立。',
    tech: ['LangChain', 'OpenAI API', 'Python', 'Pinecone'],
    image: 'images/sample01.png',
  },
  {
    id: 2,
    title: '画像分類システム',
    category: 'コンピュータビジョン',
    description: 'PyTorchを使った製品品質検査の自動化',
    detail:
      '製造ラインの製品画像をリアルタイムで解析し、不良品を自動検出するシステム。EfficientNetをベースに転移学習を適用し、少量のラベルデータから高精度な分類モデルを構築。検査工程の自動化により、検査時間を従来比70%削減。',
    tech: ['PyTorch', 'EfficientNet', 'OpenCV', 'FastAPI'],
    image: 'images/sample02.png',
  },
  {
    id: 3,
    title: '需要予測モデル',
    category: '機械学習',
    description: '時系列解析による在庫最適化ソリューション',
    detail:
      '小売業向けの需要予測システム。LightGBMとProphetを組み合わせたアンサンブルモデルにより、季節性・トレンド・外部要因を考慮した高精度な需要予測を実現。予測精度MAPEを従来の統計モデルから35%改善。',
    tech: ['Python', 'LightGBM', 'Prophet', 'Pandas'],
    image: 'images/sample01.png',
  },
  {
    id: 4,
    title: '音声認識アプリ',
    category: '音声AI',
    description: 'Whisperを活用した会議の自動議事録システム',
    detail:
      'OpenAI Whisperを用いた多話者対応の自動文字起こしシステム。話者分離（Speaker Diarization）を組み合わせ、会議参加者ごとの発言を自動で分離・記録。GPT-4による要約機能も実装し、会議終了後すぐに議事録を自動生成。',
    tech: ['Whisper', 'PyAnnote', 'GPT-4', 'Streamlit'],
    image: 'images/sample02.png',
  },
];

/* ============================================================
   Navigation: Scroll shadow (rAF throttled)
   ============================================================ */
const nav = document.getElementById('nav');
if (!nav) throw new Error('[Portfolio] #nav が見つかりません');
let rafPending = false;

/** スクロール位置に応じてナビ shadow を切り替える */
function updateNavShadow() {
  nav.classList.toggle('nav-scrolled', window.scrollY > 8);
  rafPending = false;
}

/** requestAnimationFrame でスロットルしてスクロールイベントを間引く */
function handleNavScroll() {
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(updateNavShadow);
  }
}

window.addEventListener('scroll', handleNavScroll, { passive: true });

/* ============================================================
   Navigation: Smooth scroll
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href?.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navHeight = nav.getBoundingClientRect().height;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
    closeMenu();
  });
});

/* ============================================================
   Navigation: Hamburger menu
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
if (!hamburger || !navMenu) throw new Error('[Portfolio] #hamburger または #nav-menu が見つかりません');

function openMenu() {
  hamburger.classList.add('is-open');
  navMenu.classList.add('is-open');
  hamburger.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
  hamburger.classList.remove('is-open');
  navMenu.classList.remove('is-open');
  hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', () => {
  if (hamburger.classList.contains('is-open')) {
    closeMenu();
  } else {
    openMenu();
  }
});

/* ============================================================
   Works: XSS-safe DOM helpers
   ============================================================ */
/**
 * textContent でバッジ要素を生成する（innerHTML を使わない）
 * @param {string} text
 * @param {string} [extraClass]
 * @returns {HTMLSpanElement}
 */
function createBadge(text, extraClass) {
  const span = document.createElement('span');
  span.className = extraClass ? `badge ${extraClass}` : 'badge';
  span.textContent = text;
  return span;
}

/**
 * innerHTML を使わず DOM API のみでカードを生成する（XSS対策）
 * @param {Work} work
 * @returns {HTMLElement}
 */
function createWorkCard(work) {
  const article = document.createElement('article');
  article.className = 'work-card fade-in';
  article.setAttribute('role', 'listitem');
  article.setAttribute('tabindex', '0');
  article.setAttribute('aria-label', `${work.title} - 詳細を見る`);

  const img = document.createElement('img');
  img.className = 'work-card__image';
  img.src = work.image;
  img.alt = `${work.title}のスクリーンショット`;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.onerror = () => {
    img.alt = '画像を読み込めませんでした';
    img.removeAttribute('src');
  };

  const body = document.createElement('div');
  body.className = 'work-card__body';

  const badge = createBadge(work.category, 'work-card__category');

  const title = document.createElement('h3');
  title.className = 'work-card__title';
  title.textContent = work.title;

  const desc = document.createElement('p');
  desc.className = 'work-card__description';
  desc.textContent = work.description;

  body.append(badge, title, desc);
  article.append(img, body);

  return article;
}

/**
 * カード一覧をグリッドコンテナに描画する
 * @param {Work[]} workList
 * @param {HTMLElement} container
 */
function renderWorks(workList, container) {
  workList.forEach((work, index) => {
    const card = createWorkCard(work);
    card.style.transitionDelay = `${index * 0.1}s`;
    card.addEventListener('click', () => openModal(work));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(work);
      }
    });
    container.appendChild(card);
  });
}

const worksGrid = document.getElementById('works-grid');
if (!worksGrid) throw new Error('[Portfolio] #works-grid が見つかりません');
renderWorks(works, worksGrid);

/* ============================================================
   IntersectionObserver: Fade-in
   ============================================================ */
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

// .work-card は .fade-in クラスを持つため、.fade-in のみを observe すれば十分
document.querySelectorAll('.fade-in').forEach((el) => fadeObserver.observe(el));

/* ============================================================
   Skills: Progress bar animation
   ============================================================ */
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.skills__bar-fill');
        if (fill) {
          const raw = fill.getAttribute('data-width');
          // data-width 属性が存在しない場合は何もしない
          if (raw === null) return;
          const width = parseInt(raw, 10);
          // 0〜100 の範囲外は無視する
          if (!Number.isNaN(width) && width >= 0 && width <= 100) {
            fill.style.width = `${width}%`;
          }
        }
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.skills__bar').forEach((bar) => barObserver.observe(bar));

/* ============================================================
   Modal
   ============================================================ */
const modal = document.getElementById('modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalDetail = document.getElementById('modal-detail');
const modalTech = document.getElementById('modal-tech');

if (
  !modal || !modalOverlay || !modalClose ||
  !modalImage || !modalCategory || !modalTitle ||
  !modalDetail || !modalTech
) {
  throw new Error('[Portfolio] モーダル関連の要素が見つかりません');
}

/** @type {Element|null} */
let previouslyFocused = null;

/**
 * モーダルの各要素に work データをセットする（XSS-safe）
 * @param {Work} work
 */
function populateModal(work) {
  modalImage.onerror = () => {
    modalImage.alt = '画像を読み込めませんでした';
    modalImage.removeAttribute('src');
  };
  modalImage.src = work.image;
  modalImage.alt = `${work.title}のスクリーンショット`;
  modalCategory.textContent = work.category;
  modalTitle.textContent = work.title;
  modalDetail.textContent = work.detail;

  while (modalTech.firstChild) {
    modalTech.removeChild(modalTech.firstChild);
  }
  work.tech.forEach((tech) => {
    const span = createBadge(tech);
    span.setAttribute('role', 'listitem');
    modalTech.appendChild(span);
  });
}

/**
 * モーダルを開きフォーカスを移す
 * @param {Work} work
 */
function openModal(work) {
  populateModal(work);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  previouslyFocused = document.activeElement;
  modalClose.focus();
}

/** モーダルを閉じ元のフォーカスを復元する */
function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (previouslyFocused) {
    previouslyFocused.focus();
    previouslyFocused = null;
  }
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);
// role="button" に tabindex="0" を付与しているため、キーボード操作でも閉じられるようにする
modalOverlay.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) {
    closeModal();
  }
});

modal.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const focusable = modal.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey) {
    if (document.activeElement === first) {
      e.preventDefault();
      last.focus();
    }
  } else {
    if (document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

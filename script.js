'use strict';

/* ============================================================
   Works Data
   ============================================================ */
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
   Navigation: Scroll shadow
   ============================================================ */
const nav = document.getElementById('nav');

function handleNavScroll() {
  if (window.scrollY > 8) {
    nav.classList.add('nav-scrolled');
  } else {
    nav.classList.remove('nav-scrolled');
  }
}

window.addEventListener('scroll', handleNavScroll, { passive: true });

/* ============================================================
   Navigation: Smooth scroll
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navHeight = nav.getBoundingClientRect().height;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });

    // モバイルメニューが開いていれば閉じる
    closeMenu();
  });
});

/* ============================================================
   Navigation: Hamburger menu
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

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
  const isOpen = hamburger.classList.contains('is-open');
  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
});

/* ============================================================
   Works: Render cards
   ============================================================ */
const worksGrid = document.getElementById('works-grid');

function renderWorks() {
  works.forEach((work, index) => {
    const card = document.createElement('article');
    card.className = 'work-card fade-in';
    card.setAttribute('role', 'listitem');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${work.title} - 詳細を見る`);
    card.style.transitionDelay = `${index * 0.1}s`;

    card.innerHTML = `
      <img
        class="work-card__image"
        src="${work.image}"
        alt="${work.title}のスクリーンショット"
        loading="lazy"
      >
      <div class="work-card__body">
        <span class="badge work-card__category">${work.category}</span>
        <h3 class="work-card__title">${work.title}</h3>
        <p class="work-card__description">${work.description}</p>
      </div>
    `;

    card.addEventListener('click', () => openModal(work));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(work);
      }
    });

    worksGrid.appendChild(card);
  });
}

renderWorks();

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
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  }
);

// 静的な .fade-in 要素
document.querySelectorAll('.fade-in').forEach((el) => {
  fadeObserver.observe(el);
});

// Works カードは renderWorks() 後に登録
document.querySelectorAll('.work-card').forEach((el) => {
  fadeObserver.observe(el);
});

/* ============================================================
   Skills: Progress bar animation
   ============================================================ */
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.skills__bar-fill');
        if (fill) {
          const width = fill.getAttribute('data-width');
          fill.style.width = width + '%';
        }
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.skills__bar').forEach((bar) => {
  barObserver.observe(bar);
});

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

let previouslyFocused = null;

function openModal(work) {
  // コンテンツをセット
  modalImage.src = work.image;
  modalImage.alt = `${work.title}のスクリーンショット`;
  modalCategory.textContent = work.category;
  modalTitle.textContent = work.title;
  modalDetail.textContent = work.detail;

  // テック badges
  modalTech.innerHTML = '';
  work.tech.forEach((tech) => {
    const span = document.createElement('span');
    span.className = 'badge';
    span.setAttribute('role', 'listitem');
    span.textContent = tech;
    modalTech.appendChild(span);
  });

  // 表示
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // フォーカス管理
  previouslyFocused = document.activeElement;
  modalClose.focus();
}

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

// ESC キーで閉じる
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) {
    closeModal();
  }
});

// モーダル内フォーカストラップ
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

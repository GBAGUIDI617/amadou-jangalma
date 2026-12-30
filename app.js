/**
 * AMADOU JANGALMA - Site éducatif
 * Fonctionnalités: filtres, recherche, favoris, modal de ressource, quiz.
 */

const STORAGE_KEY = 'aj_favorites';

const RESOURCES = [
  {
    id: 'p-maths-additions',
    type: 'Vidéo',
    level: 'Primaire',
    subject: 'Mathématiques',
    title: 'Les additions et soustractions',
    description: 'Apprends à additionner et soustraire avec des exemples simples et des méthodes faciles à retenir.',
    duration: '8 min',
    levelDetail: 'CP - CE1',
    url: 'https://www.lumni.fr/primaire/cp/mathematiques/les-additions',
    embed: null
  },
  {
    id: 'p-francais-lecture',
    type: 'Exercice',
    level: 'Primaire',
    subject: 'Français',
    title: 'Lire et comprendre un texte',
    description: 'Des exercices pour améliorer la lecture, comprendre une histoire et répondre à des questions.',
    duration: '10 questions',
    levelDetail: 'CE2 - CM1',
    url: 'https://www.lumni.fr/primaire/ce2/francais',
    embed: null
  },
  {
    id: 'p-sciences-vivant',
    type: 'Livre',
    level: 'Primaire',
    subject: 'Sciences',
    title: 'Découvrir le monde du vivant',
    description: 'Une fiche de découverte pour comprendre les plantes, les animaux et leur environnement.',
    duration: 'Fiche de lecture',
    levelDetail: 'CM1 - CM2',
    url: 'https://www.lumni.fr/primaire/sciences/sciences-et-technologie',
    embed: null
  },
  {
    id: 'c-maths-fractions',
    type: 'Vidéo',
    level: 'Collège',
    subject: 'Mathématiques',
    title: 'Comprendre les fractions',
    description: 'Une explication claire pour apprendre à lire, comparer et calculer avec les fractions.',
    duration: '12 min',
    levelDetail: '6e - 5e',
    url: 'https://www.lumni.fr/college/sixieme/mathematiques/les-fractions',
    embed: null
  },
  {
    id: 'c-anglais-present-simple',
    type: 'Exercice',
    level: 'Collège',
    subject: 'Anglais',
    title: 'Le présent simple en anglais',
    description: 'Entraîne-toi à former des phrases correctes au présent simple avec des exercices progressifs.',
    duration: '15 questions',
    levelDetail: '5e - 4e',
    url: 'https://www.lumni.fr/college/quatrieme/anglais',
    embed: null
  },
  {
    id: 'c-histoire-revolution',
    type: 'Livre',
    level: 'Collège',
    subject: 'Histoire-Géo',
    title: 'La Révolution française',
    description: 'Les dates, les personnages et les événements importants pour comprendre la Révolution de 1789.',
    duration: 'Fiche de révision',
    levelDetail: '4e',
    url: 'https://www.lumni.fr/college/quatrieme/histoire/la-revolution-francaise',
    embed: null
  },
  {
    id: 'c-maths-equations',
    type: 'Exercice',
    level: 'Collège',
    subject: 'Mathématiques',
    title: 'Résoudre des équations simples',
    description: 'Des exercices corrigés pour apprendre à résoudre des équations du premier degré étape par étape.',
    duration: '12 exercices',
    levelDetail: '3e',
    url: 'https://www.lumni.fr/college/troisieme/mathematiques',
    embed: null
  },
  {
    id: 'l-maths-fonctions',
    type: 'Vidéo',
    level: 'Lycée',
    subject: 'Mathématiques',
    title: 'Introduction aux fonctions',
    description: 'Comprendre ce qu\'est une fonction, comment lire un graphique et utiliser une expression.',
    duration: '14 min',
    levelDetail: 'Seconde',
    url: 'https://www.lumni.fr/lycee/seconde/mathematiques',
    embed: null
  },
  {
    id: 'l-francais-commentaire',
    type: 'Livre',
    level: 'Lycée',
    subject: 'Français',
    title: 'Méthode du commentaire de texte',
    description: 'Une méthode claire pour analyser un texte littéraire et construire un plan efficace.',
    duration: 'Méthode',
    levelDetail: 'Première',
    url: 'https://www.lumni.fr/lycee/premiere/francais',
    embed: null
  },
  {
    id: 'l-sciences-genetique',
    type: 'Vidéo',
    level: 'Lycée',
    subject: 'Sciences',
    title: 'Les bases de la génétique',
    description: 'Découvre l\'ADN, les gènes et la transmission des caractères héréditaires avec des explications visuelles.',
    duration: '15 min',
    levelDetail: 'Première',
    url: 'https://www.lumni.fr/lycee/premiere/svt',
    embed: null
  },
  {
    id: 'l-philo-dissertation',
    type: 'Exercice',
    level: 'Lycée',
    subject: 'Philosophie',
    title: 'S\'entraîner à la dissertation',
    description: 'Apprends à analyser un sujet, formuler une problématique et construire un plan solide.',
    duration: 'Sujets guidés',
    levelDetail: 'Terminale',
    url: 'https://www.lumni.fr/lycee/terminale/philosophie',
    embed: null
  },
  {
    id: 'l-hg-revisions-bac',
    type: 'Livre',
    level: 'Lycée',
    subject: 'Histoire-Géo',
    title: 'Réviser les repères du bac',
    description: 'Les notions, dates et cartes essentielles pour réviser l\'histoire-géographie en terminale.',
    duration: 'Fiches de révision',
    levelDetail: 'Terminale',
    url: 'https://www.lumni.fr/lycee/terminale/histoire-geographie',
    embed: null
  }
];

const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'Combien font 7 × 8 ?',
    options: ['54', '56', '58', '64'],
    answer: 1,
    explanation: '7 × 8 = 56.'
  },
  {
    id: 'q2',
    question: 'Quel est le verbe dans la phrase : « Le chat dort sur le canapé. » ?',
    options: ['chat', 'dort', 'canapé', 'sur'],
    answer: 1,
    explanation: 'Le verbe est « dort » (verbe dormir).'
  },
  {
    id: 'q3',
    question: 'La capitale du Sénégal est :',
    options: ['Abidjan', 'Bamako', 'Dakar', 'Conakry'],
    answer: 2,
    explanation: 'La capitale du Sénégal est Dakar.'
  }
];

const TYPE_CONFIG = {
  'Vidéo': {
    className: 'type-video',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    action: 'Regarder'
  },
  'Livre': {
    className: 'type-book',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12V2zm-2 16H6V4h2v8l2.5-1.5L13 12V4h3v14z"/></svg>',
    action: 'Lire'
  },
  'Exercice': {
    className: 'type-exercise',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
    action: 'Pratiquer'
  }
};

let favorites = loadFavorites();
let activeModalResourceId = null;
let lastFocusBeforeModal = null;

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // Ignore storage errors (private mode/quota)
  }
}

function isFavorite(id) {
  return favorites.includes(id);
}

function toggleFavorite(id) {
  if (isFavorite(id)) {
    favorites = favorites.filter((favId) => favId !== id);
  } else {
    favorites.push(id);
  }
  saveFavorites();
  renderResources();
}

function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getFilters() {
  return {
    search: document.getElementById('searchInput').value,
    level: document.getElementById('levelFilter').value,
    subject: document.getElementById('subjectFilter').value,
    type: document.getElementById('typeFilter').value,
    favoritesOnly: document.getElementById('favoritesOnly').checked
  };
}

function getFilteredResources() {
  const filters = getFilters();
  const query = normalizeText(filters.search);

  return RESOURCES.filter((item) => {
    const matchesLevel = filters.level === 'all' || item.level === filters.level;
    const matchesSubject = filters.subject === 'all' || item.subject === filters.subject;
    const matchesType = filters.type === 'all' || item.type === filters.type;
    const matchesFavorite = !filters.favoritesOnly || isFavorite(item.id);

    const haystack = normalizeText([
      item.title,
      item.description,
      item.subject,
      item.level,
      item.type,
      item.levelDetail
    ].join(' '));
    const matchesSearch = !query || haystack.includes(query);

    return matchesLevel && matchesSubject && matchesType && matchesFavorite && matchesSearch;
  });
}

function getResourceById(id) {
  return RESOURCES.find((item) => item.id === id) || null;
}

function buildResourceCard(resource) {
  const config = TYPE_CONFIG[resource.type] || TYPE_CONFIG['Vidéo'];
  const fav = isFavorite(resource.id);
  const safeId = escapeHtml(resource.id);
  const safeTitle = escapeHtml(resource.title);
  const safeDescription = escapeHtml(resource.description);
  const safeSubject = escapeHtml(resource.subject);
  const safeLevel = escapeHtml(resource.level);
  const safeType = escapeHtml(resource.type);
  const safeMeta = escapeHtml(resource.levelDetail + ' • ' + resource.duration);
  const safeUrl = escapeHtml(resource.url);

  return `
    <article class="resource-card">
      <div class="resource-card-top">
        <span class="type-badge ${config.className}">
          ${config.icon}
          <span>${safeType}</span>
        </span>
        <button
          type="button"
          class="fav-btn ${fav ? 'is-active' : ''}"
          data-fav-id="${safeId}"
          aria-label="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
          aria-pressed="${fav ? 'true' : 'false'}"
          title="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="${fav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M12 21s-7-4.35-7-10.2A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7 3.2C19 16.65 12 21 12 21z"/>
          </svg>
        </button>
      </div>

      <div class="resource-card-body">
        <div class="resource-meta-row">
          <span class="subject-pill">${safeSubject}</span>
          <span class="level-pill">${safeLevel}</span>
        </div>
        <h3 class="resource-title">${safeTitle}</h3>
        <p class="resource-desc">${safeDescription}</p>
      </div>

      <div class="resource-card-footer">
        <p class="resource-info">${safeMeta}</p>
        <div class="resource-actions">
          <button type="button" class="btn-card-secondary" data-open-resource="${safeId}">Aperçu</button>
          <a class="btn-card-primary" href="${safeUrl}" target="_blank" rel="noopener noreferrer">
            <span>${config.action}</span>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderResources() {
  const grid = document.getElementById('resourcesGrid');
  const emptyState = document.getElementById('emptyState');
  const resultsCount = document.getElementById('resultsCount');
  const filtered = getFilteredResources();

  grid.innerHTML = filtered.map(buildResourceCard).join('');

  const count = filtered.length;
  resultsCount.textContent = count + (count > 1 ? ' ressources' : ' ressource');
  emptyState.hidden = count !== 0;
  grid.hidden = count === 0;
}

function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('levelFilter').value = 'all';
  document.getElementById('subjectFilter').value = 'all';
  document.getElementById('typeFilter').value = 'all';
  document.getElementById('favoritesOnly').checked = false;
  renderResources();
}

function scrollToResources() {
  const section = document.getElementById('ressources');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function applyQuickFilter({ level, type, subject, search, favoritesOnly }) {
  if (typeof level === 'string') document.getElementById('levelFilter').value = level;
  if (typeof type === 'string') document.getElementById('typeFilter').value = type;
  if (typeof subject === 'string') document.getElementById('subjectFilter').value = subject;
  if (typeof search === 'string') document.getElementById('searchInput').value = search;
  if (typeof favoritesOnly === 'boolean') document.getElementById('favoritesOnly').checked = favoritesOnly;
  renderResources();
  scrollToResources();
}

/* ---------------- Modal ---------------- */
function openResourceModal(resourceId) {
  const resource = getResourceById(resourceId);
  if (!resource) return;

  const modal = document.getElementById('resourceModal');
  const modalType = document.getElementById('modalType');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalDescription = document.getElementById('modalDescription');
  const modalOpenLink = document.getElementById('modalOpenLink');
  const modalMedia = document.getElementById('modalMedia');

  const config = TYPE_CONFIG[resource.type] || TYPE_CONFIG['Vidéo'];

  modalType.innerHTML = `${config.icon}<span>${escapeHtml(resource.type)}</span>`;
  modalType.className = `modal-type ${config.className}`;
  modalTitle.textContent = resource.title;
  modalDescription.textContent = resource.description;
  modalOpenLink.href = resource.url;
  modalOpenLink.innerHTML = `<span>${config.action} la ressource</span>
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;

  modalMeta.innerHTML = `
    <span class="modal-meta-pill">${escapeHtml(resource.level)}</span>
    <span class="modal-meta-pill">${escapeHtml(resource.subject)}</span>
    <span class="modal-meta-pill">${escapeHtml(resource.levelDetail)}</span>
    <span class="modal-meta-pill">${escapeHtml(resource.duration)}</span>
  `;

  // Media preview (YouTube embed when available)
  if (resource.embed && resource.embed.provider === 'youtube') {
    const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(resource.embed.id)}`;
    modalMedia.hidden = false;
    modalMedia.innerHTML = `
      <div class="video-embed">
        <iframe
          src="${embedUrl}"
          title="${escapeHtml(resource.title)}"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>
      </div>
    `;
  } else {
    modalMedia.hidden = false;
    modalMedia.innerHTML = `
      <div class="modal-preview ${config.className}">
        <div class="modal-preview-icon">${config.icon}</div>
        <div>
          <p class="modal-preview-title">${escapeHtml(resource.title)}</p>
          <p class="modal-preview-text">Clique sur « Ouvrir la ressource » pour accéder au contenu sur le site source.</p>
        </div>
      </div>
    `;
  }

  activeModalResourceId = resource.id;
  lastFocusBeforeModal = document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  // Focus close button
  window.requestAnimationFrame(() => {
    const closeBtn = document.getElementById('modalClose');
    if (closeBtn) closeBtn.focus();
  });
}

function closeResourceModal() {
  const modal = document.getElementById('resourceModal');
  if (!modal.classList.contains('is-open')) return;

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');

  // Stop any playing iframe
  const modalMedia = document.getElementById('modalMedia');
  modalMedia.innerHTML = '';
  modalMedia.hidden = true;

  activeModalResourceId = null;

  if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === 'function') {
    lastFocusBeforeModal.focus();
  }
}

function setupModal() {
  const modal = document.getElementById('resourceModal');
  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('modalClose');
  const closeBtn2 = document.getElementById('modalCloseBtn');

  backdrop.addEventListener('click', closeResourceModal);
  closeBtn.addEventListener('click', closeResourceModal);
  closeBtn2.addEventListener('click', closeResourceModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeResourceModal();
    }
  });
}

/* ---------------- Quiz ---------------- */
function renderQuiz() {
  const container = document.getElementById('quizQuestions');
  const progress = document.getElementById('quizProgress');
  progress.textContent = QUIZ_QUESTIONS.length + ' questions';

  container.innerHTML = QUIZ_QUESTIONS.map((q, index) => {
    const optionsHtml = q.options.map((option, optionIndex) => `
      <label class="quiz-option" for="${q.id}_${optionIndex}">
        <input type="radio" name="${q.id}" id="${q.id}_${optionIndex}" value="${optionIndex}">
        <span class="quiz-option-marker" aria-hidden="true"></span>
        <span class="quiz-option-text">${escapeHtml(option)}</span>
      </label>
    `).join('');

    return `
      <fieldset class="quiz-question" data-question-id="${q.id}">
        <legend class="quiz-question-title">
          <span class="quiz-question-num">${index + 1}</span>
          <span>${escapeHtml(q.question)}</span>
        </legend>
        <div class="quiz-options">
          ${optionsHtml}
        </div>
        <p class="quiz-feedback" id="feedback_${q.id}" aria-live="polite"></p>
      </fieldset>
    `;
  }).join('');
}

function checkQuiz() {
  let score = 0;
  let answered = 0;

  QUIZ_QUESTIONS.forEach((q) => {
    const selected = document.querySelector(`input[name="${q.id}"]:checked`);
    const feedback = document.getElementById(`feedback_${q.id}`);
    const fieldset = document.querySelector(`[data-question-id="${q.id}"]`);

    fieldset.classList.remove('is-correct', 'is-wrong', 'is-unanswered');

    if (!selected) {
      feedback.textContent = 'Choisis une réponse.';
      feedback.className = 'quiz-feedback is-unanswered';
      fieldset.classList.add('is-unanswered');
      return;
    }

    answered += 1;
    const value = Number(selected.value);
    if (value === q.answer) {
      score += 1;
      feedback.textContent = 'Bonne réponse ! ' + q.explanation;
      feedback.className = 'quiz-feedback is-correct';
      fieldset.classList.add('is-correct');
    } else {
      feedback.textContent = 'Pas tout à fait. ' + q.explanation;
      feedback.className = 'quiz-feedback is-wrong';
      fieldset.classList.add('is-wrong');
    }
  });

  const result = document.getElementById('quizResult');
  const total = QUIZ_QUESTIONS.length;

  if (answered < total) {
    result.className = 'quiz-result is-warning';
    result.textContent = `Tu as répondu à ${answered}/${total} question(s). Termine le quiz pour voir ton score.`;
    return;
  }

  let message = '';
  if (score === total) {
    message = 'Excellent travail ! Tu as tout juste.';
  } else if (score >= Math.ceil(total / 2)) {
    message = 'Bien joué ! Continue à t\'entraîner.';
  } else {
    message = 'Courage ! Révise encore un peu et réessaie.';
  }

  result.className = score === total ? 'quiz-result is-success' : 'quiz-result is-info';
  result.textContent = `Score : ${score}/${total}. ${message}`;
}

function resetQuiz() {
  document.querySelectorAll('#quizQuestions input[type="radio"]').forEach((input) => {
    input.checked = false;
  });
  document.querySelectorAll('.quiz-feedback').forEach((el) => {
    el.textContent = '';
    el.className = 'quiz-feedback';
  });
  document.querySelectorAll('.quiz-question').forEach((el) => {
    el.classList.remove('is-correct', 'is-wrong', 'is-unanswered');
  });
  const result = document.getElementById('quizResult');
  result.textContent = '';
  result.className = 'quiz-result';
}

/* ---------------- Menu ---------------- */
function setupMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Ouvrir le menu');
  };

  const openMenu = () => {
    nav.classList.add('is-open');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fermer le menu');
  };

  toggle.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  nav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('is-open')) return;
    const target = event.target;
    if (target instanceof Node && !nav.contains(target) && !toggle.contains(target)) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 920) {
      closeMenu();
    }
  });
}

/* ---------------- Filters / actions ---------------- */
function setupFilters() {
  document.getElementById('searchInput').addEventListener('input', renderResources);
  document.getElementById('levelFilter').addEventListener('change', renderResources);
  document.getElementById('subjectFilter').addEventListener('change', renderResources);
  document.getElementById('typeFilter').addEventListener('change', renderResources);
  document.getElementById('favoritesOnly').addEventListener('change', renderResources);
  document.getElementById('resetFilters').addEventListener('click', resetFilters);
  document.getElementById('emptyReset').addEventListener('click', resetFilters);
}

function setupQuickActions() {
  document.querySelectorAll('[data-level-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const level = button.getAttribute('data-level-filter');
      applyQuickFilter({ level, type: 'all', subject: 'all', search: '', favoritesOnly: false });
    });
  });

  document.querySelectorAll('[data-quick-type]').forEach((button) => {
    button.addEventListener('click', () => {
      const type = button.getAttribute('data-quick-type');
      applyQuickFilter({ level: 'all', type, subject: 'all', search: '', favoritesOnly: false });
    });
  });

  document.querySelectorAll('[data-footer-level]').forEach((button) => {
    button.addEventListener('click', () => {
      const level = button.getAttribute('data-footer-level');
      applyQuickFilter({ level, type: 'all', subject: 'all', search: '', favoritesOnly: false });
    });
  });

  document.querySelectorAll('[data-footer-type]').forEach((button) => {
    button.addEventListener('click', () => {
      const type = button.getAttribute('data-footer-type');
      applyQuickFilter({ level: 'all', type, subject: 'all', search: '', favoritesOnly: false });
    });
  });
}

function setupResourceGridEvents() {
  const grid = document.getElementById('resourcesGrid');

  grid.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const favBtn = target.closest('[data-fav-id]');
    if (favBtn) {
      const id = favBtn.getAttribute('data-fav-id');
      if (id) toggleFavorite(id);
      return;
    }

    const openBtn = target.closest('[data-open-resource]');
    if (openBtn) {
      const id = openBtn.getAttribute('data-open-resource');
      if (id) openResourceModal(id);
    }
  });
}

function setupQuiz() {
  renderQuiz();
  document.getElementById('checkQuizBtn').addEventListener('click', checkQuiz);
  document.getElementById('resetQuizBtn').addEventListener('click', resetQuiz);
}

function setCurrentYear() {
  const el = document.getElementById('currentYear');
  if (el) el.textContent = String(new Date().getFullYear());
}

function setResourceStats() {
  const el = document.getElementById('statResources');
  if (el) el.textContent = String(RESOURCES.length);
}

function setupHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

document.addEventListener('DOMContentLoaded', () => {
  setCurrentYear();
  setResourceStats();
  setupHeaderScroll();
  setupMenu();
  setupFilters();
  setupQuickActions();
  setupResourceGridEvents();
  setupModal();
  setupQuiz();
  renderResources();
});

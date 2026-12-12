(function () {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  let isHidden = false;

  function hidePreloader() {
    if (!isHidden) {
      preloader.classList.add('loaded');
      isHidden = true;
    }
  }

  function showPreloader() {
    preloader.classList.remove('loaded');
    isHidden = false;
  }

  // 1. Immediate check: Page is ALREADY ready (happens on fast loads or cached pages)
  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    hidePreloader();
  }

  // 2. Standard load fallback (triggers once all images/stylesheets finish)
  window.addEventListener('load', hidePreloader);

  // 3. DOM ready fallback (triggers even if images take too long to load)
  document.addEventListener('DOMContentLoaded', () => {
    // Hide after 800ms max if DOM is ready, don't wait forever for slow third-party scripts
    setTimeout(hidePreloader, 800);
  });

  // 4. Hard safety fallback: Always hide after 3 seconds no matter what
  setTimeout(hidePreloader, 1000);

  // 5. Back/Forward cache fix (BF Cache)
  window.addEventListener('pageshow', (event) => {
    // If loaded from back/forward cache, immediately remove preloader
    if (event.persisted) {
      hidePreloader();
    }
  });

  // 6. Handle link clicks to show loader on page exit
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    const target = link.getAttribute('target');

    const isInternal =
      href &&
      !href.startsWith('#') &&
      !href.startsWith('javascript:') &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:') &&
      target !== '_blank' &&
      link.origin === window.location.origin;

    if (isInternal) {
      showPreloader();
      // Safety net: If navigation fails or takes long, hide it again after 4 seconds
      setTimeout(hidePreloader, 1000);
    }
  });
})();

// ==================== SIDEBAR NAVIGATION CONTROLS ====================
function openSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar && overlay) {
    sidebar.classList.add('active');
    sidebar.style.left = '0px';
    overlay.classList.add('active');
    overlay.style.display = 'block';
  }
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar && overlay) {
    sidebar.classList.remove('active');
    sidebar.style.left = '-260px';
    overlay.classList.remove('active');
    overlay.style.display = 'none';
  }
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    const isActive = sidebar.classList.contains('active') || sidebar.style.left === '0px';
    if (isActive) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }
}

// Event Delegation for Sidebar Controls (works dynamically with React mounts)
document.addEventListener('click', function (e) {
  if (e.target.closest('#menuToggleBtn')) {
    openSidebar();
  } else if (e.target.closest('#closeSidebarBtn') || e.target.closest('#sidebarOverlay')) {
    closeSidebar();
  }
});

// ==================== MODAL CONTROLS ====================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
}

function switchModal(closeId, openId) {
  closeModal(closeId);
  openModal(openId);
}

// ==================== HERO SLIDER CONTROLS ====================
let currentSlide = 0;
let slideInterval = null;

function setSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slider-dots .dot');
  if (!slides.length) return;

  currentSlide = index;
  slides.forEach((slide) => slide.classList.remove('active'));
  dots.forEach((dot) => dot.classList.remove('active'));

  if (slides[currentSlide]) slides[currentSlide].classList.add('active');
  if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

function nextSlide() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  currentSlide = (currentSlide + 1) % slides.length;
  setSlide(currentSlide);
}

function startAutoPlay() {
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 0 && !slideInterval) {
    slideInterval = setInterval(nextSlide, 4000);
  }
}

function stopAutoPlay() {
  if (slideInterval) {
    clearInterval(slideInterval);
    slideInterval = null;
  }
}

// Delegate mouse events for hero container dynamically
document.addEventListener('mouseover', function (e) {
  if (e.target.closest('#heroContainer')) {
    stopAutoPlay();
  }
});

document.addEventListener('mouseout', function (e) {
  if (e.target.closest('#heroContainer')) {
    startAutoPlay();
  }
});

// Optional: Observe DOM mutations to start auto-play when React renders the hero container
const observer = new MutationObserver(function () {
  const heroContainer = document.getElementById('heroContainer');
  if (heroContainer && !slideInterval) {
    startAutoPlay();
  }
});

if (document.body) {
  observer.observe(document.body, { childList: true, subtree: true });
} else {
  document.addEventListener('DOMContentLoaded', function () {
    observer.observe(document.body, { childList: true, subtree: true });
  });
}

// Expose functions globally to window so React elements can invoke them if needed
window.openSidebar = openSidebar;
window.closeSidebar = closeSidebar;
window.toggleSidebar = toggleSidebar;
window.openModal = openModal;
window.closeModal = closeModal;
window.switchModal = switchModal;
window.setSlide = setSlide;
// ============================================
// TEMPO — Homepage Interactions
// ============================================
 
document.addEventListener('DOMContentLoaded', function () {
 
  /* ---------- Sticky header shadow on scroll ---------- */
  const header = document.getElementById('site-header');
  function handleHeaderScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();
 
  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
 
  navToggle.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
 
  // Close mobile nav when a link is clicked
  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
 
  /* ---------- Scroll-reveal for cards & feature items ---------- */
  const revealTargets = document.querySelectorAll('.reveal, .feature-item');
 
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
 
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // Fallback: just show everything
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }
 
  /* ---------- Animated split-timer stat counters ---------- */
  const statValues = document.querySelectorAll('.stat-value');
 
  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffixEl = el.querySelector('small');
    const suffixHTML = suffixEl ? suffixEl.outerHTML : '';
    const duration = 1200;
    const start = performance.now();
 
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(target * eased);
      el.innerHTML = current + suffixHTML;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }
 
  if ('IntersectionObserver' in window && statValues.length) {
    const statObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
 
    statValues.forEach(function (el) { statObserver.observe(el); });
  }
 
  /* ---------- Newsletter signup validation ---------- */
  const signupForm = document.getElementById('signup-form');
  const emailInput = document.getElementById('signup-email');
  const formMsg = document.getElementById('form-msg');
 
  function isValidEmail(value) {
    // simple, practical email pattern
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
 
  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const value = emailInput.value.trim();
 
    if (!isValidEmail(value)) {
      emailInput.classList.add('input-error');
      formMsg.textContent = 'Please enter a valid email address.';
      return;
    }
 
    emailInput.classList.remove('input-error');
    formMsg.textContent = 'You\u2019re in \u2014 check your inbox for 10% off.';
    signupForm.reset();
  });
 
  emailInput.addEventListener('input', function () {
    emailInput.classList.remove('input-error');
    formMsg.textContent = '';
  });
 
});
 
// ============================================
// TEMPO — Homepage Interactions
// ============================================
 
document.addEventListener('DOMContentLoaded', function () {
 
  /* ---------- Sticky header shadow on scroll ---------- */
  const header = document.getElementById('site-header');
  function handleHeaderScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();
 
  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
 
  navToggle.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
 
  // Close mobile nav when a link is clicked
  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
 
  /* ---------- Scroll-reveal for cards & feature items ---------- */
  const revealTargets = document.querySelectorAll('.reveal, .feature-item');
 
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
 
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // Fallback: just show everything
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }
 
  /* ---------- Animated split-timer stat counters ---------- */
  const statValues = document.querySelectorAll('.stat-value');
 
  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffixEl = el.querySelector('small');
    const suffixHTML = suffixEl ? suffixEl.outerHTML : '';
    const duration = 1200;
    const start = performance.now();
 
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(target * eased);
      el.innerHTML = current + suffixHTML;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }
 
  if ('IntersectionObserver' in window && statValues.length) {
    const statObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
 
    statValues.forEach(function (el) { statObserver.observe(el); });
  }
 
  /* ---------- Newsletter signup validation ---------- */
  const signupForm = document.getElementById('signup-form');
  const emailInput = document.getElementById('signup-email');
  const formMsg = document.getElementById('form-msg');
 
  function isValidEmail(value) {
    // simple, practical email pattern
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
 
  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const value = emailInput.value.trim();
 
    if (!isValidEmail(value)) {
      emailInput.classList.add('input-error');
      formMsg.textContent = 'Please enter a valid email address.';
      return;
    }
 
    emailInput.classList.remove('input-error');
    formMsg.textContent = 'You\u2019re in \u2014 check your inbox for 10% off.';
    signupForm.reset();
  });
 
  emailInput.addEventListener('input', function () {
    emailInput.classList.remove('input-error');
    formMsg.textContent = '';
  });
 
  /* ---------- Shop page: category filtering ---------- */
  const filterBar = document.querySelector('.filter-bar');
  const productCards = document.querySelectorAll('#product-grid .product-card');
  const resultsCount = document.getElementById('results-count');
  const noResults = document.getElementById('no-results');
 
  if (filterBar && productCards.length) {
    filterBar.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
 
      filterBar.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
 
      const filter = btn.getAttribute('data-filter');
      let visibleCount = 0;
 
      productCards.forEach(function (card) {
        const matches = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !matches;
        if (matches) visibleCount++;
      });
 
      if (resultsCount) {
        resultsCount.textContent = 'Showing ' + visibleCount + ' of ' + productCards.length + ' shoes';
      }
      if (noResults) {
        noResults.hidden = visibleCount !== 0;
      }
    });
  }
 
  /* ---------- Shop page: quick-add toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;
 
  document.querySelectorAll('.btn-add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const name = btn.getAttribute('data-product') || 'Item';
      if (!toast) return;
 
      toast.textContent = name + ' added to your bag.';
      toast.classList.add('is-visible');
 
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toast.classList.remove('is-visible');
      }, 2400);
    });
  });
 
});
 
// ============================================
// TEMPO — Homepage Interactions
// ============================================
 
document.addEventListener('DOMContentLoaded', function () {
 
  /* ---------- Sticky header shadow on scroll ---------- */
  const header = document.getElementById('site-header');
  function handleHeaderScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();
 
  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
 
  navToggle.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
 
  // Close mobile nav when a link is clicked
  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
 
  /* ---------- Scroll-reveal for cards & feature items ---------- */
  const revealTargets = document.querySelectorAll('.reveal, .feature-item');
 
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
 
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // Fallback: just show everything
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }
 
  /* ---------- Animated split-timer stat counters ---------- */
  const statValues = document.querySelectorAll('.stat-value');
 
  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffixEl = el.querySelector('small');
    const suffixHTML = suffixEl ? suffixEl.outerHTML : '';
    const duration = 1200;
    const start = performance.now();
 
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(target * eased);
      el.innerHTML = current + suffixHTML;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }
 
  if ('IntersectionObserver' in window && statValues.length) {
    const statObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
 
    statValues.forEach(function (el) { statObserver.observe(el); });
  }
 
  /* ---------- Newsletter signup validation ---------- */
  const signupForm = document.getElementById('signup-form');
  const emailInput = document.getElementById('signup-email');
  const formMsg = document.getElementById('form-msg');
 
  function isValidEmail(value) {
    // simple, practical email pattern
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
 
  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const value = emailInput.value.trim();
 
    if (!isValidEmail(value)) {
      emailInput.classList.add('input-error');
      formMsg.textContent = 'Please enter a valid email address.';
      return;
    }
 
    emailInput.classList.remove('input-error');
    formMsg.textContent = 'You\u2019re in \u2014 check your inbox for 10% off.';
    signupForm.reset();
  });
 
  emailInput.addEventListener('input', function () {
    emailInput.classList.remove('input-error');
    formMsg.textContent = '';
  });
 
  /* ---------- Shop page: category filtering ---------- */
  const filterBar = document.querySelector('.filter-bar');
  const productCards = document.querySelectorAll('#product-grid .product-card');
  const resultsCount = document.getElementById('results-count');
  const noResults = document.getElementById('no-results');
 
  if (filterBar && productCards.length) {
    filterBar.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
 
      filterBar.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
 
      const filter = btn.getAttribute('data-filter');
      let visibleCount = 0;
 
      productCards.forEach(function (card) {
        const matches = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !matches;
        if (matches) visibleCount++;
      });
 
      if (resultsCount) {
        resultsCount.textContent = 'Showing ' + visibleCount + ' of ' + productCards.length + ' shoes';
      }
      if (noResults) {
        noResults.hidden = visibleCount !== 0;
      }
    });
  }
 
  /* ---------- Shop page: quick-add toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;
 
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }
 
  document.querySelectorAll('.btn-add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const name = btn.getAttribute('data-product') || 'Item';
      showToast(name + ' added to your bag.');
    });
  });
 
  /* ---------- Product page: gallery view switcher ---------- */
  const galleryThumbs = document.querySelectorAll('.gallery-thumb');
  const galleryMainImg = document.getElementById('gallery-main-img');
 
  if (galleryThumbs.length && galleryMainImg) {
    galleryThumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        galleryThumbs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        thumb.classList.add('is-active');
        thumb.setAttribute('aria-selected', 'true');
 
        galleryMainImg.classList.remove('is-flipped', 'is-zoomed');
        const view = thumb.getAttribute('data-view');
        if (view === 'flipped') galleryMainImg.classList.add('is-flipped');
        if (view === 'zoomed') galleryMainImg.classList.add('is-zoomed');
      });
    });
  }
 
  /* ---------- Product page: size selector ---------- */
  const sizeBtns = document.querySelectorAll('.size-btn');
  const sizeMsg = document.getElementById('size-msg');
  let selectedSize = null;
 
  sizeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      sizeBtns.forEach(function (b) { b.classList.remove('is-selected'); });
      btn.classList.add('is-selected');
      selectedSize = btn.getAttribute('data-size');
      if (sizeMsg) sizeMsg.textContent = '';
    });
  });
 
  /* ---------- Product page: add to bag (requires size) ---------- */
  const addToBagBtn = document.getElementById('add-to-bag-btn');
  if (addToBagBtn) {
    addToBagBtn.addEventListener('click', function () {
      if (!selectedSize) {
        if (sizeMsg) sizeMsg.textContent = 'Please select a size before adding to bag.';
        return;
      }
      const name = addToBagBtn.getAttribute('data-product') || 'Item';
      showToast(name + ' (US ' + selectedSize + ') added to your bag.');
    });
  }
 
  /* ---------- Product page: info tabs ---------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
 
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-tab');
 
      tabBtns.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
 
      tabPanels.forEach(function (panel) {
        panel.hidden = panel.id !== 'tab-' + targetId;
        panel.classList.toggle('is-active', panel.id === 'tab-' + targetId);
      });
    });
  });
 
});
 
// ============================================
// TEMPO — Homepage Interactions
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Sticky header shadow on scroll ---------- */
  const header = document.getElementById('site-header');
  function handleHeaderScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  navToggle.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close mobile nav when a link is clicked
  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Scroll-reveal for cards & feature items ---------- */
  const revealTargets = document.querySelectorAll('.reveal, .feature-item');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // Fallback: just show everything
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Animated split-timer stat counters ---------- */
  const statValues = document.querySelectorAll('.stat-value');

  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffixEl = el.querySelector('small');
    const suffixHTML = suffixEl ? suffixEl.outerHTML : '';
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(target * eased);
      el.innerHTML = current + suffixHTML;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window && statValues.length) {
    const statObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    statValues.forEach(function (el) { statObserver.observe(el); });
  }

  /* ---------- Newsletter signup validation ---------- */
  const signupForm = document.getElementById('signup-form');
  const emailInput = document.getElementById('signup-email');
  const formMsg = document.getElementById('form-msg');

  function isValidEmail(value) {
    // simple, practical email pattern
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (signupForm && emailInput) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const value = emailInput.value.trim();

      if (!isValidEmail(value)) {
        emailInput.classList.add('input-error');
        if (formMsg) formMsg.textContent = 'Please enter a valid email address.';
        return;
      }

      emailInput.classList.remove('input-error');
      if (formMsg) formMsg.textContent = 'You\u2019re in \u2014 check your inbox for 10% off.';
      signupForm.reset();
    });

    emailInput.addEventListener('input', function () {
      emailInput.classList.remove('input-error');
      if (formMsg) formMsg.textContent = '';
    });
  }

  /* ---------- Shop page: category filtering ---------- */
  const filterBar = document.querySelector('.filter-bar');
  const productCards = document.querySelectorAll('#product-grid .product-card');
  const resultsCount = document.getElementById('results-count');
  const noResults = document.getElementById('no-results');

  if (filterBar && productCards.length) {
    filterBar.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;

      filterBar.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');

      const filter = btn.getAttribute('data-filter');
      let visibleCount = 0;

      productCards.forEach(function (card) {
        const matches = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !matches;
        if (matches) visibleCount++;
      });

      if (resultsCount) {
        resultsCount.textContent = 'Showing ' + visibleCount + ' of ' + productCards.length + ' shoes';
      }
      if (noResults) {
        noResults.hidden = visibleCount !== 0;
      }
    });
  }

  /* ---------- Shop page: quick-add toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  document.querySelectorAll('.btn-add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const name = btn.getAttribute('data-product') || 'Item';
      showToast(name + ' added to your bag.');
    });
  });

  /* ---------- Product page: gallery view switcher ---------- */
  const galleryThumbs = document.querySelectorAll('.gallery-thumb');
  const galleryMainImg = document.getElementById('gallery-main-img');

  if (galleryThumbs.length && galleryMainImg) {
    galleryThumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        galleryThumbs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        thumb.classList.add('is-active');
        thumb.setAttribute('aria-selected', 'true');

        galleryMainImg.classList.remove('is-flipped', 'is-zoomed');
        const view = thumb.getAttribute('data-view');
        if (view === 'flipped') galleryMainImg.classList.add('is-flipped');
        if (view === 'zoomed') galleryMainImg.classList.add('is-zoomed');
      });
    });
  }

  /* ---------- Product page: size selector ---------- */
  const sizeBtns = document.querySelectorAll('.size-btn');
  const sizeMsg = document.getElementById('size-msg');
  let selectedSize = null;

  sizeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      sizeBtns.forEach(function (b) { b.classList.remove('is-selected'); });
      btn.classList.add('is-selected');
      selectedSize = btn.getAttribute('data-size');
      if (sizeMsg) sizeMsg.textContent = '';
    });
  });

  /* ---------- Product page: add to bag (requires size) ---------- */
  const addToBagBtn = document.getElementById('add-to-bag-btn');
  if (addToBagBtn) {
    addToBagBtn.addEventListener('click', function () {
      if (!selectedSize) {
        if (sizeMsg) sizeMsg.textContent = 'Please select a size before adding to bag.';
        return;
      }
      const name = addToBagBtn.getAttribute('data-product') || 'Item';
      showToast(name + ' (US ' + selectedSize + ') added to your bag.');
    });
  }

  /* ---------- Product page: info tabs ---------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-tab');

      tabBtns.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      tabPanels.forEach(function (panel) {
        panel.hidden = panel.id !== 'tab-' + targetId;
        panel.classList.toggle('is-active', panel.id === 'tab-' + targetId);
      });
    });
  });

  /* ---------- Contact page: real-time form validation ---------- */
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    const nameInput = document.getElementById('full-name');
    const emailField = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const messageCount = document.getElementById('message-count');
    const formStatus = document.getElementById('form-status');

    // Each validator returns '' (valid) or an error message string.
    const validators = {
      'full-name': function (value) {
        const v = value.trim();
        if (!v) return 'Full name is required.';
        if (v.length < 3) return 'Name must be at least 3 characters.';
        if (v.length > 60) return 'Name must be under 60 characters.';
        if (!/^[A-Za-z\u00C0-\u017F\s'-]+$/.test(v)) return 'Name can only contain letters, spaces, apostrophes, and hyphens.';
        return '';
      },
      'email': function (value) {
        const v = value.trim();
        if (!v) return 'Email address is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email address, e.g. name@example.com.';
        return '';
      },
      'phone': function (value) {
        const v = value.trim();
        if (!v) return 'Phone number is required.';
        if (!/^[\d\s\-\+\(\)]+$/.test(v)) return 'Phone number can only contain digits, spaces, +, -, and ().';
        const digitCount = v.replace(/\D/g, '').length;
        if (digitCount < 7 || digitCount > 15) return 'Enter a valid phone number (7–15 digits).';
        return '';
      },
      'subject': function (value) {
        const v = value.trim();
        if (!v) return 'Subject is required.';
        if (v.length < 3) return 'Subject must be at least 3 characters.';
        if (v.length > 100) return 'Subject must be under 100 characters.';
        return '';
      },
      'message': function (value) {
        const v = value.trim();
        if (!v) return 'Message is required.';
        if (v.length < 10) return 'Message must be at least 10 characters.';
        if (v.length > 800) return 'Message must be under 800 characters.';
        return '';
      }
    };

    function validateField(input) {
      const validator = validators[input.id];
      if (!validator) return true;

      const errorEl = document.getElementById(input.id + '-error');
      const message = validator(input.value);

      if (message) {
        input.classList.add('is-invalid');
        input.classList.remove('is-valid');
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = message;
        return false;
      }

      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      input.setAttribute('aria-invalid', 'false');
      if (errorEl) errorEl.textContent = '';
      return true;
    }

    const fieldsToValidate = [nameInput, emailField, phoneInput, subjectInput, messageInput];

    fieldsToValidate.forEach(function (input) {
      if (!input) return;

      // Real-time: validate on every keystroke, immediately.
      input.addEventListener('input', function () {
        validateField(input);
      });

      // Catch untouched/empty fields when the user tabs away.
      input.addEventListener('blur', function () {
        validateField(input);
      });
    });

    // Live character counter for the message field.
    if (messageInput && messageCount) {
      messageInput.addEventListener('input', function () {
        const len = messageInput.value.length;
        messageCount.textContent = len + ' / 800';
        messageCount.classList.toggle('is-near-limit', len > 720);
      });
    }

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let firstInvalid = null;
      let allValid = true;

      fieldsToValidate.forEach(function (input) {
        if (!input) return;
        const valid = validateField(input);
        if (!valid) {
          allValid = false;
          if (!firstInvalid) firstInvalid = input;
        }
      });

      if (!allValid) {
        if (formStatus) {
          formStatus.textContent = 'Please fix the errors above before sending.';
          formStatus.className = 'form-status is-error';
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (formStatus) {
        formStatus.textContent = 'Message sent — we\u2019ll reply within one business day.';
        formStatus.className = 'form-status is-success';
      }
      contactForm.reset();
      fieldsToValidate.forEach(function (input) {
        if (!input) return;
        input.classList.remove('is-valid', 'is-invalid');
        input.removeAttribute('aria-invalid');
      });
      if (messageCount) {
        messageCount.textContent = '0 / 800';
        messageCount.classList.remove('is-near-limit');
      }
    });
  }

});
/* ═══════════════════════════════════════════
   pinna.handmade LP — Script
   体験型LP / キャラクターアニメーション / Scroll Animation
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── オープニングアニメーション ─── */
  const opening = document.getElementById('opening');
  const openingText = opening?.querySelector('.opening-text');
  const mainContent = document.getElementById('main-content');

  if (opening && mainContent) {
    mainContent.style.opacity = '0';
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      if (openingText) openingText.classList.add('is-visible');
    }, 300);

    setTimeout(() => {
      opening.classList.add('is-hidden');
      mainContent.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      mainContent.style.opacity = '1';
      document.body.style.overflow = '';
    }, 2200);

    setTimeout(() => {
      opening.remove();
    }, 3200);
  }

  /* ─── スクロール進捗バー ─── */
  const scrollProgress = document.getElementById('scroll-progress');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0 && scrollProgress) {
      const pct = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = pct + '%';
    }
  }

  /* ─── スクロールフェードイン（fade-up） ─── */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => {
    fadeObserver.observe(el);
  });

  /* ─── 方向付きリビールアニメーション（reveal） ─── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay * 120);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  /* ─── ヒーロー商品カード スライドイン ─── */
  const heroCards = document.querySelectorAll('.hero-product-card');
  heroCards.forEach((card, i) => {
    setTimeout(() => {
      card.classList.add('is-visible');
    }, 2600 + i * 200);
  });

  /* ─── キャラクター マウスパララックス ─── */
  const characterImg = document.getElementById('character-img');
  const heroSection = document.getElementById('hero');

  if (characterImg && heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const moveX = x * 12;
      const moveY = y * 8;
      characterImg.style.transform = `translateY(${-14 * Math.sin(Date.now() / 500)}px) translateX(${moveX}px) rotate(${moveX * 0.3}deg)`;
    });

    heroSection.addEventListener('mouseleave', () => {
      characterImg.style.transform = '';
    });
  }

  /* ─── ヒーロー パララックススクロール ─── */
  const heroInner = document.querySelector('.hero-inner');
  const heroCharacter = document.getElementById('hero-character');
  const scrollHint = document.querySelector('.scroll-hint');

  function handleHeroParallax() {
    const scrollY = window.scrollY;
    const heroHeight = heroSection ? heroSection.offsetHeight : 800;

    if (scrollY < heroHeight) {
      const ratio = scrollY / heroHeight;

      if (heroInner) {
        heroInner.style.transform = `translateY(${scrollY * 0.15}px)`;
        heroInner.style.opacity = 1 - ratio * 0.6;
      }
      if (heroCharacter) {
        heroCharacter.style.transform = `translateY(${scrollY * 0.08}px)`;
      }
      if (scrollHint) {
        scrollHint.style.opacity = Math.max(0, 1 - ratio * 3);
      }
    }
  }

  /* ─── パララックス風キラキラ生成 ─── */
  const sparkleArea = document.querySelector('.sparkle-container');
  if (sparkleArea) {
    const symbols = ['✦', '✧', '♡', '⋆', '✩'];
    const colors = ['#fbbf24', '#f472b6', '#a78bfa', '#60a5fa', '#ec4899'];

    function createSparkle() {
      const el = document.createElement('span');
      el.classList.add('sparkle-js');
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.top = Math.random() * 100 + '%';
      el.style.color = colors[Math.floor(Math.random() * colors.length)];
      el.style.fontSize = (8 + Math.random() * 12) + 'px';
      el.style.animationDuration = (4 + Math.random() * 4) + 's';
      el.style.animationDelay = Math.random() * 1.5 + 's';
      sparkleArea.appendChild(el);
      setTimeout(() => el.remove(), 8000);
    }

    setInterval(createSparkle, 700);
  }

  /* ─── CTAボタン パルスアニメーション ─── */
  const ctaBtns = document.querySelectorAll('.cta-btn--primary');
  const pulseObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-pulse');
      } else {
        entry.target.classList.remove('is-pulse');
      }
    });
  }, { threshold: 0.5 });

  ctaBtns.forEach(btn => pulseObserver.observe(btn));

  /* ─── スムーズスクロール（アンカー） ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ─── スクロールイベント統合（パフォーマンス最適化） ─── */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateScrollProgress();
        handleHeroParallax();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

});

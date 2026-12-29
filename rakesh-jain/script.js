// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Interactive program filter tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const cards = document.querySelectorAll('#programsGrid .card');

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// Hero 9:16 video sound toggle
const heroVideo = document.getElementById('heroVideo');
const soundToggle = document.getElementById('soundToggle');
if (heroVideo && soundToggle) {
  soundToggle.addEventListener('click', () => {
    heroVideo.muted = !heroVideo.muted;
    soundToggle.textContent = heroVideo.muted ? '🔇 Unmute' : '🔊 Mute';
  });
}

// Dual Audience Switcher (For Businesses vs For Individuals)
const audBtns = document.querySelectorAll('.aud-btn');
const heroBadge = document.getElementById('heroBadge');
const heroTitle = document.getElementById('heroTitle');
const heroLead = document.getElementById('heroLead');
const heroPrimaryCta = document.getElementById('heroPrimaryCta');

const audienceCopy = {
  business: {
    badge: '<span class="pill-dot"></span> 20+ Years · Corporate &amp; Executive Training',
    title: 'Enabling <span>Paradigm Shift</span> Through Experiential Frameworks.',
    lead: 'Tailored outbound &amp; corporate workshops for CEOs, Directors, and HR leaders. Blending <strong>Behavioural Dynamics</strong>, <strong>NLP (NFNLP, USA)</strong>, and <strong>Mountaineering</strong> so teams assimilate more by doing.',
    ctaText: 'Request Corporate Proposal',
    ctaHref: 'https://wa.me/919425077008?text=Hi%20Rakesh%20Sir%2C%20I%20would%20like%20to%20request%20a%20corporate%20training%20proposal.'
  },
  individual: {
    badge: '<span class="pill-dot"></span> Open Workshops · Personal Breakthroughs',
    title: 'Break Limiting Beliefs. <span>Transform</span> Your Mindset.',
    lead: 'Join our high-impact open-batch workshops—<strong>Fire Walk</strong>, <strong>NLP</strong>, and <strong>Mindset Mastery</strong>—designed for entrepreneurs, professionals, and seekers ready for a real shift.',
    ctaText: 'Join Individual Waitlist',
    ctaHref: 'https://wa.me/919425077008?text=Hi%20Rakesh%20Sir%2C%20I%20would%20like%20to%20join%20the%20upcoming%20individual%20open%20workshop.'
  }
};

const gstNote = document.getElementById('gstNote');
const businessCarouselSection = document.getElementById('businessCarouselSection');

audBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    audBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const isBusiness = btn.dataset.audience === 'business';
    const mode = audienceCopy[btn.dataset.audience];
    if (mode && heroBadge && heroTitle && heroLead && heroPrimaryCta) {
      heroBadge.innerHTML = mode.badge;
      heroTitle.innerHTML = mode.title;
      heroLead.innerHTML = mode.lead;
      heroPrimaryCta.textContent = mode.ctaText;
      heroPrimaryCta.href = mode.ctaHref;
    }
    if (gstNote) gstNote.classList.toggle('hidden', !isBusiness);
    if (businessCarouselSection) businessCarouselSection.classList.toggle('hidden', !isBusiness);
  });
});

// Business Workshop Carousel
const carouselTrack = document.getElementById('carouselTrack');
const prevSlideBtn = document.getElementById('prevSlide');
const nextSlideBtn = document.getElementById('nextSlide');
const carouselDots = document.getElementById('carouselDots');

if (carouselTrack && carouselDots) {
  const slides = carouselTrack.querySelectorAll('.carousel-slide');
  let current = 0;

  slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
    if (idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(idx));
    carouselDots.appendChild(dot);
  });

  function goToSlide(index) {
    current = (index + slides.length) % slides.length;
    carouselTrack.style.transform = `translateX(-${current * 100}%)`;
    carouselDots.querySelectorAll('button').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  if (prevSlideBtn) prevSlideBtn.addEventListener('click', () => goToSlide(current - 1));
  if (nextSlideBtn) nextSlideBtn.addEventListener('click', () => goToSlide(current + 1));
}

// Upcoming Course Popup Modal
const courseModal = document.getElementById('courseModal');
const openCoursePopupBtn = document.getElementById('openCoursePopupBtn');
const closeCourseModal = document.getElementById('closeCourseModal');

function toggleModal(show) {
  if (!courseModal) return;
  courseModal.classList.toggle('open', show);
  courseModal.setAttribute('aria-hidden', String(!show));
}

if (openCoursePopupBtn) {
  openCoursePopupBtn.addEventListener('click', () => toggleModal(true));
}
if (closeCourseModal) {
  closeCourseModal.addEventListener('click', () => toggleModal(false));
}
if (courseModal) {
  courseModal.addEventListener('click', (e) => {
    if (e.target === courseModal) toggleModal(false);
  });
  // Show popup once after 3.5 seconds so he can immediately see it in action
  setTimeout(() => toggleModal(true), 3500);
}

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

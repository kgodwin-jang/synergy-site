const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');
const revealItems = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('[data-target]');
const form = document.querySelector('.admission-form');
const formNote = document.querySelector('.form-note');
const testimonials = document.querySelectorAll('.testimonial');
const dotsWrap = document.querySelector('.dots');
const backToTop = document.querySelector('.back-to-top');
const yearEl = document.querySelector('#year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mainNav.classList.toggle('open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('open');
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const runCounter = (el) => {
  const target = Number(el.dataset.target);
  let current = 0;
  const increment = Math.max(1, Math.ceil(target / 80));

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, 18);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

if (form && formNote) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formNote.textContent = 'Thank you! Your inquiry has been received. Our admissions team will contact you soon.';
    form.reset();
  });
}

let activeIndex = 0;

const renderDots = () => {
  if (!dotsWrap || testimonials.length === 0) {
    return;
  }

  dotsWrap.innerHTML = '';
  testimonials.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Show testimonial ${idx + 1}`);
    if (idx === activeIndex) {
      dot.classList.add('active');
    }
    dot.addEventListener('click', () => {
      activeIndex = idx;
      showTestimonial(activeIndex);
    });
    dotsWrap.appendChild(dot);
  });
};

const showTestimonial = (index) => {
  testimonials.forEach((item, idx) => {
    item.classList.toggle('active', idx === index);
  });

  const dots = dotsWrap ? dotsWrap.querySelectorAll('button') : [];
  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === index);
  });
};

const startTestimonialAutoPlay = () => {
  if (testimonials.length <= 1) {
    return;
  }

  setInterval(() => {
    activeIndex = (activeIndex + 1) % testimonials.length;
    showTestimonial(activeIndex);
  }, 5200);
};

renderDots();
showTestimonial(activeIndex);
startTestimonialAutoPlay();

window.addEventListener('scroll', () => {
  if (!backToTop) {
    return;
  }

  if (window.scrollY > 450) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

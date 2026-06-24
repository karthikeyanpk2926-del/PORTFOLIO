/* =============================
   CUSTOM CURSOR
============================= */
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top = my + 'px';
});

function updateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(updateRing);
}
updateRing();

/* =============================
   STAR CANVAS
============================= */
const canvas = document.getElementById('star-canvas');
const ctx = canvas.getContext('2d');
let W, H, stars = [];

function resizeCanvas() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  initStars();
}

function initStars() {
  stars = [];
  const count = Math.floor((W * H) / 4000);
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.2,
      alpha: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.3 + 0.05,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.85
        ? `rgba(${[179,136,255].join(',')},`
        : Math.random() > 0.6
          ? `rgba(${[79,195,247].join(',')},`
          : `rgba(255,255,255,`
    });
  }
}

let t = 0;
function drawStars() {
  ctx.clearRect(0, 0, W, H);
  t += 0.008;
  for (let s of stars) {
    const alpha = s.alpha * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = s.color + alpha + ')';
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}

resizeCanvas();
drawStars();
window.addEventListener('resize', resizeCanvas);

/* =============================
   NAVBAR SCROLL
============================= */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* =============================
   MOUSE PARALLAX / ANTI-GRAVITY DRIFT
============================= */
let mouseX = 0, mouseY = 0;
let currentX = 0, currentY = 0;

document.addEventListener('mousemove', e => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

const heroOrbit = document.querySelector('.orbit-container');

function updateParallax() {
  currentX += (mouseX - currentX) * 0.04;
  currentY += (mouseY - currentY) * 0.04;

  if (heroOrbit) {
    heroOrbit.style.transform = `translate(calc(-50% + ${currentX * 20}px), calc(-50% + ${currentY * 20}px))`;
  }

  // Move floating debris slightly
  document.querySelectorAll('.floating-debris').forEach((el, i) => {
    const factor = (i + 1) * 5;
    el.style.marginLeft = currentX * factor + 'px';
    el.style.marginTop = currentY * factor + 'px';
  });

  requestAnimationFrame(updateParallax);
}
updateParallax();

/* =============================
   FADE-IN ON SCROLL
============================= */
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // Trigger skill bars inside this element
      e.target.querySelectorAll('.skill-bar').forEach(b => b.classList.add('animate'));
      if (e.target.classList.contains('skill-node')) {
        const bar = e.target.querySelector('.skill-bar');
        if (bar) bar.classList.add('animate');
      }
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => observer.observe(el));

// Skill bars in parent container
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-bar').forEach(b => b.classList.add('animate'));
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-universe').forEach(el => skillObserver.observe(el));

/* =============================
   CONTACT FORM
============================= */
const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');
const sendBtn = document.getElementById('btn-send');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('form-name').value.trim();
  const email = document.getElementById('form-email').value.trim();
  const message = document.getElementById('form-message').value.trim();

  if (!name || !email || !message) {
    // Glow-shake effect on empty fields
    [document.getElementById('form-name'),
     document.getElementById('form-email'),
     document.getElementById('form-message')].forEach(el => {
      if (!el.value.trim()) {
        el.style.borderColor = 'rgba(224,64,251,0.6)';
        el.style.boxShadow = '0 0 0 3px rgba(224,64,251,0.15)';
        setTimeout(() => {
          el.style.borderColor = '';
          el.style.boxShadow = '';
        }, 2000);
      }
    });
    return;
  }

  sendBtn.textContent = '🛸 Transmitting...';
  sendBtn.disabled = true;

  setTimeout(() => {
    form.style.display = 'none';
    successMsg.style.display = 'block';
  }, 1500);
});

/* =============================
   PARALLAX SCROLL (sections)
============================= */
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  // Subtle background nebula shift
  document.querySelector('.nebula-layer').style.transform = `translateY(${sy * 0.08}px)`;
});

/* =============================
   SKILL NODE HOVER GLOW
============================= */
document.querySelectorAll('.skill-node').forEach(node => {
  node.addEventListener('mouseenter', () => { node.style.zIndex = '10'; });
  node.addEventListener('mouseleave', () => { node.style.zIndex = ''; });
});

/* =============================
   RIPPLE ON BTN CLICK
============================= */
document.querySelectorAll('.btn, .btn-send').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;
      width:6px;height:6px;
      border-radius:50%;
      background:rgba(79,195,247,0.5);
      left:${x}px;top:${y}px;
      transform:translate(-50%,-50%) scale(0);
      animation:rippleAnim 0.6s ease-out forwards;
      pointer-events:none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

console.log('%c🌌 KPK Portfolio – Anti-Gravity Universe',
  'color:#4fc3f7;font-size:1.1em;font-weight:bold;background:#020510;padding:8px 16px;border-radius:6px;');
console.log('%cTurning curiosity into code and ideas into reality.',
  'color:#b388ff;font-size:0.9em;font-style:italic;');

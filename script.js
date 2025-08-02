
gsap.registerPlugin(ScrollTrigger);


let percent = 0;
const bar = document.getElementById('bar');
const counter = document.getElementById('percent');
const preloader = document.getElementById('preloader');
const main = document.getElementById('main-content');

const interval = setInterval(() => {
  percent++;
  bar.style.width = percent + '%';
  counter.innerText = percent + '%';

  if (percent >= 100) {
    clearInterval(interval);
    preloader.style.transition = 'opacity 1s';
    preloader.style.opacity = 0;

    setTimeout(() => {
      preloader.style.display = 'none';
      main.style.display = 'block';
      initVideoScroll();
      initMouseScale();
      initParallaxMouse();
      initScrollAnimations();
      initLightFlare();
      initLightRayMouseEffect(); 
    }, 1000);
  }
}, 100);


function initVideoScroll() {
  const video = document.getElementById('bgVideo');
  if (!video) return;

  video.addEventListener('loadedmetadata', () => {
    const duration = video.duration;

    gsap.to(video, {
      currentTime: duration,
      ease: "none",
      scrollTrigger: {
        trigger: ".scroll-space",
        start: "top top",
        end: "bottom bottom",
        scrub: true
      }
    });
  });
}

function initMouseScale() {
  const video = document.getElementById('bgVideo');
  if (!video) return;

  let targetScale = 1;
  let currentScale = 1;

  const updateScale = () => {
    currentScale += (targetScale - currentScale) * 0.05;
    video.style.transform = `scale(${currentScale})`;
    requestAnimationFrame(updateScale);
  };
  updateScale();

  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    targetScale = 1 + (Math.abs(x) + Math.abs(y)) * 0.05;
  });

  document.addEventListener('mouseleave', () => {
    targetScale = 1;
  });
}


function initParallaxMouse() {
  document.addEventListener('mousemove', (e) => {
    const layers = document.querySelectorAll('.parallax-layer');
    layers.forEach(layer => {
      const speed = layer.dataset.speed || 2;
      const x = (window.innerWidth - e.pageX * speed) / 100;
      const y = (window.innerHeight - e.pageY * speed) / 100;
      layer.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
}


function initScrollAnimations() {
  gsap.utils.toArray('.scroll-block').forEach(block => {
    gsap.from(block, {
      scrollTrigger: {
        trigger: block,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 100,
      duration: 1
    });
  });
}


function initLightFlare() {
  gsap.to('.light-flare', {
    opacity: 1,
    duration: 1,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
  });
}


function initLightRayMouseEffect() {
  const rays = document.querySelectorAll('.ray');
  document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    rays.forEach((ray, i) => {
      const rotate = (x + y) * 20 * (i + 1);
      ray.style.transform = `rotate(${rotate}deg) translateX(0)`;
    });
  });
}


particlesJS.load('particles-js', 'particles.json');

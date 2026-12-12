const titles = ['UI/UX Designer', 'AI Engineer', 'Web Developer'];
const typed = document.querySelector('.typed');

if (typed) {
  let titleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    const current = titles[titleIndex];
    typed.textContent = current.slice(0, charIndex);

    let delay = deleting ? 42 : 82;

    if (!deleting && charIndex < current.length) {
      charIndex++;
    } else if (!deleting) {
      deleting = true;
      delay = 1750;
    } else if (charIndex > 0) {
      charIndex--;
    } else {
      deleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      delay = 450;
    }

    window.setTimeout(typeLoop, delay);
  }

  typeLoop();
}


const layers = [...document.querySelectorAll('[data-speed]')];
let ticking = false;
function updateParallax(){
  const y = window.scrollY;
  layers.forEach(layer => {
    const speed = Number(layer.dataset.speed || 0);
    const hero = layer.closest('.hero');
    if(hero){ layer.style.translate = `0 ${y * speed}px`; }
  });
  ticking = false;
}
window.addEventListener('scroll', () => {
  if(!ticking){ window.requestAnimationFrame(updateParallax); ticking = true; }
}, {passive:true});

// Fullscreen hamburger navigation

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-navigation');

if (menuToggle && navigation) {
  const navigationLinks = navigation.querySelectorAll('a');
  const brand = document.querySelector('.brand');

  function openMenu() {
    navigation.classList.add('open');
    menuToggle.classList.add('active');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    navigation.setAttribute('aria-hidden', 'false');
    navigation.removeAttribute('inert');
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    navigation.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    navigation.setAttribute('aria-hidden', 'true');
    navigation.setAttribute('inert', '');
    document.body.classList.remove('menu-open');
  }

  menuToggle.addEventListener('click', () => {
    navigation.classList.contains('open') ? closeMenu() : openMenu();
  });

  navigationLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  if (brand) {
    brand.addEventListener('click', closeMenu);
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      closeMenu();
    }
  });
}



// Rocket launch: animate the rocket independently of page scrolling.
// The button stays in the footer in the DOM, so it can be launched again
// after returning to the top without reloading the page.
const rocketLaunch = document.querySelector('.rocket-launch');
if (rocketLaunch) {
  let launching = false;

  rocketLaunch.addEventListener('click', async () => {
    if (launching) return;
    launching = true;
    rocketLaunch.disabled = true;

    const start = rocketLaunch.getBoundingClientRect();
    const launchZone = rocketLaunch.closest('.launch-zone');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detach visually from the footer while keeping the original button in place.
    Object.assign(rocketLaunch.style, {
      position: 'fixed',
      left: `${start.left}px`,
      top: `${start.top}px`,
      right: 'auto',
      bottom: 'auto',
      margin: '0',
      zIndex: '9999'
    });

    if (launchZone) launchZone.classList.add('clouds-burst');

    // Start the page journey and the rocket flight together.
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

    try {
      if (!reduceMotion) {
        const travel = start.top + start.height + 90;
        const flight = rocketLaunch.animate(
          [
            { transform: 'translateY(0) scale(1)', opacity: 1 },
            { transform: 'translateY(-35px) scale(1.08)', opacity: 1, offset: 0.12 },
            { transform: `translateY(-${travel}px) scale(.42)`, opacity: 0 }
          ],
          { duration: 2150, easing: 'cubic-bezier(.42,0,.72,.28)', fill: 'forwards' }
        );
        await flight.finished;
      }
    } catch (error) {
      // If the animation is interrupted, still restore the launch control below.
    } finally {
      // Ensure the page is at Home and restore the original footer button.
      window.scrollTo({ top: 0, behavior: 'auto' });
      rocketLaunch.getAnimations().forEach(animation => animation.cancel());
      rocketLaunch.removeAttribute('style');
      rocketLaunch.disabled = false;
      if (launchZone) launchZone.classList.remove('clouds-burst');
      launching = false;
    }
  });
}


// Translate

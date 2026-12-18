import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const mobile = window.matchMedia('(max-width: 800px)').matches;
      const ease = 'power3.out';
      const opening = gsap.timeline({ defaults: { ease } });
      const heroVisible = document.querySelector('#top')?.getBoundingClientRect().bottom > 0;
      if (heroVisible) {
        opening
          .from('.portrait-atmosphere', { clipPath: 'inset(0 0 100% 0)', scale: 1.08, duration: 1.7, ease: 'power4.inOut' }, 0)
          .from('.nav-glass', { y: -24, duration: 1.1 }, .35)
          .from(['.intro-actions', '.hero-index'], { y: 28, autoAlpha: 0, duration: 1, stagger: .13 }, 1.15)
          .from('.floating-tool', { y: 38, autoAlpha: 0, scale: .86, duration: 1.2, stagger: .075, clearProps: 'transform,opacity,visibility' }, 1.05);
      }
      const reveal = (target, from, options = {}) => {
        const elements = gsap.utils.toArray(target);
        if (!elements.length) return;
        gsap.from(elements, {
          ...from, duration: options.duration ?? 1.25, ease, stagger: options.stagger ?? 0,
          clearProps: options.clearProps ?? 'transform,opacity,visibility,clipPath',
          scrollTrigger: {
            trigger: options.trigger ?? elements[0],
            start: options.start ?? 'top 88%',
            end: 'bottom 12%',
            toggleActions: 'restart none restart reset'
          }
        });
      };
      // Section labels lead each chapter, followed by its own headline.
      gsap.utils.toArray('main section:not(.hero)').forEach(section => {
        const label = section.querySelector('.section-label span:first-child, .profile-heading span:first-child');
        const title = section.querySelector('.advantages-top h2, .oncamera-heading h2, .matrix-intro h2, .featured-gallery h2, .project-info h2, .news-heading h2, .contact-main h2');
        if (label) reveal(label, { x: mobile ? -55 : -110, scaleX: .7, autoAlpha: 0, transformOrigin: 'left center', clipPath: 'inset(0 100% 0 0)' }, { start: 'top 82%', duration: 1.45 });
        if (title) reveal(title, { y: mobile ? 48 : 84, scaleY: 1.15, skewY: 2, autoAlpha: 0, clipPath: 'inset(0 0 100% 0)', transformOrigin: 'left bottom' }, { duration: 1.4 });
      });
      reveal('.advantages-categories > div', { y: 36, autoAlpha: 0, scale: .9 }, { stagger: .09 });
      reveal('.advantages-intro > *', { y: 48, autoAlpha: 0 }, { stagger: .15 });
      reveal('.advantages-cards article', { y: mobile ? 45 : 90, autoAlpha: 0, scale: .96 }, { trigger: '.advantages-cards', stagger: .13, duration: 1.2 });
      reveal('.oncamera-card', { y: mobile ? 35 : 60, autoAlpha: 0 }, { trigger: '.oncamera-grid', stagger: .1 });
      reveal('.ip-results > div', { y: 32, autoAlpha: 0 }, { trigger: '.ip-results', stagger: .1 });
      reveal('.profile-carousel-visual', { y: 55, autoAlpha: 0, clipPath: 'inset(8% 0 22% 0 round 18px)' }, { duration: 1.5 });
      reveal('.featured-section .featured-carousel', { y: 65, autoAlpha: 0, clipPath: 'inset(0 0 18% 0)' }, { duration: 1.5 });
      reveal('.featured-section .featured-platform', { y: 30, autoAlpha: 0 }, { trigger: '.featured-section .featured-platform-stats', stagger: .12 });
      gsap.utils.toArray('.project-section').forEach(section => {
        const desc = section.querySelector('.project-info > div:nth-child(2)');
        const gallery = section.querySelector('.outdoor-carousel');
        const caption = section.querySelector('.outdoor-description');
        if (desc) reveal(desc, { y: 40, autoAlpha: 0 }, { duration: 1.2 });
        if (gallery) reveal(gallery, { y: 55, autoAlpha: 0, clipPath: 'inset(0 0 18% 0)' }, { duration: 1.5 });
        if (caption) reveal(caption, { y: 35, autoAlpha: 0 });
      });
      reveal('.contact-main > p, .contact-email, .contact-main .phone', { y: 35, autoAlpha: 0 }, { trigger: '.contact-main', stagger: .12 });
      reveal('.news-story', { y: mobile ? 45 : 75, autoAlpha: 0 }, { duration: 1.2 });
      if (!mobile) {
        gsap.fromTo('.profile-carousel-person', { yPercent: -3 }, { yPercent: 3, ease: 'none', scrollTrigger: { trigger: '.profile-carousel-scene', start: 'top bottom', end: 'bottom top', scrub: 1.5 } });
      }
      ScrollTrigger.refresh();
    });
    return () => media.revert();
  }, []);
  return null;
}

import type { RefCallback } from 'react';

const cache = new Map<string, RefCallback<HTMLElement>>();

/**
 * Ref version of the Angular `appScrollAnimate` directive. Classes are added straight to the
 * DOM, so an element using it must not change its `className` between renders.
 */
export function scrollAnimate(animationClass = 'animate__fadeInUp', animationDelay = '0s'): RefCallback<HTMLElement> {
  const key = `${animationClass}|${animationDelay}`;
  let ref = cache.get(key);
  if (!ref) {
    // One stable callback per animation, so React does not re-run it on every render.
    ref = (element) => {
      if (!element) return undefined;
      // The component styles select on this attribute, which Angular leaves in the DOM.
      element.setAttribute('appScrollAnimate', '');
      element.style.opacity = '0';
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          element.classList.add('animate__animated', animationClass);
          element.style.animationDelay = animationDelay;
          element.style.opacity = '1';
          observer.disconnect();
        },
        { threshold: 0.2 },
      );
      observer.observe(element);
      return () => observer.disconnect();
    };
    cache.set(key, ref);
  }
  return ref;
}

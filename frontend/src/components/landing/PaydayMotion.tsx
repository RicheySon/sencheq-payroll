'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Motion belongs to the marketing story, never the finance controls. */
export function PaydayMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-editorial h1, .hero-detail', {
        y: 20, opacity: 0, duration: .65, stagger: .11, ease: 'power2.out',
      });
      const groups = gsap.utils.toArray<HTMLElement>('.pay-stages, .feature-spread');
      groups.forEach(group => {
        gsap.from(group.children, {
          y: 18, opacity: 0, duration: .6, stagger: .10, ease: 'power2.out',
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        });
      });
    });
    media.add('(min-width: 1000px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.feature-panel:first-child', { x: -12 }, {
        x: 0, ease: 'none', scrollTrigger: { trigger: '.feature-spread', start: 'top bottom', end: 'top 35%', scrub: true },
      });
      gsap.fromTo('.feature-panel:last-child', { x: 12 }, {
        x: 0, ease: 'none', scrollTrigger: { trigger: '.feature-spread', start: 'top bottom', end: 'top 35%', scrub: true },
      });
    });
    return () => media.revert();
  }, { scope: root });
  return <div ref={root} className="landing-root business-site">{children}</div>;
}

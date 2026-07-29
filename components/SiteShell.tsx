'use client';

import { useEffect, useRef, useState } from 'react';
import EntryOverlay from './EntryOverlay';
import Overlays from './Overlays';
import {
  Nav,
  Hero,
  WorldView,
  CreatureFiles,
  Dogma,
  SpeciesClasses,
  ContractMarket,
  CreativeDNA,
  SoulScanner,
  Kennel,
  ArtifactRoom,
  Future,
  SiteFooter,
} from './sections';

export default function SiteShell() {
  const [entered, setEntered] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!entered) return;
    let lenis: { raf: (t: number) => void; destroy: () => void; scrollTo: (t: HTMLElement, o?: { offset?: number }) => void } | undefined;
    let rafId = 0;
    const cleanupFns: Array<() => void> = [];

    (async () => {
      const Lenis = (await import('lenis')).default;
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      const raf = (time: number) => {
        lenis!.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const els = mainRef.current?.querySelectorAll('[data-reveal]');
      els?.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          }
        );
      });

      const nav = document.getElementById('main-nav');
      if (nav) {
        nav.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
        nav.style.transform = 'translateY(0)';
      }

      const links = document.querySelectorAll<HTMLAnchorElement>('a[data-nav]');
      links.forEach((a) => {
        const handler = (e: Event) => {
          const href = a.getAttribute('href') || '';
          if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) lenis!.scrollTo(target as HTMLElement, { offset: -52 });
          }
        };
        a.addEventListener('click', handler);
        cleanupFns.push(() => a.removeEventListener('click', handler));
      });
    })();

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      cleanupFns.forEach((fn) => fn());
    };
  }, [entered]);

  return (
    <>
      {!entered && <EntryOverlay onEnter={() => setEntered(true)} />}
      <div id="main-site">
        <Overlays />
        <Nav />
        <main ref={mainRef}>
          <Hero />
          <WorldView />
          <CreatureFiles />
          <Dogma />
          <SpeciesClasses />
          <ContractMarket />
          <CreativeDNA />
          <SoulScanner />
          <Kennel />
          <ArtifactRoom />
          <Future />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

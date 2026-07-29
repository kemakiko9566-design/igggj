'use client';

import { useEffect, useRef, useState } from 'react';
import EntryOverlay from './EntryOverlay';
import Overlays from './Overlays';
import NavBar from './NavBar';
import AuthModal from './AuthModal';
import CreatureModal from './CreatureModal';
import SoulScannerModal from './SoulScannerModal';
import { AuthProvider, useAuth } from './AuthProvider';
import {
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

function ShellInner() {
  const [entered, setEntered] = useState(false);
  const [soulOpen, setSoulOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const { openAuth } = useAuth();
  const openAuthRef = useRef(openAuth);

  useEffect(() => {
    openAuthRef.current = openAuth;
  });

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

      // Hero "REGISTER" → open auth modal (wires the static prototype button)
      const regBtn = document.getElementById('hero-register-btn');
      if (regBtn) {
        const regHandler = () => openAuthRef.current();
        regBtn.addEventListener('click', regHandler);
        cleanupFns.push(() => regBtn.removeEventListener('click', regHandler));
      }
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
        <NavBar />
        <main ref={mainRef}>
          <Hero />
          <WorldView />
          <CreatureFiles />
          <Dogma />
          <SpeciesClasses />
          <ContractMarket />
          <CreativeDNA />
          <SoulScanner onOpenScan={() => setSoulOpen(true)} />
          <Kennel />
          <ArtifactRoom />
          <Future />
        </main>
        <SiteFooter />
      </div>
      <AuthModal />
      <CreatureModal />
      <SoulScannerModal open={soulOpen} onClose={() => setSoulOpen(false)} />
    </>
  );
}

export default function SiteShell() {
  return (
    <AuthProvider>
      <ShellInner />
    </AuthProvider>
  );
}

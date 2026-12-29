/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { motion, MotionConfig, useAnimationControls, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { 
  Terminal, Cpu, Database, Globe, Layers, GitBranch, Download, 
  ExternalLink, Github, Mail, Linkedin, Phone, MapPin, Award, 
  BookOpen, Code2, CheckCircle2, ChevronRight, X,
  Menu, Send, FileText, Layers as LayersIcon,
  Server, Shield, Users, Calendar, Check, Copy, ArrowUpRight, Instagram
} from 'lucide-react';

const CARD_SLIDE_DURATION = 1.1;
const CARD_SLIDE_INTERVAL = 2000;

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener('change', updatePreference);
    return () => motionPreference.removeEventListener('change', updatePreference);
  }, []);

  return prefersReducedMotion;
}

function HeroNameReveal() {
  const name = 'Godwin Jijo R';
  const lines = ['Godwin', 'Jijo R'];
  const reduceMotion = usePrefersReducedMotion();
  let letterIndex = 0;

  return (
    <>
      <span aria-hidden="true" className="hero-name-lines">
        {lines.map(line => (
          <span key={line} className="hero-name-line">
            {Array.from(line).map(letter => {
              const index = letterIndex++;
              return (
                <motion.span
                  key={`${letter}-${index}`}
                  className="inline-block"
                  initial={reduceMotion ? false : { opacity: 0, y: 18, clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                  transition={{ duration: 0.65, delay: 0.25 + index * 0.035, ease: [0.22, 1, 0.36, 1] }}
                >
                  {letter === ' ' ? '\u00a0' : letter}
                </motion.span>
              );
            })}
          </span>
        ))}
      </span>
      <span className="sr-only">{name}</span>
    </>
  );
}

function SlidingTitleLine({ text, className, delay = 0 }: { text: string; className: string; delay?: number }) {
  const letters = Array.from(text);
  const gradientLine = className === 'hero-title-data';

  return (
    <span aria-hidden="true" className={`hero-title-line-mask ${className}`}>
      {letters.map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          className={`hero-title-letter ${gradientLine ? 'hero-title-data-letter' : ''}`}
          style={{
            animationDelay: `${delay + index * 0.045}s`,
            ...(gradientLine
              ? { backgroundPosition: `${(index / Math.max(letters.length - 1, 1)) * 100}% center` }
              : {})
          }}
        >
          {letter === ' ' ? '\u00a0' : letter}
        </span>
      ))}
    </span>
  );
}

function HeroPortrait() {
  const reduceMotion = usePrefersReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 140, damping: 22 });
  const springY = useSpring(pointerY, { stiffness: 140, damping: 22 });
  const rotateX = useTransform(springY, [-1, 1], [10, -10]);
  const rotateY = useTransform(springX, [-1, 1], [-10, 10]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div className="hero-portrait-shell order-2 relative mx-auto w-[min(68vw,18rem)] sm:w-[min(50vw,20rem)] xl:w-[min(29vw,26rem)]">
      <div aria-hidden="true" className="hero-portrait-light" />
      <motion.div
        className="hero-portrait-motion"
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
      >
        <img
          src="/images/profile.jpeg"
          alt="Godwin Jijo R"
          className="hero-portrait-image aspect-[3/4] w-full object-contain object-top"
        />
      </motion.div>
    </div>
  );
}

interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  categoryTag: string;
  image: string;
  imageAlt: string;
  objective: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  overview: string;
  problemStatement: string;
  objectivesList: string[];
  myRole: string;
  architecture: string;
  featuresCompleted: string[];
  featuresPlanned: string[];
  challenges: string;
  futureImprovements: string[];
  hasDataset?: boolean;
}

const scrollReveal = (from: 'left' | 'right' | 'up' = 'left', delay = 0) => ({
  initial: {
    opacity: 0,
    x: from === 'left' ? -32 : from === 'right' ? 32 : 0,
    y: from === 'up' ? 20 : 0
  },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const }
});

function EducationScrollCard({
  children,
  direction,
  className
}: {
  children: React.ReactNode;
  direction: 'left' | 'right';
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'center 55%']
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener('change', updatePreference);
    return () => motionPreference.removeEventListener('change', updatePreference);
  }, []);
  const sideOffset = typeof window === 'undefined'
    ? 72
    : Math.min(110, Math.max(40, window.innerWidth * 0.12));
  const x = useTransform(
    scrollYProgress,
    [0, 0.72, 1],
    [direction === 'left' ? -sideOffset : sideOffset, 0, 0]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.72, 1], [0.35, 1, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.72, 1], [0.96, 1, 1]);
  const highlightOpacity = useTransform(scrollYProgress, [0, 0.45, 0.78, 1], [0, 0.8, 0.4, 0]);

  return (
    <motion.div
      ref={ref}
      style={{
        x: prefersReducedMotion ? 0 : x,
        opacity: prefersReducedMotion ? 1 : opacity,
        scale: prefersReducedMotion ? 1 : scale
      }}
      className={className}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="education-scroll-highlight pointer-events-none absolute inset-0 rounded-2xl"
        style={{ opacity: prefersReducedMotion ? 0 : highlightOpacity }}
      />
    </motion.div>
  );
}

function ResponsiveCardCarousel({
  children,
  direction,
  className = '',
  desktopCards = 3
}: {
  children: React.ReactNode;
  direction: 'left' | 'right';
  className?: string;
  desktopCards?: number;
}) {
  const cards = React.Children.toArray(children);
  const [index, setIndex] = useState(cards.length);
  const [slideWidth, setSlideWidth] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);
  const [isInteractionPaused, setIsInteractionPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isResetting, setIsResetting] = useState(true);
  const [enteredCards, setEnteredCards] = useState<number[]>([]);
  const trackControls = useAnimationControls();
  const viewportRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const swipeMoved = useRef(false);
  const touchInteraction = useRef(false);
  const trackIsAnimating = useRef(false);
  const resumeExistingSlide = useRef(false);
  const manualNavigationPending = useRef(false);
  const resumeTimer = useRef<number | null>(null);
  const entryTimer = useRef<number | null>(null);
  const previousVisibleCards = useRef<number[]>([]);
  const step = direction === 'left' ? 1 : -1;
  const isPaused = isInteractionPaused || isHoverPaused || isFocusPaused;

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateMetrics = () => {
      const width = viewport.clientWidth;
      const mobile = window.innerWidth < 768;
      const maxCards = mobile ? 1 : window.innerWidth < 1024 ? 2 : desktopCards;
      const fittedCards = Math.max(1, Math.floor((width + 32) / 312));
      const visibleCards = Math.min(cards.length, maxCards, fittedCards);

      setCardsPerView(visibleCards);
      setSlideWidth((width - 32 * (visibleCards - 1)) / visibleCards);
    };

    const observer = new ResizeObserver(updateMetrics);
    observer.observe(viewport);
    window.addEventListener('resize', updateMetrics);
    updateMetrics();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateMetrics);
    };
  }, [cards.length, desktopCards]);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(motionQuery.matches);

    updateMotion();
    motionQuery.addEventListener('change', updateMotion);
    return () => {
      motionQuery.removeEventListener('change', updateMotion);
    };
  }, []);

  useEffect(() => {
    if (cards.length < 2 || isPaused || reducedMotion) return;

    const timer = window.setInterval(() => {
      setIndex(current => current + step);
    }, CARD_SLIDE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [cards.length, isPaused, reducedMotion, step]);

  useEffect(() => {
    if (!isResetting) return;
    const frame = window.requestAnimationFrame(() => setIsResetting(false));
    return () => window.cancelAnimationFrame(frame);
  }, [isResetting]);

  useEffect(() => {
    if (!slideWidth) return;

    if (isPaused && !manualNavigationPending.current) {
      if (trackIsAnimating.current) resumeExistingSlide.current = true;
      trackControls.stop();
      trackIsAnimating.current = false;
      return;
    }

    manualNavigationPending.current = false;
    trackControls.start(
      { x: -index * (slideWidth + 32) },
      isResetting || reducedMotion
        ? { duration: 0 }
        : { duration: CARD_SLIDE_DURATION, ease: [0.22, 1, 0.36, 1] }
    );
  }, [index, isPaused, isResetting, reducedMotion, slideWidth, trackControls]);

  useLayoutEffect(() => {
    const visibleCards = Array.from(
      { length: cardsPerView },
      (_, offset) => (index + offset) % cards.length
    );
    const enteringCards = visibleCards.filter(card => !previousVisibleCards.current.includes(card));
    previousVisibleCards.current = visibleCards;

    if (enteringCards.length === 0) return;

    setEnteredCards(enteringCards);
  }, [cards.length, cardsPerView, index]);

  useEffect(() => {
    if (entryTimer.current !== null) {
      window.clearTimeout(entryTimer.current);
      entryTimer.current = null;
    }
    if (enteredCards.length === 0 || isPaused) return;

    entryTimer.current = window.setTimeout(() => {
      setEnteredCards([]);
      entryTimer.current = null;
    }, 1450);
  }, [enteredCards, isPaused]);

  useEffect(() => () => {
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    if (entryTimer.current !== null) window.clearTimeout(entryTimer.current);
  }, []);

  const pauseAndResume = (manualNavigation = false, restartTimer = true) => {
    if (!isPaused) {
      resumeExistingSlide.current = trackIsAnimating.current;
    }
    if (manualNavigation) {
      manualNavigationPending.current = true;
      resumeExistingSlide.current = true;
    }
    setIsInteractionPaused(true);
    setIsHoverPaused(false);
    setIsFocusPaused(false);
    if (!restartTimer) return;
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      const advanceImmediately = !resumeExistingSlide.current;
      resumeExistingSlide.current = false;
      setIsInteractionPaused(false);
      setIsHoverPaused(false);
      setIsFocusPaused(false);
      if (advanceImmediately) setIndex(current => current + step);
      resumeTimer.current = null;
    }, 5000);
  };

  const trackCards = [...cards, ...cards, ...cards];
  const activeCardIndex = cards.length
    ? ((index % cards.length) + cards.length) % cards.length
    : 0;

  const handleAnimationComplete = () => {
    const normalizedIndex = index >= cards.length * 2
      ? index - cards.length
      : index < cards.length ? index + cards.length : index;
    if (normalizedIndex === index) return;

    trackIsAnimating.current = false;
    setIsResetting(true);
    setIndex(normalizedIndex);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'touch') return;
    touchInteraction.current = true;
    swipeMoved.current = false;
    pauseAndResume();
    swipeStartX.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) {
      if (event.pointerType === 'touch') pauseAndResume();
      return;
    }
    const deltaX = event.clientX - swipeStartX.current;
    swipeStartX.current = null;

    if (Math.abs(deltaX) > 48 && cards.length > 1) {
      swipeMoved.current = true;
      setIndex(current => current + (deltaX < 0 ? step : -step));
      pauseAndResume(true, false);
      window.setTimeout(() => { swipeMoved.current = false; }, 500);
    }
  };

  const handleIndicatorClick = (cardIndex: number) => {
    const changedCard = activeCardIndex !== cardIndex;
    if (changedCard) setIndex(cards.length + cardIndex);
    pauseAndResume(changedCard);
  };

  if (cards.length === 0) return null;

  return (
    <>
      <div
        ref={viewportRef}
        className={`scroll-card-viewport overflow-hidden touch-pan-y ${isPaused ? 'is-carousel-paused' : ''} ${className}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStartX.current = null;
          touchInteraction.current = false;
        }}
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        onFocusCapture={() => setIsFocusPaused(true)}
        onBlurCapture={event => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsFocusPaused(false);
          }
        }}
        onClickCapture={event => {
          if (swipeMoved.current) {
            event.preventDefault();
            event.stopPropagation();
            swipeMoved.current = false;
            touchInteraction.current = false;
            return;
          }
          if (touchInteraction.current) {
            touchInteraction.current = false;
            return;
          }
          pauseAndResume();
        }}
      >
        <motion.div
          className="scroll-card-track is-horizontal"
          style={{ gap: 32 }}
          aria-live="off"
          initial={false}
          animate={trackControls}
          onAnimationStart={() => { trackIsAnimating.current = true; }}
          onAnimationComplete={() => {
            trackIsAnimating.current = false;
            if (!isPaused) handleAnimationComplete();
          }}
        >
          {trackCards.map((card, slideIndex) => {
            const isVisible = slideIndex >= index && slideIndex < index + cardsPerView;
            const isEntering = isVisible &&
              enteredCards.includes(slideIndex % cards.length) &&
              !reducedMotion;

            return (
              <div
                key={slideIndex}
                aria-hidden={slideIndex < index || slideIndex >= index + cardsPerView}
                inert={slideIndex < index || slideIndex >= index + cardsPerView}
                className="scroll-card-slide flex shrink-0"
                style={{ width: slideWidth || '100%' }}
              >
                <div
                  className={`carousel-card-motion-layer relative h-full w-full ${
                    isVisible ? 'is-visible' : ''
                  } ${isEntering ? 'is-entering' : ''} ${
                    direction === 'left' ? 'entry-from-right' : 'entry-from-left'
                  }`}
                >
                  {card}
                  <motion.div
                    aria-hidden="true"
                    className={`card-entry-effect pointer-events-none absolute inset-0 z-10 ${
                      isEntering ? 'is-entering' : ''
                    }`}
                    initial={false}
                    animate={{ opacity: isEntering ? 1 : 0 }}
                    transition={reducedMotion
                      ? { duration: 0 }
                      : { duration: isEntering ? 0.12 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {cards.length > 1 && (
        <div
          className="mt-5 flex justify-center gap-2"
          aria-label="Carousel position"
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onFocusCapture={() => setIsFocusPaused(true)}
          onBlurCapture={event => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsFocusPaused(false);
            }
          }}
        >
          {cards.map((_, cardIndex) => (
            <button
              key={cardIndex}
              type="button"
              onClick={() => handleIndicatorClick(cardIndex)}
              aria-label={`Show card ${cardIndex + 1} of ${cards.length}`}
              aria-current={activeCardIndex === cardIndex ? 'true' : undefined}
              className={`h-2 rounded-full transition-all ${
                activeCardIndex === cardIndex ? 'w-6 bg-cyan-400' : 'w-2 bg-slate-600 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeNav, setActiveNav] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [datasetViewerOpen, setDatasetViewerOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  const touchGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const sections = document.querySelectorAll<HTMLElement>('.portfolio-section:not(#home)');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const cursorGlow = cursorGlowRef.current;
    const touchGlow = touchGlowRef.current;
    const supportsCursorGlow = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    ).matches;
    const supportsTouchGlow = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    let animationFrameId: number | null = null;
    let touchAnimationFrameId: number | null = null;
    let touchX = 0;
    let touchY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let glowX = 0;
    let glowY = 0;
    let hasPointerPosition = false;

    const animateCursorGlow = () => {
      if (!cursorGlow) return;

      const deltaX = pointerX - glowX;
      const deltaY = pointerY - glowY;

      if (Math.abs(deltaX) + Math.abs(deltaY) < 0.5) {
        glowX = pointerX;
        glowY = pointerY;
        animationFrameId = null;
      } else {
        glowX += deltaX * 0.16;
        glowY += deltaY * 0.16;
        animationFrameId = requestAnimationFrame(animateCursorGlow);
      }

      cursorGlow.style.transform = `translate3d(${glowX - 88}px, ${glowY - 88}px, 0)`;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !cursorGlow) return;

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!hasPointerPosition) {
        glowX = pointerX;
        glowY = pointerY;
        hasPointerPosition = true;
        cursorGlow.style.transform = `translate3d(${glowX - 88}px, ${glowY - 88}px, 0)`;
      } else if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(animateCursorGlow);
      }

      cursorGlow.style.opacity = '1';
    };

    const hideCursorGlow = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      hasPointerPosition = false;
      if (cursorGlow) cursorGlow.style.opacity = '0';
    };

    const positionTouchGlow = (touch: Touch) => {
      if (!touchGlow) return;

      touchX = touch.clientX;
      touchY = touch.clientY;
      touchGlow.style.transform = `translate3d(${touchX - 26}px, ${touchY - 26}px, 0)`;
      touchGlow.style.opacity = '1';
    };

    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch || !touchGlow) return;

      positionTouchGlow(touch);
      touchGlow.classList.add('is-touching');
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0] ?? event.changedTouches[0];
      if (!touch || !touchGlow) return;

      touchX = touch.clientX;
      touchY = touch.clientY;
      if (touchAnimationFrameId !== null) return;

      touchAnimationFrameId = requestAnimationFrame(() => {
        touchGlow.style.transform = `translate3d(${touchX - 26}px, ${touchY - 26}px, 0)`;
        touchGlow.style.opacity = '1';
        touchAnimationFrameId = null;
      });
    };

    const hideTouchGlow = () => {
      if (touchAnimationFrameId !== null) {
        cancelAnimationFrame(touchAnimationFrameId);
        touchAnimationFrameId = null;
      }
      if (touchGlow) {
        touchGlow.classList.remove('is-touching');
        touchGlow.style.opacity = '0';
      }
    };

    if (supportsCursorGlow) {
      window.addEventListener('pointermove', handlePointerMove);
      document.addEventListener('pointerleave', hideCursorGlow);
      window.addEventListener('blur', hideCursorGlow);
    }
    if (supportsTouchGlow) {
      window.addEventListener('touchstart', handleTouchStart, { passive: true });
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
      window.addEventListener('touchend', hideTouchGlow, { passive: true });
      window.addEventListener('touchcancel', hideTouchGlow, { passive: true });
    }

    return () => {
      if (supportsCursorGlow) {
        window.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerleave', hideCursorGlow);
        window.removeEventListener('blur', hideCursorGlow);
      }
      if (supportsTouchGlow) {
        window.removeEventListener('touchstart', handleTouchStart);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', hideTouchGlow);
        window.removeEventListener('touchcancel', hideTouchGlow);
      }
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      if (touchAnimationFrameId !== null) cancelAnimationFrame(touchAnimationFrameId);
    };
  }, []);

  const projectsData: Project[] = [
    {
      id: 'cctv-attendance',
      number: '01',
      title: 'AI-Based CCTV Attendance Management System',
      category: 'Artificial Intelligence / Computer Vision',
      categoryTag: 'AI & Computer Vision',
      image: '/images/projects/cctv-attendence.png',
      imageAlt: 'AI CCTV attendance project preview',
      objective: 'Explore automated student attendance management using face recognition and camera-based student identification.',
      description: 'An advanced system architecture designed for automated student identification, verification, and attendance logging via live camera streams and face recognition models.',
      techStack: ['Python', 'Face Recognition', 'OpenCV', 'Firebase / Firestore', 'Node.js', 'Scheduled Tasks'],
      githubUrl: 'https://github.com/godwinjijo789/InsightFace',
      liveUrl: 'https://insight-face-omega.vercel.app/',
      overview: 'This project addresses the tedious nature of traditional roll-call attendance in educational institutions by architecting an automated computer vision attendance framework that reliably identifies students via camera feeds.',
      problemStatement: 'Manual attendance logging consumes 10-15 minutes of every lecture hour, prone to proxy attendance, human recording errors, and delayed reporting to institutional administrators and parents.',
      objectivesList: [
        'Build structured student profile registries with registration numbers, department data, and reference embeddings.',
        'Implement real-time face detection and recognition pipelines from camera streams.',
        'Automate daily attendance logging with secure cloud database synchronization.',
        'Establish administrative dashboards for college, faculty, and reporting.'
      ],
      myRole: 'Lead student developer and system architecture designer responsible for workflow conceptualization, database schema definition, and computer vision pipeline research.',
      architecture: 'Client-server architecture where video frames captured from IP/CCTV cameras are processed via a Python OpenCV + face_recognition worker node, mapping detected face embeddings against a Firestore vector registry, and triggering real-time attendance logs.',
      featuresCompleted: [
        'Student profile management schema design (Firestore)',
        'Face embedding extraction workflow and verification script',
        'Attendance logging database schema with timestamp indexing',
        'Administrative dashboard wireframes and role-based access logic'
      ],
      featuresPlanned: [
        'Automated parent absence SMS/WhatsApp push notifications',
        'Real-time IP camera RTSP stream multi-threading',
        'On-duty and medical leave proof workflow management'
      ],
      challenges: 'Balancing recognition accuracy with processing latency under varying lighting conditions in classroom environments, solved by standardizing image preprocessing and threshold tuning.',
      futureImprovements: [
        'Integration of lightweight Edge AI hardware (Raspberry Pi / Jetson Nano) for decentralized frame processing.',
        'Optimized embedding storage using vector indices for large institutions.'
      ]
    },
    {
      id: 'employee-salary-prediction',
      number: '02',
      title: 'Employee Salary Prediction and Hidden Pattern Discovery',      
      category: 'Machine Learning & Data Analytics',
      categoryTag: 'AI / ML',
      image: '/images/projects/salary-prediction.png',
      imageAlt: 'Employee salary prediction dashboard with machine learning models and data visualization charts',

      objective: 'To predict employee salaries using machine learning techniques and discover hidden patterns in employee data based on experience, education, job roles, and other relevant factors.',

      description: 'An intelligent machine learning and data analytics project designed to predict employee salaries, identify salary trends, and uncover meaningful relationships within workforce datasets.',

      techStack: [
        'Python',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'Matplotlib',
        'Seaborn',
        'Jupyter Notebook'
      ],

      githubUrl: 'https://github.com/godwinjijo789/Employee_Salary_Prediction',
      liveUrl: 'https://salaryscope-emp.streamlit.app/',

      overview: 'Employee Salary Prediction and Hidden Pattern Discovery is a machine learning project that analyzes employee datasets to estimate salary values and identify hidden relationships between professional experience, educational qualifications, job roles, and compensation. The system combines exploratory data analysis, statistical techniques, and predictive modelling to generate meaningful workforce insights.',

      problemStatement: 'Organizations often face difficulties in determining appropriate employee salaries due to variations in experience, education, job roles, and market conditions. Traditional salary estimation methods may overlook important relationships and hidden patterns within employee datasets.',

      objectivesList: [
        'Collect, clean, and preprocess employee salary datasets.',
        'Identify important factors influencing employee salaries.',
        'Develop machine learning models for salary prediction.',
        'Discover hidden patterns and relationships using exploratory data analysis.',
        'Visualize salary distributions, correlations, and workforce trends.',
        'Evaluate prediction models using suitable performance metrics.'
      ],

      myRole: 'Responsible for dataset preprocessing, exploratory data analysis, feature selection, machine learning model development, performance evaluation, and visualization of analytical insights.',

      architecture: 'A Python-based machine learning pipeline consisting of data collection, preprocessing, exploratory data analysis, feature engineering, regression model training, performance evaluation, salary prediction, and hidden pattern visualization.',

      featuresCompleted: [
        'Employee dataset cleaning and preprocessing',
        'Missing value and duplicate record handling',
        'Categorical feature encoding',
        'Exploratory data analysis and statistical visualization',
        'Correlation analysis to identify salary-influencing factors',
        'Salary prediction using regression algorithms',
        'Model evaluation using MAE, RMSE, and R-squared metrics',
        'Hidden pattern discovery through data visualization'
      ],

      featuresPlanned: [
        'Interactive salary prediction web application',
        'Real-time salary estimation based on user inputs',
        'Advanced employee segmentation using clustering algorithms',
        'Interactive workforce analytics dashboard',
        'Salary fairness and pay-gap analysis'
      ],

      challenges: 'Handling missing values, inconsistent salary records, categorical variables, outliers, and differences in salary distributions. Applying suitable preprocessing, feature encoding, and model evaluation techniques to improve prediction reliability.',

      futureImprovements: [
        'Integrating advanced machine learning algorithms such as XGBoost and Gradient Boosting.',
        'Developing an interactive frontend using Streamlit or React.',
        'Expanding the dataset across multiple industries and geographical locations.',
        'Implementing explainable AI techniques to understand salary predictions.',
        'Deploying the prediction system on a cloud platform.',
        'Integrating real-time market salary data for improved predictions.'
      ]
    },
    {
      id: 'movie-audience-review-dataset',
      number: '03',
      title: 'Movie Audience Review Dataset',
      category: 'Data Preparation / Natural Language Processing',
      categoryTag: 'Data Science / NLP',
      image: '/images/projects/movie-reviews.png',
      imageAlt: 'Movie audience review dataset project preview',
      objective: 'Prepare a structured movie audience-review dataset suitable for text-data exploration and future NLP experiments.',
      description: 'A meticulously cleaned and structured dataset comprising 100 audience reviews with fields for review text, audience name, and gender, optimized for EDA and NLP text preprocessing.',
      techStack: ['Python', 'Pandas', 'NLTK', 'Data Preprocessing', 'EDA'],
      githubUrl: 'https://github.com/godwinjijo789/-Sentiment-AI',
      liveUrl: 'https://sentiment-analysis-intelligence.streamlit.app/',
      hasDataset: true,
      overview: 'This project focuses on data collection, cleaning, and structuring of 100 movie audience reviews to form a reliable benchmark for exploratory data analysis and sentiment studies.',
      problemStatement: 'Raw audience feedback gathered from social platforms is unstructured, noisy, and unformatted, making it difficult to run preliminary NLP sentiment classifiers without prior normalization.',
      objectivesList: [
        'Curate a balanced dataset of 100 audience reviews with associated metadata (Audience Name, Gender, Review Text).',
        'Perform data hygiene checks, handling missing values and duplicate records.',
        'Structure the dataset in standard CSV format for Pandas ingestion and tokenization experiments.'
      ],
      myRole: 'Data curator and analyst responsible for dataset collection schema, data cleaning scripts, and exploratory visualization notebooks.',
      architecture: 'Python / Pandas processing pipeline reading raw string records, normalizing text casing, removing special characters, and exporting structured CSV tables.',
      featuresCompleted: [
        'Structured 100-record audience review schema (review, audience_name, gender)',
        'Data cleaning and tokenization preprocessing script',
        'Exploratory data analysis summary metrics (review length distribution, sentiment ratio breakdown)',
        'Interactive CSV preview and download module in portfolio'
      ],
      featuresPlanned: [
        'Expanding dataset size to 500+ records with multi-genre classification',
        'Integrating TF-IDF and Naive Bayes baseline sentiment scoring',
        'Word cloud visualization generator'
      ],
      challenges: 'Ensuring demographic diversity in review sentiments and handling colloquial slang in review text during normalization.',
      futureImprovements: [
        'Publishing the cleaned dataset on Hugging Face and GitHub for student researchers.',
        'Training a fine-tuned distilBERT sentiment classifier on the expanded corpus.'
      ]
    },
    {
      id: 'sana-pets',
      number: '04',
      title: 'Sana Pets',
      category: 'Web Development',
      categoryTag: 'Web Development',
      image: '/images/projects/sana-pets.png',
      imageAlt: 'Sana Pets project preview',
      objective: 'A pet-business website concept for presenting a pet business and its offerings online.',
      description: 'A modern, responsive web application concept crafted for a specialized pet care and services business with administrator access control.',
      techStack: ['React', 'Vite', 'Tailwind CSS', 'Firebase', 'JavaScript'],
      githubUrl: 'https://github.com/godwinjijo789/sana-pets-accessories',
      liveUrl: 'https://sana-pets-accessories.vercel.app/',
      overview: 'Sana Pets provides an elegant digital storefront and service showcase for pet care, grooming, and specialized nutrition offerings.',
      problemStatement: 'Local pet care providers lack professional, fast-loading digital web presence that clearly communicates services without bloated e-commerce carts.',
      objectivesList: [
        'Design a clean, warm, and inviting user interface tailored for pet lovers.',
        'Present pet services, care tips, and consultation booking inquiries cleanly.',
        'Provide secure administrator access for the first two authorized users to update offerings.'
      ],
      myRole: 'Frontend developer and system designer responsible for UI component architecture, Tailwind styling, and Firebase authentication setup.',
      architecture: 'Single-page React application powered by Vite and styled with Tailwind CSS, utilizing Firebase for secure administrator authentication.',
      featuresCompleted: [
        'Responsive mobile-first layout with clean typography',
        'Service showcase grid with detailed descriptions and pricing cards',
        'Secure admin login portal restricted to authorized management accounts',
        'Inquiry contact form with instant validation'
      ],
      featuresPlanned: [
        'Online appointment scheduling calendar integration',
        'Customer review testimonial submission workflow',
        'Pet adoption showcase board'
      ],
      challenges: 'Ensuring seamless mobile responsiveness across varying tablet and phone screen dimensions for media-rich pet galleries.',
      futureImprovements: [
        'Adding multi-language support for regional pet owners.',
        'Real-time chat widget for quick customer consultations.'
      ]
    },
    {
      id: 'online-furniture-catalogue',
      number: '05',
      title: 'Online Furniture Catalogue for a Local Furniture Showroom',
      category: 'Furniture Catalogue',
      categoryTag: 'Online Catalogue',
      image: '/images/projects/furniture-promotion.png',
      imageAlt: 'Furniture showroom promotion project preview',
      objective: 'Develop an online promotion strategy to improve the visibility of a local furniture showroom and attract customer enquiries.',
      description: 'A comprehensive digital marketing and customer acquisition blueprint tailored for a local furniture enterprise seeking online visibility.',
      techStack: ['Digital Marketing', 'Instagram & Facebook Ads', 'Google Business Profile', 'Content Strategy', 'Analytics'],
      githubUrl: 'https://github.com/godwinjijo789/E.T.R-Furniture',
      liveUrl: 'https://etrfurniture.vercel.app/',
      overview: 'A strategic framework outlining digital channels, content calendars, and local SEO tactics to bridge local furniture craftsmanship with digital buyer discovery.',
      problemStatement: 'Traditional furniture showrooms rely entirely on walk-in foot traffic, missing high-intent local buyers who research living room and bedroom setups online before visiting physical stores.',
      objectivesList: [
        'Analyze target customer segments for premium local furniture.',
        'Establish active presence across Instagram, WhatsApp Business, and Google Business Profile.',
        'Design a high-engagement content strategy featuring showroom walkthrough reels and craftsmanship spotlights.',
        'Define key performance indicators (reach, direct WhatsApp enquiries, store visits).'
      ],
      myRole: 'Strategist and researcher formulating channel mix, content messaging, and conversion funnels.',
      architecture: 'Multi-channel acquisition funnel connecting organic social media discovery (Reels/Photos) and Google local search directly to WhatsApp Business consultation chats.',
      featuresCompleted: [
        'Target audience persona and local competitor analysis',
        'Multi-channel marketing mix (Instagram, Facebook, WhatsApp, Google Business)',
        'Content calendar template for showroom walkthroughs and customer testimonials',
        'Performance tracking framework and KPI metrics'
      ],
      featuresPlanned: [
        'A/B testing ad creatives for Meta advertising campaigns',
        'Virtual 360-degree showroom tour integration',
        'Automated WhatsApp FAQ chatbot for instant pricing inquiries'
      ],
      challenges: 'Translating tactile furniture appeal into digital video and photo formats that capture wood grain quality and upholstery comfort.',
      futureImprovements: [
        'Executing a pilot Meta ad campaign with localized geo-targeting within a 25km radius.',
        'Measuring footfall attribution via exclusive in-store discount codes.'
      ]
    }
  ];

  const skillsData = [
    {
      category: 'Programming & Data',
      skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn']
    },
    {
      category: 'AI & Machine Learning',
      skills: ['Machine Learning Fundamentals', 'Exploratory Data Analysis (EDA)', 'Data Preprocessing', 'NLP Fundamentals', 'Computer Vision & Face Recognition', 'TensorFlow Exploration']
    },
    {
      category: 'Web Development',
      skills: ['React', 'Vite', 'Tailwind CSS', 'JavaScript / TypeScript', 'Firebase', 'Supabase']
    },
    {
      category: 'Developer Tools',
      skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Ollama']
    }
  ];

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('godwinjijo789@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const scrollToSection = (id: string) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 font-sans selection:bg-blue-600 selection:text-white antialiased relative overflow-clip">
      <div
        ref={cursorGlowRef}
        aria-hidden="true"
        className="cursor-glow pointer-events-none fixed left-0 top-0 z-[60] h-44 w-44 rounded-full opacity-0 transition-opacity duration-200"
        style={{
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.14) 0%, rgba(59, 130, 246, 0.08) 38%, transparent 72%)',
          transform: 'translate3d(-200px, -200px, 0)',
          willChange: 'transform, opacity'
        }}
      />
      <div
        ref={touchGlowRef}
        aria-hidden="true"
        className="touch-glow pointer-events-none fixed left-0 top-0 z-[60] h-[52px] w-[52px] rounded-full opacity-0 transition-opacity duration-150"
        style={{
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.35) 0%, rgba(34, 211, 238, 0.16) 32%, rgba(59, 130, 246, 0.08) 52%, transparent 74%)',
          transform: 'translate3d(-100px, -100px, 0)',
          willChange: 'transform, opacity'
        }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>
      
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-[#07090E]/90 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-20 flex items-center justify-between gap-4">
          
          {/* Brand wordmark */}
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
            className="group shrink-0"
          >
            <span className="text-sm sm:text-base font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors whitespace-nowrap">
              Godwin Jijo R
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {[
              { id: 'about', label: 'About' },
              { id: 'projects', label: 'Projects' },
              { id: 'skills', label: 'Skills' },
              { id: 'contact', label: 'Contact' }
            ].map(({ id, label }, index) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                aria-current={activeNav === id ? 'location' : undefined}
                style={{ animationDelay: `${index * 70}ms` }}
                className={`nav-link px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeNav === id ? 'text-cyan-300 bg-slate-800/70' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(open => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus-visible:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="lg:hidden border-t border-slate-800 px-4 py-3 sm:px-6">
            {[
              { id: 'about', label: 'About' },
              { id: 'projects', label: 'Projects' },
              { id: 'skills', label: 'Skills' },
              { id: 'contact', label: 'Contact' }
            ].map(({ id, label }, index) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                aria-current={activeNav === id ? 'location' : undefined}
                style={{ animationDelay: `${index * 70}ms` }}
                className={`nav-link w-full px-3 py-3 text-left rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeNav === id ? 'text-cyan-300 bg-slate-800/70' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <MotionConfig reducedMotion="user">
      <main id="main-content" tabIndex={-1}>
        {/* HERO SECTION */}
        <section id="home" className="portfolio-section hero-section relative flex flex-col items-stretch overflow-hidden border-b border-slate-800/60 xl:flex-row xl:items-center">
          <div className="hero-ambient hero-ambient-left" aria-hidden="true" />
          <div className="hero-ambient hero-ambient-right" aria-hidden="true" />

          <div className="hero-layout relative z-10 mx-auto grid w-full max-w-[90rem] grid-cols-1 items-center gap-8 px-6 py-12 sm:px-8 md:gap-10 xl:grid-cols-[minmax(0,1.05fr)_minmax(22rem,1fr)_minmax(0,0.95fr)] xl:gap-8 xl:px-10 xl:py-8">
            <motion.div
              className="order-1 flex flex-col items-center gap-5 text-center xl:mt-8 xl:self-start xl:items-start xl:text-left"
              initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hero-greeting">Hello, I'm</span>

              <h1 className="hero-name">
                <HeroNameReveal />
              </h1>
            </motion.div>

            <HeroPortrait />

            <div className="hero-title-block order-3 flex flex-col items-center gap-3 text-center xl:mt-8 xl:w-full xl:self-start xl:items-start xl:text-left">
              <span aria-hidden="true" className="hero-title-kicker">Aspiring</span>
              <h2 className="hero-professional-title">
                <span className="sr-only">Aspiring Data Scientist &amp; AI Developer</span>
                <span aria-hidden="true" className="hero-professional-lines">
                  <SlidingTitleLine text="Data Scientist" className="hero-title-data" delay={0.08} />
                  <SlidingTitleLine text="& AI Developer" className="hero-title-role" delay={0.28} />
                </span>
              </h2>
            </div>
          </div>

          <div className="hero-footer">
            <nav className="hero-social-rail" aria-label="Social profiles">
              {[
                { label: 'LinkedIn', href: 'https://linkedin.com', icon: <Linkedin className="h-5 w-5" /> },
                { label: 'GitHub', href: 'https://github.com/godwinjijo789', icon: <Github className="h-5 w-5" /> },
                { label: 'Instagram', href: 'https://instagram.com/godwi_njijo', icon: <Instagram className="h-5 w-5" /> }
              ].map(({ label, href, icon }, index) => (
                <a key={label} className="hero-social-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <span className="hero-social-icon" style={{ animationDelay: `${index * 150}ms` }}>
                    {icon}
                  </span>
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => setResumeModalOpen(true)}
              className="hero-resume-link"
            >
              <span>Resume</span>
              <FileText className="h-[18px] w-[18px]" />
            </button>
          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section id="about" className="portfolio-section pt-10 pb-16 md:pt-14 md:pb-20 border-b border-slate-800/60 bg-[#0A0E17]/50">
          <div className="section-content max-w-7xl mx-auto px-6">
            
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_240px] items-center gap-8 mb-10 md:mb-12">
              <motion.div {...scrollReveal('left')} className="max-w-3xl">
                <span className="text-xs font-mono text-cyan-400 tracking-wider">01 // ABOUT ME</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
                  Curious Mind. Practical Builder.
                </h2>
                <p className="text-slate-400 text-base mt-4 leading-relaxed">
                  As a third-year undergraduate specializing in Artificial Intelligence and Data Science at Mohamed Sathak A.J. College of Engineering, Chennai. I bridge theoretical concepts with hands-on technical execution.
                  
                </p>
              </motion.div>

              <motion.div {...scrollReveal('right')} className="relative justify-self-center md:justify-self-end">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 opacity-50 blur-md" />
                <img
                  src="/images/profile.jpeg"
                  alt="Godwin Jijo R"
                  className="relative w-52 h-52 sm:w-56 sm:h-56 rounded-2xl object-cover object-top border-2 border-slate-700 shadow-2xl"
                />
              </motion.div>
            </div>

            <ResponsiveCardCarousel direction="right" desktopCards={3}>
              {[
                {
                  icon: <Cpu className="w-6 h-6" />,
                  title: "AI & Machine Learning",
                  desc: "Exploring core machine learning algorithms, computer vision pipelines, face recognition architecture, and exploratory data analysis."
                },
                {
                  icon: <Database className="w-6 h-6" />,
                  title: "Data Cleaning & EDA",
                  desc: "Specializing in data preparation, exploratory data analysis, handling datasets, and structuring raw text and numerical records for experiments."
                },
                {
                  icon: <Globe className="w-6 h-6" />,
                  title: "Web Apps & Automation",
                  desc: "Building full-stack web applications using React, Vite, Tailwind CSS, and writing Python automation scripts that solve repetitive workflows."
                }
              ].map((card, idx) => (
                <motion.div 
                  key={idx}
                  className="h-full p-8 rounded-2xl bg-[#0D121F] border border-slate-800 flex flex-col gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white">{card.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </ResponsiveCardCarousel>

          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="portfolio-section py-16 md:py-20 border-b border-slate-800/60">
          <div className="section-content max-w-7xl mx-auto px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-6">
              <div>
                <span className="text-xs font-mono text-cyan-400 tracking-wider">02 // PORTFOLIO</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
                  Featured Projects
                </h2>
                <p className="text-slate-400 text-sm mt-2">
                  Explore practical systems, data tools, and applications I have researched and built.
                </p>
              </div>

            </div>

            {/* Projects Grid */}
            <ResponsiveCardCarousel direction="left" className="w-full" desktopCards={3}>
              {projectsData.map((project) => (
                <motion.div 
                  key={project.id}
                  whileHover={{ y: -4 }}
                  className="group h-full min-h-[440px] rounded-2xl bg-[#0D121F] border border-slate-800 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all p-8 flex flex-col justify-between shadow-xl"
                >
                  <div className="flex flex-col gap-4">
                    
                    <div className="flex justify-center -mx-8 -mt-8 mb-1 overflow-hidden rounded-t-2xl border border-slate-800/80 bg-[#080C15]">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-40 w-full object-cover sm:h-44"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-cyan-400 font-bold">{project.number}</span>
                      <span className="text-xs text-slate-400">{project.categoryTag}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-slate-400 font-mono">
                      {project.techStack.slice(0, 3).map((tech, i) => (
                        <React.Fragment key={tech}>
                          <span>{tech}</span>
                          {i < Math.min(project.techStack.length, 3) - 1 && <span className="text-slate-600">·</span>}
                        </React.Fragment>
                      ))}
                      {project.techStack.length > 3 && <span className="text-slate-500">+{project.techStack.length - 3} more</span>}
                    </div>

                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-800/80 grid grid-cols-3 items-center gap-2">
                    <button
                      onClick={() => setSelectedProject(project)}
                      aria-label={`About ${project.title}`}
                      className="justify-self-start text-sm font-semibold text-slate-200 hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>About</span>
                    </button>

                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Preview ${project.title} (opens in a new tab)`}
                        className="justify-self-center px-3.5 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-200 text-sm font-semibold transition-colors inline-flex items-center gap-2"
                      >
                        <span>Preview</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${project.title} (opens in a new tab)`}
                        title="GitHub repository"
                        className="justify-self-end p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </ResponsiveCardCarousel>

          </div>
        </section>

        {/* EXPERIENCE & EDUCATION SECTION */}
        <section id="experience" className="portfolio-section py-16 md:py-20 border-b border-slate-800/60 bg-[#0A0E17]/50">
          <div className="section-content max-w-7xl mx-auto px-6">
            
            <div className="max-w-3xl mb-10 md:mb-12">
              <span className="text-xs font-mono text-cyan-400 tracking-wider">03 // TIMELINE</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
                Experience & Education
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                My academic journey and technical engagements in AI & Data Science.
              </p>
            </div>

            <div className="max-w-4xl relative border-l border-slate-800 ml-4 md:ml-8 pl-6 md:pl-10 space-y-8 md:space-y-10">
              
              {/* Education Entry */}
              <div className="relative">
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#07090E]" />
                <EducationScrollCard
                  direction="left"
                  className="relative p-8 rounded-2xl bg-[#0D121F] border border-slate-800 flex flex-col gap-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono text-cyan-400">III Year Undergraduate</span>
                    <span className="text-xs text-slate-400">Chennai, Tamil Nadu, India</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">B.Tech in Artificial Intelligence and Data Science</h3>
                  <p className="text-sm font-medium text-slate-300">Mohamed Sathak A.J. College of Engineering</p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Currently pursuing third-year studies focusing on machine learning foundations, data structures, statistics, exploratory data analysis, and practical software engineering.
                  </p>
                </EducationScrollCard>
              </div>

              {/* Event Coordination Entry */}
              <div className="relative">
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-[#07090E]" />
                <EducationScrollCard
                  direction="right"
                  className="relative p-8 rounded-2xl bg-[#0D121F] border border-slate-800 flex flex-col gap-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono text-blue-400">Technical Leadership</span>
                    <span className="text-xs text-slate-400">2026 - 2027</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">Event Coordinator — CloudSphere & Thamizh Hack Fest 2026</h3>
                  <p className="text-sm font-medium text-slate-300">College Technical Symposium & Hackathon</p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Coordinated technical registrations, participant communications, team organization, and logistics for CloudSphere and Thamizh Hack Fest 2026, ensuring seamless event execution and fostering collaborative student coding environments.
                  </p>
                </EducationScrollCard>
              </div>

              {/* Internships Placeholder */}
              <div className="relative">
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-700 border-4 border-[#07090E]" />
                <EducationScrollCard
                  direction="left"
                  className="relative p-8 rounded-2xl bg-[#0D121F]/60 border border-slate-800/80 flex flex-col gap-3"
                >
                  <span className="text-xs font-mono text-slate-400">Upcoming Opportunities</span>
                  <h3 className="text-lg font-bold text-slate-300">AI/ML, Data Science, or Data Analyst Internship</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Seeking internship roles where I can apply my foundational skills in Python, data preprocessing, machine learning, and web development to contribute to impactful real-world projects.
                  </p>
                </EducationScrollCard>
              </div>

            </div>

          </div>
        </section>

        {/* SKILLS & TOOLS SECTION */}
        <section id="skills" className="portfolio-section py-16 md:py-20 border-b border-slate-800/60">
          <div className="section-content max-w-7xl mx-auto px-6">
            
            <motion.div {...scrollReveal('up')} className="max-w-3xl mb-10 md:mb-12">
              <span className="text-xs font-mono text-cyan-400 tracking-wider">04 // CAPABILITIES</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
                Skills & Tools
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Technologies and tools I have explored and utilized in my coursework and projects.
              </p>
            </motion.div>

            <ResponsiveCardCarousel direction="right" desktopCards={4}>
              {skillsData.map((group, idx) => (
                <div
                  key={idx}
                  className="h-full p-8 rounded-2xl bg-[#0D121F] border border-slate-800 flex flex-col gap-6"
                >
                  <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3">
                    {group.category}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {group.skills.map((skill, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-2.5 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </ResponsiveCardCarousel>

          </div>
        </section>

        {/* ACHIEVEMENTS & ACTIVITIES SECTION */}
        <section id="achievements" className="portfolio-section py-16 md:py-20 border-b border-slate-800/60 bg-[#0A0E17]/50">
          <div className="section-content max-w-7xl mx-auto px-6">
            
            <motion.div {...scrollReveal('up')} className="max-w-3xl mb-10 md:mb-12">
              <span className="text-xs font-mono text-cyan-400 tracking-wider">05 // RECOGNITION</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
                Achievements & Activities
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Verified leadership, event coordination, and technical participation.
              </p>
            </motion.div>

            <ResponsiveCardCarousel direction="left" desktopCards={2}>
              
              <div className="h-full p-8 rounded-2xl bg-[#0D121F] border border-slate-800 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Event Coordination — Thamizh Hack Fest 2026</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Managed participant registrations, team check-ins, communication workflows, and venue coordination for Thamizh Hack Fest 2026, facilitating a collaborative environment for student innovators.
                </p>
              </div>

              <div className="h-full p-8 rounded-2xl bg-[#0D121F] border border-slate-800 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Technical Symposium Lead — CloudSphere</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Coordinated technical events, workshops, and coding challenges for CloudSphere, ensuring smooth operations and engaging participant experiences.
                </p>
              </div>

            </ResponsiveCardCarousel>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" aria-labelledby="contact-heading" className="contact-last-section portfolio-section relative isolate overflow-hidden border-b border-slate-800/60 bg-[#08111F] py-20 sm:py-24 md:py-28 lg:py-10">
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
          <div className="section-content relative z-10 mx-auto max-w-7xl px-6">
            <motion.div {...scrollReveal('up')} className="text-center">
              <h2 id="contact-heading" className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Contact Me
              </h2>
              <p className="mt-3 text-lg font-medium text-slate-300 sm:text-xl">
                Let's turn data into meaningful insights.
              </p>
              <button
                type="button"
                onClick={copyEmailToClipboard}
                className="group mt-6 inline-flex min-w-48 items-center justify-center gap-2.5 rounded-full border border-cyan-300 bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-[0_8px_28px_rgba(6,182,212,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:from-cyan-300 hover:to-blue-400 hover:shadow-[0_10px_36px_rgba(6,182,212,0.35)] active:translate-y-0"
                aria-label={copiedEmail ? 'Email address copied' : 'Copy email address'}
              >
                {copiedEmail ? 'Email copied' : 'Copy email'}
                {copiedEmail ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4 transition-transform group-hover:scale-110" />}
              </button>
            </motion.div>

            <div className="mt-20 grid gap-12 text-center sm:mt-24 sm:gap-8 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-10">
              <motion.div {...scrollReveal('left')}>
                <h3 className="text-xl font-bold text-cyan-300">Email</h3>
                <a
                  href="mailto:godwinjijo789@gmail.com"
                  className="mt-2 inline-block break-all text-base font-medium text-slate-200 transition-colors hover:text-cyan-300 sm:text-lg"
                >
                  godwinjijo789@gmail.com
                </a>

                <h3 className="mt-8 text-xl font-bold text-cyan-300">Location</h3>
                <p className="mt-2 text-base font-medium text-slate-300 sm:text-lg">Chennai, Tamil Nadu, India</p>
              </motion.div>

              <motion.div {...scrollReveal('left', 0.1)}>
                <h3 className="text-xl font-bold text-cyan-300">Social Media</h3>
                <ul className="mt-2 space-y-1.5">
                  <li>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link inline-flex items-center gap-2 text-lg font-medium text-slate-200 transition-colors hover:text-cyan-300"
                    >
                      LinkedIn <ArrowUpRight className="social-arrow h-4 w-4" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/godwinjijo789"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link inline-flex items-center gap-2 text-lg font-medium text-slate-200 transition-colors hover:text-cyan-300"
                    >
                      GitHub <ArrowUpRight className="social-arrow h-4 w-4" />
                    </a>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                {...scrollReveal('right', 0.15)}
                className="md:col-span-2 md:mx-auto md:w-full md:max-w-lg lg:col-span-1 lg:max-w-none"
              >
                <h3 className="text-xl font-bold text-cyan-300">Write Me &amp; We’ll Talk</h3>
                <ul className="mt-3 space-y-1.5">
                  <li>
                    <a
                      href="https://wa.me/919345525709"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link inline-flex items-center gap-2 text-lg font-medium text-slate-200 transition-colors hover:text-cyan-300"
                    >
                      <Phone className="h-4 w-4" /> WhatsApp <ArrowUpRight className="social-arrow h-4 w-4" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/godwi_njijo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link inline-flex items-center gap-2 text-lg font-medium text-slate-200 transition-colors hover:text-cyan-300"
                    >
                      <Instagram className="h-4 w-4" /> Instagram <ArrowUpRight className="social-arrow h-4 w-4" />
                    </a>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      </MotionConfig>

      {/* FOOTER */}
      <footer className="portfolio-footer bg-[#05070B] border-t border-slate-800 py-12 lg:py-6">
        <div className="max-w-7xl mx-auto px-6 flex justify-center">
          <div className="flex flex-col items-center gap-1 text-xs text-slate-500">
            <span>
              All Rights Reserved By <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text font-semibold text-transparent">Godwin Jijo</span>
            </span>
            <span>© 2026</span>
          </div>
        </div>
      </footer>

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-[#0D121F] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            
            <div className="sticky top-0 z-10 bg-[#0D121F] border-b border-slate-800 p-6 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 font-bold">PROJECT {selectedProject.number}</span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/60 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#07090E]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="block h-auto max-h-[65vh] w-full object-contain"
                />
              </div>

              <div>
                <h4 className="text-xs font-mono text-cyan-400 tracking-wider mb-2">01. OVERVIEW</h4>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{selectedProject.description}</p>
                <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">{selectedProject.overview}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-cyan-400 tracking-wider mb-2">02. PROBLEM STATEMENT</h4>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{selectedProject.problemStatement}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-cyan-400 tracking-wider mb-2">03. OBJECTIVES</h4>
                <ul className="grid grid-cols-1 gap-2.5 mt-2">
                  {selectedProject.objectivesList.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-[#07090E] border border-slate-800">
                  <h4 className="text-xs font-mono text-cyan-400 tracking-wider mb-2">04. MY ROLE</h4>
                  <p className="text-sm text-slate-300">{selectedProject.myRole}</p>
                </div>
                <div className="p-5 rounded-xl bg-[#07090E] border border-slate-800">
                  <h4 className="text-xs font-mono text-cyan-400 tracking-wider mb-2">05. TECHNOLOGY STACK</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedProject.techStack.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-slate-200 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono text-cyan-400 tracking-wider mb-2">06. ARCHITECTURE & WORKFLOW</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{selectedProject.architecture}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-[#07090E] border border-slate-800">
                  <h4 className="text-xs font-mono text-emerald-400 tracking-wider mb-3">07. FEATURES COMPLETED</h4>
                  <ul className="space-y-2">
                    {selectedProject.featuresCompleted.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-5 rounded-xl bg-[#07090E] border border-slate-800">
                  <h4 className="text-xs font-mono text-amber-400 tracking-wider mb-3">08. FEATURES PLANNED</h4>
                  <ul className="space-y-2">
                    {selectedProject.featuresPlanned.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono text-cyan-400 tracking-wider mb-2">09. CHALLENGES & LEARNINGS</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{selectedProject.challenges}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-cyan-400 tracking-wider mb-2">10. FUTURE IMPROVEMENTS</h4>
                <ul className="space-y-2 mt-2">
                  {selectedProject.futureImprovements.map((imp, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                <div className="pt-6 border-t border-slate-800 flex items-center gap-4">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-2 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View GitHub Repository</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}

            </div>

          </div>
        </div>
      )}

      {/* DATASET PREVIEW MODAL */}
      {datasetViewerOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-[#0D121F] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            
            <div className="sticky top-0 z-10 bg-[#0D121F] border-b border-slate-800 p-6 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 font-bold">PROJECT 04 DATASET</span>
                <h3 className="text-xl font-extrabold text-white mt-1">Movie Audience Review Dataset (100 Records)</h3>
              </div>
              <button
                onClick={() => setDatasetViewerOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/60 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <p className="text-sm text-slate-300">
                Previewing structured review records with fields: <code className="text-cyan-400 font-mono">review_id</code>, <code className="text-cyan-400 font-mono">audience_name</code>, <code className="text-cyan-400 font-mono">gender</code>, and <code className="text-cyan-400 font-mono">review_text</code>.
              </p>

              <div className="border border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-[#07090E] text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="p-3">ID</th>
                      <th className="p-3">Audience Name</th>
                      <th className="p-3">Gender</th>
                      <th className="p-3">Review Text</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {[
                      { id: 1, name: 'Aarav Sharma', gender: 'Male', text: 'An absolute cinematic masterpiece with brilliant storytelling and stunning visuals.' },
                      { id: 2, name: 'Priya Patel', gender: 'Female', text: 'Engaging plot twists and fantastic lead performances kept me hooked throughout.' },
                      { id: 3, name: 'Rahul Verma', gender: 'Male', text: 'Decent pacing, though the second half felt slightly rushed in resolution.' },
                      { id: 4, name: 'Ananya Iyer', gender: 'Female', text: 'Breathtaking cinematography and phenomenal background score. Highly recommended!' },
                      { id: 5, name: 'Karthik Kumar', gender: 'Male', text: 'A thoughtful exploration of futuristic themes with strong emotional depth.' }
                    ].map(row => (
                      <tr key={row.id} className="hover:bg-slate-800/30">
                        <td className="p-3 text-cyan-400">#{row.id}</td>
                        <td className="p-3 font-semibold text-white">{row.name}</td>
                        <td className="p-3 text-slate-400">{row.gender}</td>
                        <td className="p-3 text-slate-300 font-sans">{row.text}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between items-center pt-4">
                <span className="text-xs text-slate-500 font-mono">Showing sample of 5 / 100 records</span>
                <button
                  onClick={() => {
                    const csvContent = "data:text/csv;charset=utf-8,review_id,audience_name,gender,review_text\n1,Aarav Sharma,Male,An absolute cinematic masterpiece.\n2,Priya Patel,Female,Engaging plot twists and fantastic lead performances.\n3,Rahul Verma,Male,Decent pacing, though the second half felt rushed.";
                    const encodedUri = encodeURI(csvContent);
                    const link = document.createElement("a");
                    link.setAttribute("href", encodedUri);
                    link.setAttribute("download", "movie_audience_reviews_sample.csv");
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CSV Sample</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* RESUME MODAL */}
      {resumeModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-[#0D121F] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            
            <div className="sticky top-0 z-10 bg-[#0D121F] border-b border-slate-800 p-6 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 font-bold">CURRICULUM VITAE</span>
                <h3 className="text-xl font-extrabold text-white mt-1">Godwin Jijo R — AI & Data Science</h3>
              </div>
              <button
                onClick={() => setResumeModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/60 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 flex-1 min-h-0 flex flex-col gap-4">
              <iframe
                src="/Godwin_Jijo_R_Resume.pdf"
                title="Godwin Jijo R resume"
                className="w-full flex-1 min-h-[50vh] rounded-lg border border-slate-700 bg-white"
              />
              <div className="flex justify-end">
                <a
                  href="/Godwin_Jijo_R_Resume.pdf"
                  download="Godwin_Jijo_R_Resume.pdf"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

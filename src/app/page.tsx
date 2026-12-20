'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  ArrowUpRight,
  Cpu,
  GraduationCap,
  Mail,
  Rocket,
  Terminal,
  Wrench,
} from 'lucide-react';

import PillNav from '@/components/PillNav';
import TechText from '@/components/TechText';
import TextLoop from '@/components/TextLoop';
import DepthText from '@/components/DepthText';
import CircularText from '@/components/CircularText';
import Shuffle from '@/components/Shuffle';
import RotatingText from '@/components/RotatingText';
import ScrollVelocity from '@/components/ScrollVelocity';
import TrueFocus from '@/components/TrueFocus';
import CurvedInput from '@/components/CurvedInput';
import TargetCursor from '@/components/TargetCursor';
import LogoLoop from '@/components/LogoLoop';
import SpotlightCard from '@/components/SpotlightCard';
import StarBorder from '@/components/StarBorder';
import ShinyText from '@/components/ShinyText';
import DecryptedText from '@/components/DecryptedText';
import Dock, { type DockItemData } from '@/components/Dock';
import Magnet from '@/components/Magnet';
import CountUp from '@/components/CountUp';
import GlareHover from '@/components/GlareHover';
import GlitchText from '@/components/GlitchText';
import BlurText from '@/components/BlurText';
import PixelCard from '@/components/PixelCard';
import FuzzyText from '@/components/FuzzyText';
import ClickSpark from '@/components/ClickSpark';
import AnimatedContent from '@/components/AnimatedContent';
import ScrollReveal from '@/components/ScrollReveal';
import ScrambledText from '@/components/ScrambledText';
import SplitText from '@/components/SplitText';
import Crosshair from '@/components/Crosshair';

import {
  EDUCATION,
  EXPERIENCES,
  HARDWARE_BUILDS,
  NAV_ITEMS,
  PROFILE,
  SKILL_DOMAINS,
  SOCIAL_LINKS,
  SOFT_SKILLS,
  TECH_LOGOS_ROW_1,
  TECH_LOGOS_ROW_2,
} from '@/data/profile';

const Lanyard = dynamic(() => import('@/components/Lanyard'), { ssr: false });
const HalftoneReveal = dynamic(() => import('@/components/HalftoneReveal'), { ssr: false });
const DotGrid = dynamic(() => import('@/components/DotGrid'), { ssr: false });
const Waves = dynamic(() => import('@/components/Waves'), { ssr: false });
const ElectricBorder = dynamic(() => import('@/components/ElectricBorder'), { ssr: false });
const LightRays = dynamic(() => import('@/components/LightRays'), { ssr: false });
const LetterGlitch = dynamic(() => import('@/components/LetterGlitch'), { ssr: false });
const Beams = dynamic(() => import('@/components/Beams'), { ssr: false });
const Particles = dynamic(() => import('@/components/Particles'), { ssr: false });
const Dither = dynamic(() => import('@/components/Dither'), { ssr: false });
const MetaBalls = dynamic(() => import('@/components/MetaBalls'), { ssr: false });

function ContactSignalForm() {
  const [contactInput, setContactInput] = useState('');
  const [contactFeedback, setContactFeedback] = useState<string | null>(null);

  const handleContactSubmit = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    const subject = encodeURIComponent('Portfolio Inquiry — Md. Shariar Islam Mrida');
    const body = encodeURIComponent(
      `Hi Shariar,\n\n${trimmed}\n\nSent via your portfolio website.`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setContactFeedback(
      `Opening mail client for "${trimmed.slice(0, 48)}${trimmed.length > 48 ? '...' : ''}"`
    );
    setContactInput('');
  };

  return (
    <div className="w-full max-w-[520px] flex flex-col items-center gap-3 pt-1 sm:pt-2">
      <CurvedInput
        value={contactInput}
        onChange={setContactInput}
        onSubmit={handleContactSubmit}
        placeholder="Enter your email or inquiry..."
        buttonText="Send Message"
        type="text"
        ariaLabel="Send a message to Md. Shariar Islam Mrida"
        theme="dark"
        width="100%"
        bend={26}
        height={64}
        cornerRadius={18}
        borderWidth={1.5}
        fontSize={15}
        backgroundColor="#0a0a0a"
        textColor="#ffffff"
        placeholderColor="#71717a"
        borderColor="#ffffff"
        buttonColor="#ffffff"
        buttonTextColor="#050505"
        shadowSize="lg"
        showButton
        showIcon
        className="cursor-target w-full"
      />
      {contactFeedback && (
        <p className="font-[family-name:var(--font-mono)] text-xs text-white">
          {contactFeedback}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('#home');
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({ home: true });
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    const visIds = [...ids, 'manifesto'];
    const visObserver = new IntersectionObserver(
      (entries) => {
        setVisibleSections((prev) => {
          let changed = false;
          const next = { ...prev };
          for (const entry of entries) {
            const id = entry.target.id;
            if (next[id] !== entry.isIntersecting) {
              next[id] = entry.isIntersecting;
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },
      { rootMargin: '100px 0px 100px 0px', threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });

    visIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) visObserver.observe(el);
    });

    return () => {
      navObserver.disconnect();
      visObserver.disconnect();
    };
  }, []);

  const dockItems: DockItemData[] = useMemo(
    () =>
      SOCIAL_LINKS.map((social) => ({
        label: social.label,
        icon: (
          <img
            src={social.icon}
            alt={social.label}
            className="w-[56%] h-[56%] object-contain"
            draggable={false}
          />
        ),
        onClick: () => {
          if (social.href.startsWith('mailto:')) {
            window.location.href = social.href;
          } else {
            window.open(social.href, '_blank', 'noopener,noreferrer');
          }
        },
        className: 'cursor-target',
      })),
    []
  );

  return (
    <ClickSpark
      sparkColor={['#ffffff', '#d4d4d8']}
      sparkSize={12}
      sparkRadius={22}
      sparkCount={10}
      duration={420}
      shape="streak"
      ring
      glow={0.35}
      className="relative min-h-screen bg-[#050505] text-[#fafafa] overflow-x-clip"
    >
      {/* Global React Bits Target Cursor (blendMode="normal" so brackets stay crisp on PillNav & white pills) */}
      <TargetCursor
        targetSelector=".cursor-target, nav a, nav button, a, button, [role='button'], input"
        cursorColor="#ffffff"
        cursorColorOnTarget="#ffffff"
        spinDuration={3}
        hoverDuration={0.18}
        parallaxOn
        hideDefaultCursor
        size={34}
        cornerSize={11}
        thickness={2.5}
        padding={5}
        blendMode="normal"
        showLabel
        clickEffect
      />

      {/* Global Free React Bits Interactive WebGL2 DotGrid Backdrop (Monochrome, DPR=1 for 60fps) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <DotGrid
          dotSize={3.2}
          gap={34}
          baseColor="#27272a"
          activeColor="#ffffff"
          proximity={135}
          strength={0.85}
          swell={0.8}
          glow={0.35}
          fade={0.3}
          opacity={0.36}
          dpr={1}
          mouseInteraction
          clickShock={false}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.04),transparent_50%)]" />
      </div>

      {/* Floating React Bits PillNav (Pure Black & White Glass) */}
      <header className="fixed top-[max(0.75rem,env(safe-area-inset-top))] sm:top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 pointer-events-none">
        <div className="w-full max-w-5xl flex justify-center pointer-events-none">
          <PillNav
            className="pointer-events-auto"
            logo={
              <span className="inline-flex items-center justify-center font-[family-name:var(--font-mono)] text-[10px] font-extrabold tracking-tight leading-none text-white">
                MSIM
              </span>
            }
            logoAlt="Md. Shariar Islam Mrida"
            logoHref="#home"
            items={NAV_ITEMS}
            activeHref={activeSection}
            onItemClick={(item) => {
              if (item.href) setActiveSection(item.href);
            }}
            theme="dark"
            layout="split"
            size="md"
            surface="glass"
            hoverEffect="glide"
            indicator="dot"
            barColor="rgba(10, 10, 10, 0.84)"
            textColor="rgba(228, 228, 231, 0.72)"
            highlightColor="#ffffff"
            highlightTextColor="#050505"
            bounce={0.28}
            stretch={0.25}
            intro
            style={
              {
                '--pn-surface': 'rgba(10, 10, 10, 0.84)',
                '--pn-solid': '#0a0a0a',
                '--pn-edge': 'rgba(255, 255, 255, 0.16)',
                '--pn-rim': 'rgba(255, 255, 255, 0.10)',
                '--pn-dot': '#ffffff',
                '--pn-strong': '#ffffff',
                '--pn-tile': 'linear-gradient(180deg, #18181b 0%, #09090b 100%)',
                '--pn-shadow':
                  '0 20px 44px -18px rgba(0, 0, 0, 0.95), 0 0 20px -10px rgba(255, 255, 255, 0.18)',
              } as React.CSSProperties
            }
          />
        </div>
      </header>

      {/* Floating React Bits Dock Bar for All 9 Social Links (Pure Black & White Theme) */}
      <div className="fixed inset-x-0 bottom-[env(safe-area-inset-bottom)] h-28 sm:h-32 z-50 pointer-events-none">
        <Dock
          items={dockItems}
          position="bottom"
          theme="dark"
          baseItemSize={46}
          magnification={68}
          distance={150}
          panelHeight={62}
          gap={10}
          roundness={0.55}
          bounce
          tiles
          showLabels
          accentColor="#ffffff"
          className="pointer-events-auto"
          style={
            {
              '--dock-panel': 'rgba(10, 10, 10, 0.84)',
              '--dock-panel-edge': 'rgba(255, 255, 255, 0.16)',
              '--dock-panel-highlight': 'rgba(255, 255, 255, 0.10)',
              '--dock-panel-shadow':
                '0 20px 44px -18px rgba(0, 0, 0, 0.95), 0 0 20px -10px rgba(255, 255, 255, 0.16)',
              '--dock-tile': 'linear-gradient(180deg, #1a1a1d 0%, #0a0a0c 100%)',
              '--dock-tile-edge': 'rgba(255, 255, 255, 0.12)',
              '--dock-tile-highlight': 'rgba(255, 255, 255, 0.14)',
              '--dock-tile-shadow': '0 4px 12px -4px rgba(0, 0, 0, 0.85)',
              '--dock-ink': '#ffffff',
              '--dock-label': '#0a0a0a',
              '--dock-label-ink': '#ffffff',
              '--dock-dot': '#ffffff',
            } as React.CSSProperties
          }
        />
      </div>

      <main className="relative z-10">
        {/* ==================== HERO SECTION ==================== */}
        <section
          id="home"
          className="relative min-h-screen flex items-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 md:px-12 overflow-visible"
        >
          {/* React Bits Monochrome Volumetric LightRays Backdrop (Only active when Hero is in view) */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            {visibleSections.home && (
              <LightRays
                raysOrigin="top-center"
                raysColor="#ffffff"
                raysSpeed={0.75}
                lightSpread={1.1}
                rayLength={1.6}
                followMouse
                mouseInfluence={0.16}
                opacity={0.32}
                maxDevicePixelRatio={1}
                className="w-full h-full"
              />
            )}
          </div>

          {/* Full-Width 3D Lanyard Canvas (Desktop only — single Three.js instance) */}
          {isDesktop === true && (
            <div className="hidden lg:block absolute inset-0 w-full h-full z-20 pointer-events-auto">
              <Lanyard
                frontImage={PROFILE.lanyardFront}
                backImage={PROFILE.lanyardBack}
                strapImage={PROFILE.lanyardStrap}
                imageFit="cover"
                cardColor="#09090b"
                orientation="portrait"
                finish="matte"
                cornerRadius={0.3}
                size={0.44}
                anchor="right"
                strapLength={0.44}
                strapColor="#09090b"
                metal="silver"
                gravity={1}
                damping={0.5}
                breeze={0.5}
                interactive
                intro
                className="w-full h-full"
              />
            </div>
          )}

          <div className="relative z-30 pointer-events-none max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Identity Column */}
            <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 min-w-0">
              <StarBorder
                as="a"
                href="#about"
                color="#d4d4d8"
                trailColor="#52525b"
                duration={4.4}
                radius={999}
                hover="brighten"
                theme="dark"
                backgroundColor="#0a0a0a"
                className="cursor-target pointer-events-auto self-start max-w-full flex-wrap text-sm font-semibold"
                data-cursor-label="PROFILE"
              >
                {PROFILE.statusLine.split(' • ').map((segment, idx) => (
                  <span key={segment} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span className="relative flex h-1.5 w-1.5 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-70" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
                      </span>
                    )}
                    <DecryptedText
                      text={segment}
                      animateOn="inViewHover"
                      sequential
                      revealDirection="start"
                      speed={28}
                      scrambleColor="#ffffff"
                      className="text-sm font-semibold text-white"
                    />
                  </span>
                ))}
              </StarBorder>

              {/* Semantic H1 for Search Engine Indexing (TechText renders on Canvas) */}
              <h1 className="sr-only">
                Md. Shariar Islam Mrida (Shariar Mrida) — AI, Machine Learning, Deep Learning, Web &amp; App Developer | CSE, North South University | EpiderAI, InverseMe, The Scientific Classroom (TSC), NSU ACM SC
              </h1>

              {/* React Bits TechText Hero Display */}
              <div className="pointer-events-auto w-full h-[76px] sm:h-[120px] md:h-[155px] -ml-1">
                <TechText
                  text={PROFILE.name}
                  fontWeight={700}
                  fontSize={58}
                  color="#ffffff"
                  accentColor="#d4d4d8"
                  align="left"
                  reach={180}
                  reveal="letter"
                  specks={16}
                  selection
                  labels
                  draggable
                  sweep
                  clickKick
                  intro="assemble"
                  className="w-full h-full"
                />
              </div>

              {/* React Bits RotatingText Role Switcher */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-base sm:text-xl md:text-2xl font-medium text-zinc-400 min-w-0">
                <span className="font-[family-name:var(--font-mono)] text-[11px] sm:text-xs uppercase tracking-widest text-zinc-300 border border-white/15 rounded-md px-2 sm:px-2.5 py-1">
                  Role
                </span>
                <RotatingText
                  texts={PROFILE.roles}
                  effect="blur"
                  direction="up"
                  rotationInterval={2800}
                  staggerDuration={0.025}
                  staggerFrom="first"
                  mainClassName="inline-flex text-white font-semibold"
                />
              </div>

              <BlurText
                text={PROFILE.tagline}
                animateBy="words"
                direction="bottom"
                delay={35}
                blur={6}
                distance={14}
                className="text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl"
              />

              {/* React Bits Magnet + StarBorder CTA Row */}
              <div className="pointer-events-auto flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
                <Magnet padding={55} magnetStrength={2.8} scale={1.03}>
                  <StarBorder
                    as="a"
                    href="#experience"
                    color="#ffffff"
                    trailColor="#71717a"
                    duration={3.8}
                    radius={999}
                    sparkle
                    hover="lap"
                    theme="dark"
                    backgroundColor="#0c0c0c"
                    className="cursor-target text-sm font-semibold"
                    data-cursor-label="EXPLORE"
                  >
                    <Rocket className="w-4 h-4 text-white" />
                    <span>View Experience</span>
                  </StarBorder>
                </Magnet>

                <Magnet padding={55} magnetStrength={2.8} scale={1.03}>
                  <StarBorder
                    as="a"
                    href="https://github.com/shariar-mrida"
                    target="_blank"
                    rel="noreferrer"
                    color="#d4d4d8"
                    trailColor="#52525b"
                    duration={4.4}
                    radius={999}
                    hover="brighten"
                    theme="dark"
                    backgroundColor="#0a0a0a"
                    className="cursor-target text-sm font-semibold"
                    data-cursor-label="GITHUB"
                  >
                    <Terminal className="w-4 h-4 text-zinc-200" />
                    <span>GitHub Profile</span>
                    <ArrowUpRight className="w-4 h-4 opacity-70" />
                  </StarBorder>
                </Magnet>

                <Magnet padding={55} magnetStrength={2.8} scale={1.03}>
                  <a
                    href="#contact"
                    className="cursor-target inline-flex items-center gap-2 rounded-full border border-white/20 bg-white text-black px-5 py-3 text-sm font-semibold hover:bg-zinc-200 transition-colors"
                    data-cursor-label="SIGNAL"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Connect</span>
                  </a>
                </Magnet>
              </div>

              {/* Quick Info Strip + CircularText */}
              <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-zinc-300 font-[family-name:var(--font-mono)]">
                  <span className="inline-flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-white" />
                    B.S. in CSE, North South University
                  </span>
                </div>

                <a
                  href="#about"
                  aria-label="Scroll to About"
                  className="cursor-target hidden sm:inline-flex"
                  data-cursor-label="SCROLL"
                >
                  <CircularText
                    text="SHARIAR MRIDA • FULL-STACK • ML • ROBOTICS • "
                    spinDuration={18}
                    onHover="speedUp"
                    size={112}
                    fontSize={9}
                    fontWeight={700}
                    color="#ffffff"
                    ring
                    ringColor="rgba(255,255,255,0.22)"
                    draggable
                  />
                </a>
              </div>
            </div>

            {/* Mobile & Tablet 3D Lanyard (Single Three.js instance; desktop uses full-width overlay above) */}
            {isDesktop === false && (
              <div className="lg:hidden pointer-events-auto relative z-30 w-full h-[380px] sm:h-[440px] md:h-[480px]">
                <Lanyard
                  frontImage={PROFILE.lanyardFront}
                  backImage={PROFILE.lanyardBack}
                  strapImage={PROFILE.lanyardStrap}
                  imageFit="cover"
                  cardColor="#09090b"
                  orientation="portrait"
                  finish="matte"
                  cornerRadius={0.3}
                  size={0.46}
                  anchor="center"
                  strapLength={0.44}
                  strapColor="#09090b"
                  metal="silver"
                  gravity={1}
                  damping={0.5}
                  breeze={0.5}
                  interactive
                  intro
                  className="w-full h-full"
                />
              </div>
            )}
          </div>
        </section>

        {/* ==================== SCROLL VELOCITY MARQUEE ==================== */}
        <section className="py-10 border-y border-white/10 bg-black/60 backdrop-blur-sm">
          <ScrollVelocity
            texts={[
              'FULL-STACK • MACHINE LEARNING • CLOUD & DEVOPS • ROBOTICS',
              'NSU ACM SC • EPIDERAI • INVERSEME • EMBEDDED SYSTEMS',
            ]}
            velocity={55}
            outlineAlternate
            fadeEdges
            skewWithVelocity={0.35}
            pauseOnHover
            fontSize="clamp(1.75rem, 4.2vw, 3.5rem)"
            fontWeight={800}
            color="#ffffff"
            className="font-[family-name:var(--font-display)] tracking-tight"
          />
        </section>

        {/* ==================== REACT BITS PIXELCARD + COUNTUP METRICS BAR ==================== */}
        <section className="py-10 sm:py-14 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
            {[
              { value: 25, suffix: '%', label: 'NSU Merit Scholarship' },
              { value: 40, suffix: '+', label: 'Technologies & Tools' },
              { value: 6, suffix: '', label: 'Leadership & Ventures' },
              { value: 4, suffix: '', label: 'Hardware & Robotics Builds' },
            ].map((metric) => (
              <PixelCard
                key={metric.label}
                colors={['#ffffff', '#d4d4d8', '#71717a', '#3f3f46']}
                glowColor="#ffffff"
                gap={7}
                speed={40}
                origin="pointer"
                clickPulse
                theme="dark"
                radius={20}
                className="cursor-target !w-full !h-[126px] sm:!h-[145px] p-4 sm:p-6 !place-items-start"
              >
                <div className="flex flex-col items-start justify-center h-full gap-1 sm:gap-1.5">
                  <div className="text-2xl sm:text-4xl font-extrabold text-white font-[family-name:var(--font-display)]">
                    <CountUp
                      to={metric.value}
                      suffix={metric.suffix}
                      duration={1.8}
                      mode="roll"
                      easing="expo"
                      replayOnHover
                    />
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-[10px] sm:text-xs uppercase tracking-wider text-zinc-300 leading-snug">
                    {metric.label}
                  </span>
                </div>
              </PixelCard>
            ))}
          </div>
        </section>

        {/* ==================== ABOUT & HALFTONE REVEAL SECTION (WITH CROSSHAIR + SCRAMBLEDTEXT) ==================== */}
        <section ref={aboutRef} id="about" className="relative py-14 sm:py-20 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
          <Crosshair
            containerRef={aboutRef}
            color="#ffffff"
            thickness={1}
            opacity={0.18}
            lineStyle="dashed"
            showCoordinates
            targetEffect="lock"
            hideCursor={false}
          />
          <div className="mb-8 sm:mb-12 flex flex-col items-start gap-3 sm:gap-4">
            <SplitText
              text="01 // Identity & Philosophy"
              tag="span"
              effect="rise"
              splitType="chars"
              delay={18}
              className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-zinc-400"
            />
            <div className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white max-w-full">
              <TrueFocus
                sentence="Engineering Intelligent Systems"
                focusStyle="brackets"
                borderColor="#ffffff"
                glowColor="rgba(255, 255, 255, 0.35)"
                blurAmount={3.5}
                animationDuration={0.5}
                pauseBetweenAnimations={1.4}
                cornerSize={14}
                className="!justify-start"
              />
            </div>
          </div>

          <AnimatedContent distance={40} duration={0.75} blur={4} once>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
              {/* Interactive WebGL2 HalftoneReveal Portrait (Monochrome) */}
              <div className="lg:col-span-5 max-w-sm sm:max-w-md lg:max-w-none mx-auto w-full">
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.18)"
                  borderGlow={0.85}
                  intensity={0.2}
                  theme="dark"
                  className="cursor-target h-full p-4 sm:p-5 flex flex-col gap-4 border border-white/10"
                >
                  <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-[#09090b]">
                    <HalftoneReveal
                      src={PROFILE.avatar}
                      fit="cover"
                      mode="mono"
                      shape="dot"
                      cellSize={7}
                      inkColor="#09090b"
                      accentColor="#ffffff"
                      paperColor="#f4f4f5"
                      contrast={1.12}
                      revealRadius={135}
                      softness={0.6}
                      linger={0.92}
                      wander
                      clickBurst
                      intro
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex items-center justify-between px-1 font-[family-name:var(--font-mono)] text-xs text-zinc-400">
                    <span>HOVER / CLICK TO REVEAL</span>
                    <span className="text-white">{PROFILE.name}</span>
                  </div>
                </SpotlightCard>
              </div>

              {/* Right DepthText + Bio + Soft Skills */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.16)"
                  borderGlow={0.8}
                  intensity={0.18}
                  theme="dark"
                  className="flex-1 flex flex-col justify-between gap-8 border border-white/10"
                >
                  <div className="space-y-6">
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                      <DepthText
                        text="BUILDER"
                        layers={16}
                        depth={2.8}
                        faceColor="#ffffff"
                        depthColor="#52525b"
                        gradientDepth
                        pointerTracking
                        autoOrbit
                        orbitSpeed={0.3}
                        hoverPush={0.35}
                        fontSize="clamp(2.1rem, 8vw, 4.8rem)"
                        fontWeight={900}
                      />
                      <FuzzyText
                        fontSize="clamp(1.1rem, 2.6vw, 1.85rem)"
                        fontWeight={800}
                        color="#d4d4d8"
                        baseIntensity={0.12}
                        hoverIntensity={0.48}
                        glitchMode
                        clickEffect
                      >
                        CSE // NSU
                      </FuzzyText>
                    </div>

                    <ScrambledText
                      radius={95}
                      duration={0.9}
                      speed={0.5}
                      scrambleChars=".:/01"
                      scrambleColor="#ffffff"
                      className="text-zinc-300 text-base sm:text-lg leading-relaxed"
                    >
                      I&apos;m {PROFILE.name}, a Computer Science &amp; Engineering undergraduate at
                      North South University (25% Merit Scholarship recipient). I work at the
                      intersection of Full-Stack Web Engineering, Machine Learning, Cloud/DevOps,
                      and Embedded Robotics—turning technical research into production software,
                      educational workshops, and grant-backed startups like EpiderAI.
                    </ScrambledText>
                  </div>

                  {/* Soft Skills Cloud */}
                  <div className="space-y-3 pt-4 border-t border-white/10">
                    <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-zinc-400">
                      Leadership &amp; Soft Skills
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {SOFT_SKILLS.map((skill) => (
                        <span
                          key={skill}
                          className="cursor-target rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-white hover:bg-white hover:text-black transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </AnimatedContent>
        </section>

        {/* ==================== ENGINEERING MANIFESTO (METABALLS + SCROLLREVEAL) ==================== */}
        <section id="manifesto" className="relative py-16 sm:py-24 overflow-hidden border-y border-white/10">
          <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
            {visibleSections.manifesto && (
              <MetaBalls
                color="#ffffff"
                cursorBallColor="#d4d4d8"
                speed={0.28}
                ballCount={10}
                clumpFactor={1.1}
                enableTransparency
                variant="contour"
                motion="orbit"
                lineWidth={1.2}
                rings={3}
                clickBurst
                dpr={1}
                className="w-full h-full"
              />
            )}
          </div>
          <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-5xl mx-auto text-center">
            <ScrollReveal
              enableBlur
              baseOpacity={0.18}
              blurStrength={6}
              baseRotation={1.5}
              splitBy="words"
              effect="fade"
              highlightColor="#ffffff"
              textClassName="text-xl sm:text-3xl md:text-5xl font-bold leading-tight tracking-tight text-white font-[family-name:var(--font-display)]"
            >
              Bridging intelligent software, scalable cloud systems, and autonomous hardware—built with precision from first principles.
            </ScrollReveal>
          </div>
        </section>

        {/* ==================== TECHNICAL SKILLS & HARDWARE (WITH 3D PARTICLES) ==================== */}
        <section id="skills" className="relative py-16 sm:py-24 overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none opacity-55">
            {visibleSections.skills && (
              <Particles
                particleColors={['#ffffff', '#a1a1aa']}
                particleCount={55}
                particleSpread={10}
                speed={0.12}
                particleBaseSize={75}
                connections
                connectionDistance={110}
                moveParticlesOnHover
                hoverEffect="parallax"
                clickBurst
                pixelRatio={1}
                opacity={0.5}
                className="w-full h-full"
              />
            )}
          </div>

          <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
            <div className="mb-8 sm:mb-12 flex flex-col gap-3">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-zinc-400">
                02 // Technical Stack &amp; Robotics
              </span>
              <Shuffle
                text="TECHNICAL ARSENAL"
                tag="h2"
                shuffleDirection="right"
                duration={0.42}
                animationMode="evenodd"
                triggerOnHover
                color="#ffffff"
                accentColor="#a1a1aa"
                className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-[family-name:var(--font-display)]"
              />
            </div>

            {/* React Bits LogoLoop Dual Marquee */}
            <div className="space-y-5 sm:space-y-6 mb-10 sm:mb-14 rounded-3xl border border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md py-6 sm:py-8 px-2 overflow-hidden">
              <LogoLoop
                logos={TECH_LOGOS_ROW_1}
                speed={70}
                direction="left"
                logoHeight={44}
                gap={44}
                pauseOnHover
                fadeOut
                fadeOutColor="#0a0a0a"
                scaleOnHover
                labels="hover"
                draggable
                scrollBoost={0.5}
                ariaLabel="Core Languages, Frameworks, and AI/ML Stack"
              />
              <LogoLoop
                logos={TECH_LOGOS_ROW_2}
                speed={65}
                direction="right"
                logoHeight={44}
                gap={44}
                pauseOnHover
                fadeOut
                fadeOutColor="#0a0a0a"
                scaleOnHover
                labels="hover"
                draggable
                scrollBoost={0.5}
                ariaLabel="Databases, Cloud, DevOps, Embedded, and Design Stack"
              />
            </div>

            {/* Domain Breakdown Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {SKILL_DOMAINS.map((domain) => (
                <SpotlightCard
                  key={domain.title}
                  spotlightColor="rgba(255, 255, 255, 0.16)"
                  borderGlow={0.85}
                  intensity={0.2}
                  theme="dark"
                  className="p-6 border border-white/10 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">{domain.title}</h3>
                    <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.7)]" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {domain.items.map((item) => (
                      <span
                        key={item.name}
                        className="cursor-target inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-xs text-zinc-200 hover:border-white/40 hover:bg-white/[0.08] transition-colors"
                      >
                        <img
                          src={item.icon}
                          alt={item.name}
                          className="w-4 h-4 object-contain shrink-0"
                          loading="lazy"
                        />
                        <span>{item.name}</span>
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>

            {/* React Bits TextLoop + GlareHover Hardware Builds */}
            <div className="rounded-3xl border border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6 overflow-hidden">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-white">
                  <Cpu className="w-4 h-4" />
                  <span>Hardware &amp; Robotics Lab</span>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-xs text-zinc-400">
                  Arduino • ESP32 • STM32 • Embedded C/C++
                </span>
              </div>

              <div className="relative w-full h-[104px] sm:h-[145px] md:h-[180px] overflow-hidden rounded-2xl border border-white/10 bg-black/50">
                <TextLoop
                  text="SEQUENTIAL CIRCUITS • LINE FOLLOWER ROBOT • ROBOTIC HAND (IN PROGRESS) • AI-POWERED DRONE (IN PROGRESS)"
                  shape="wave"
                  speed={55}
                  curviness={24}
                  fontSize={22}
                  fontWeight={700}
                  color="#ffffff"
                  ribbon
                  ribbonColor="rgba(255, 255, 255, 0.12)"
                  ribbonWidth={48}
                  edgeFade={0.55}
                  draggable
                  scrollBoost={0.45}
                  className="w-full h-full flex items-center"
                />
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {HARDWARE_BUILDS.map((build) => (
                  <GlareHover
                    key={build.name}
                    width="100%"
                    height="100%"
                    background="rgba(255, 255, 255, 0.03)"
                    borderRadius="16px"
                    borderColor="rgba(255, 255, 255, 0.12)"
                    glareColor="#ffffff"
                    glareOpacity={0.28}
                    glareAngle={-35}
                    rimGlint
                    className="cursor-target p-4 text-left items-stretch justify-items-stretch"
                  >
                    <div className="flex flex-col justify-between gap-3 h-full w-full">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-400">
                            {build.tag}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold ${build.status === 'Completed'
                              ? 'bg-white text-black'
                              : 'bg-white/10 text-zinc-200 border border-white/25'
                              }`}
                          >
                            {build.status}
                          </span>
                        </div>
                        <h4 className="font-bold text-white flex items-center gap-2">
                          <Wrench className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                          {build.name}
                        </h4>
                        <p className="text-xs text-zinc-400 leading-relaxed">{build.description}</p>
                      </div>
                    </div>
                  </GlareHover>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== EXPERIENCE & VENTURES (WAVES + ELECTRIC BORDER) ==================== */}
        <section id="experience" className="relative py-16 sm:py-24 overflow-hidden">
          {/* Free React Bits WebGL2 Waves Backdrop (Only active when in view) */}
          <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
            {visibleSections.experience && (
              <Waves
                lineColor="rgba(255, 255, 255, 0.16)"
                accentColor="#ffffff"
                backgroundColor="transparent"
                lineStyle="dashed"
                spacing={30}
                lineWidth={1.2}
                amplitude={20}
                speed={0.35}
                mouseInteraction
                clickRipple
                fade={0.5}
                opacity={0.55}
                dpr={1}
              />
            )}
          </div>

          <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
            <div className="mb-8 sm:mb-12 flex flex-col gap-3">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-zinc-400">
                03 // Leadership, Startups &amp; Teaching
              </span>
              <Shuffle
                text="EXPERIENCE & VENTURES"
                tag="h2"
                shuffleDirection="left"
                duration={0.42}
                animationMode="evenodd"
                triggerOnHover
                color="#ffffff"
                accentColor="#a1a1aa"
                className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-[family-name:var(--font-display)]"
              />
            </div>

            <ElectricBorder
              color="#ffffff"
              glowColor="#d4d4d8"
              speed={0.85}
              chaos={0.45}
              borderRadius={24}
              active={!!visibleSections.experience}
              interactive
              theme="dark"
            >
              <SpotlightCard
                spotlightColor="rgba(255, 255, 255, 0.16)"
                borderGlow={0.85}
                intensity={0.2}
                theme="dark"
                className="cursor-target p-5 sm:p-8 border border-white/10 divide-y divide-white/10"
              >
                {EXPERIENCES.map((exp, idx) => (
                  <div
                    key={exp.organization}
                    className={`flex flex-col gap-5 ${idx === 0 ? 'pb-7' : idx === EXPERIENCES.length - 1 ? 'pt-7' : 'py-7'}`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4">
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        {exp.logo ? (
                          <img
                            src={exp.logo}
                            alt={exp.organization}
                            className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-xl object-contain bg-white/5 p-1.5 border border-white/15"
                          />
                        ) : (
                          <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center font-[family-name:var(--font-display)] font-bold text-base sm:text-lg border border-white/15 bg-white/[0.06] text-white">
                            {exp.organization.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">{exp.organization}</h3>
                            {exp.href && (
                              <a
                                href={exp.href}
                                target="_blank"
                                rel="noreferrer"
                                className="cursor-target text-zinc-300 hover:text-white transition-colors"
                                aria-label={`Visit ${exp.organization}`}
                                data-cursor-label="PROFILE"
                              >
                                <ArrowUpRight className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                          <span className="font-[family-name:var(--font-mono)] text-xs text-zinc-400">
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      <span className="rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-medium border border-white/20 bg-white/[0.06] text-zinc-100">
                        {exp.badge}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {exp.roles.map((role) => (
                        <div
                          key={role.title}
                          className="pl-4 border-l-2 border-white/25 space-y-1.5"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="font-semibold text-white">{role.title}</h4>
                            <span className="font-[family-name:var(--font-mono)] text-xs text-zinc-400">
                              {role.dates}
                            </span>
                          </div>
                          <ul className="space-y-1 text-sm text-zinc-300">
                            {role.points.map((point) => (
                              <li key={point} className="leading-relaxed">
                                • {point}
                              </li>
                            ))}
                          </ul>
                          {role.link && (
                            <div className="pt-2">
                              <Magnet padding={40} magnetStrength={3} scale={1.03}>
                                <StarBorder
                                  as="a"
                                  href={role.link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  color="#ffffff"
                                  trailColor="#a1a1aa"
                                  duration={3.4}
                                  radius={999}
                                  sparkle
                                  hover="lap"
                                  theme="dark"
                                  backgroundColor="#0c0c0c"
                                  className="cursor-target px-4 py-2 text-xs sm:text-sm font-semibold"
                                  data-cursor-label="VISIT LIVE"
                                >
                                  <span className="h-2 w-2 rounded-full bg-white animate-pulse shrink-0" />
                                  <ShinyText
                                    text={role.link.label}
                                    color="#d4d4d8"
                                    shineColor="#ffffff"
                                    speed={2.4}
                                    glow={0.35}
                                    className="font-[family-name:var(--font-mono)] tracking-wide"
                                  />
                                  <ArrowUpRight className="w-4 h-4 text-white shrink-0" />
                                </StarBorder>
                              </Magnet>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </SpotlightCard>
            </ElectricBorder>
          </div>
        </section>

        {/* ==================== EDUCATION SECTION (BEAMS + ELECTRIC BORDER) ==================== */}
        <section id="education" className="relative py-16 sm:py-24 overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
            {visibleSections.education && (
              <Beams
                color="#ffffff"
                beamWidth={2.2}
                rotation={22}
                speed={1.1}
                fade={0.55}
                opacity={0.45}
                mouseInteraction
                backgroundColor="transparent"
                dpr={1}
                className="w-full h-full"
              />
            )}
          </div>

          <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
            <div className="mb-8 sm:mb-12 flex flex-col items-start gap-3 sm:gap-4">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-zinc-400">
                04 // Academic Journey
              </span>
              <div className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white max-w-full">
                <TrueFocus
                  sentence="Academic Foundation"
                  focusStyle="underline"
                  borderColor="#ffffff"
                  glowColor="rgba(255, 255, 255, 0.35)"
                  blurAmount={3}
                  animationDuration={0.5}
                  pauseBetweenAnimations={1.6}
                  className="!justify-start"
                />
              </div>
            </div>

            <ElectricBorder
              color="#ffffff"
              glowColor="#d4d4d8"
              speed={0.8}
              chaos={0.4}
              borderRadius={24}
              active={!!visibleSections.education}
              interactive
              theme="dark"
            >
              <SpotlightCard
                spotlightColor="rgba(255, 255, 255, 0.16)"
                borderGlow={0.85}
                intensity={0.2}
                theme="dark"
                className="cursor-target p-5 sm:p-8 border border-white/10 divide-y divide-white/10"
              >
                {EDUCATION.map((edu, idx) => (
                  <div
                    key={`${edu.institution}-${edu.period}`}
                    className={`flex flex-wrap items-center justify-between gap-4 ${idx === 0 ? 'pb-7' : idx === EDUCATION.length - 1 ? 'pt-7' : 'py-7'}`}
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      {edu.logo ? (
                        <div className="h-13 w-13 sm:h-16 sm:w-16 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0">
                          <img
                            src={edu.logo}
                            alt={edu.institution}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl flex items-center justify-center border border-white/15 bg-white/[0.06] text-white shrink-0">
                          <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-2xl font-bold text-white leading-snug">
                          {edu.institution}
                        </h3>
                        <p className="text-xs sm:text-base text-zinc-300 mt-0.5">{edu.degree}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 font-[family-name:var(--font-mono)] text-xs">
                      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-zinc-200">
                        {edu.period}
                      </span>
                      <span className="rounded-full px-3 py-1 font-semibold bg-white text-black">
                        {edu.highlight}
                      </span>
                    </div>
                  </div>
                ))}
              </SpotlightCard>
            </ElectricBorder>
          </div>
        </section>

        {/* ==================== CODING ACTIVITY & STATS (LETTERGLITCH + GLITCHTEXT) ==================== */}
        <section id="stats" className="relative py-16 sm:py-24 overflow-hidden">
          {/* React Bits Monochrome LetterGlitch WebGL2 Backdrop (Only active when in view) */}
          <div className="absolute inset-0 z-0 pointer-events-none opacity-45">
            {visibleSections.stats && (
              <LetterGlitch
                glitchColors={['#ffffff', '#d4d4d8', '#71717a']}
                baseColor="#27272a"
                baseOpacity={0.22}
                glitchAmount={0.35}
                speed={0.85}
                edgeFade={0.75}
                centerFade={0.35}
                interactive
                clickEffect="burst"
                backgroundColor="transparent"
                dpr={1}
                className="w-full h-full"
              />
            )}
          </div>

          <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
            <div className="mb-8 sm:mb-12 flex flex-col items-start gap-3">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-zinc-400">
                05 // Telemetry &amp; Contributions
              </span>
              <GlitchText
                speed={1.2}
                mode="slices"
                trigger="always"
                color="#ffffff"
                shadowColors={['#ffffff', '#71717a']}
                fontSize="clamp(1.35rem, 5.2vw, 3.4rem)"
                fontWeight={900}
                className="!mx-0 font-[family-name:var(--font-display)] tracking-tight max-w-full"
              >
                ACTIVITY &amp; METRICS
              </GlitchText>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
              {/* GitHub Stats — Lightweight Frosted GlareHover */}
              <GlareHover
                width="100%"
                height="100%"
                background="rgba(10, 10, 10, 0.82)"
                borderRadius="24px"
                borderColor="rgba(255, 255, 255, 0.14)"
                glareColor="#ffffff"
                glareOpacity={0.22}
                glareAngle={-35}
                rimGlint
                className="cursor-target p-4 sm:p-6 flex flex-col gap-4 w-full"
              >
                <div className="w-full flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[10px] sm:text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                    GITHUB TELEMETRY
                  </span>
                  <span className="text-white">@shariar-mrida</span>
                </div>
                <a
                  href="https://github.com/shariar-mrida"
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-target w-full flex justify-center"
                  data-cursor-label="GITHUB"
                >
                  <img
                    src="https://github-readme-stats.vercel.app/api?username=shariar-mrida&show_icons=true&include_all_commits=true&count_private=true&hide_rank=true&bg_color=00000000&hide_border=true&title_color=ffffff&text_color=d4d4d8&icon_color=ffffff"
                    alt="GitHub Stats"
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </a>
              </GlareHover>

              {/* Top Languages — Lightweight Frosted GlareHover */}
              <GlareHover
                width="100%"
                height="100%"
                background="rgba(10, 10, 10, 0.82)"
                borderRadius="24px"
                borderColor="rgba(255, 255, 255, 0.14)"
                glareColor="#ffffff"
                glareOpacity={0.22}
                glareAngle={-35}
                rimGlint
                className="cursor-target p-4 sm:p-6 flex flex-col gap-4 w-full"
              >
                <div className="w-full flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[10px] sm:text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                    LANGUAGE DISTRIBUTION
                  </span>
                  <span className="text-white">REPOSITORIES</span>
                </div>
                <a
                  href="https://github.com/shariar-mrida?tab=repositories"
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-target w-full flex justify-center"
                  data-cursor-label="REPOS"
                >
                  <img
                    src="https://github-readme-stats.vercel.app/api/top-langs/?username=shariar-mrida&layout=compact&hide_progress=true&langs_count=8&size_weight=0.5&count_weight=0.5&bg_color=00000000&hide_border=true&title_color=ffffff&text_color=d4d4d8"
                    alt="Most Used Languages"
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </a>
              </GlareHover>

              {/* LeetCode Heatmap — Full-Width SpotlightCard */}
              <div className="lg:col-span-2">
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.16)"
                  borderGlow={0.85}
                  intensity={0.2}
                  theme="dark"
                  className="cursor-target p-4 sm:p-8 border border-white/15 flex flex-col items-center gap-4"
                >
                  <div className="w-full flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[10px] sm:text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                      LEETCODE PROBLEM SOLVING &amp; HEATMAP
                    </span>
                    <span className="text-white">ShariarMrida</span>
                  </div>
                  <a
                    href="https://leetcode.com/u/ShariarMrida"
                    target="_blank"
                    rel="noreferrer"
                    className="cursor-target max-w-2xl w-full flex justify-center"
                    data-cursor-label="LEETCODE"
                  >
                    <img
                      src="https://leetcard.jacoblin.cool/ShariarMrida?theme=transparent&font=Fira%20Code&ext=heatmap"
                      alt="LeetCode Stats"
                      className="w-full h-auto grayscale contrast-125"
                      loading="lazy"
                    />
                  </a>
                </SpotlightCard>
              </div>

              {/* 3D GitHub Contribution Landscape — ElectricBorder + SpotlightCard */}
              <div className="lg:col-span-2">
                <ElectricBorder
                  color="#ffffff"
                  glowColor="#d4d4d8"
                  speed={0.85}
                  chaos={0.42}
                  borderRadius={24}
                  active={!!visibleSections.stats}
                  interactive
                  theme="dark"
                >
                  <SpotlightCard
                    spotlightColor="rgba(255, 255, 255, 0.16)"
                    borderGlow={0.85}
                    intensity={0.2}
                    theme="dark"
                    className="p-4 sm:p-6 border border-white/10 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[10px] sm:text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                        3D GITHUB CONTRIBUTION LANDSCAPE
                      </span>
                      <span className="text-white">@shariar-mrida</span>
                    </div>
                    <a
                      href="https://github.com/shariar-mrida"
                      target="_blank"
                      rel="noreferrer"
                      className="cursor-target block overflow-hidden rounded-2xl border border-white/10 bg-black/60"
                      data-cursor-label="3D GRAPH"
                    >
                      <img
                        src={PROFILE.contrib3d}
                        alt="3D GitHub Contribution Graph"
                        className="w-full h-auto grayscale contrast-125"
                        loading="lazy"
                      />
                    </a>
                  </SpotlightCard>
                </ElectricBorder>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CONTACT & CURVED INPUT FOOTER (DITHER + ELECTRIC BORDER) ==================== */}
        <section id="contact" className="relative pt-16 sm:pt-24 pb-32 sm:pb-36 overflow-hidden">
          {/* React Bits Monochrome Bayer-Dithered WebGL Wave Backdrop (Only active when in view) */}
          <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
            {visibleSections.contact && (
              <Dither
                ditherMode="bayer"
                waveColor={[0.55, 0.55, 0.55]}
                backgroundColor={[0.02, 0.02, 0.02]}
                waveSpeed={0.04}
                waveFrequency={2.8}
                waveAmplitude={0.32}
                pixelSize={3}
                enableMouseInteraction
                mouseEffect="ripple"
                clickRipple
                dpr={1}
                className="w-full h-full"
              />
            )}
          </div>

          <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto">
            <AnimatedContent distance={45} duration={0.8} blur={4} once>
              <ElectricBorder
                color="#ffffff"
                glowColor="#e4e4e7"
                speed={0.9}
                chaos={0.45}
                borderRadius={24}
                active={!!visibleSections.contact}
                interactive
                theme="dark"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.18)"
                  borderGlow={0.9}
                  intensity={0.22}
                  theme="dark"
                  className="p-5 sm:p-10 md:p-14 border border-white/10 flex flex-col items-center text-center gap-6 sm:gap-8"
                >
                  <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-zinc-400">
                    06 // Open Channel
                  </span>

                  <DepthText
                    text="LET'S BUILD"
                    layers={18}
                    depth={2.8}
                    faceColor="#ffffff"
                    depthColor="#52525b"
                    gradientDepth
                    pointerTracking
                    autoOrbit
                    orbitSpeed={0.3}
                    hoverPush={0.35}
                    fontSize="clamp(2rem, 8.5vw, 5.2rem)"
                    fontWeight={900}
                  />

                  <ShinyText
                    text="Open to machine learning research, full-stack engineering roles, cloud infrastructure, robotics collaborations, and startup ventures."
                    color="#a1a1aa"
                    shineColor="#ffffff"
                    speed={3.2}
                    glow={0.3}
                    className="max-w-2xl text-sm sm:text-base md:text-lg"
                  />

                  {/* React Bits CurvedInput (Monochrome Black & White) */}
                  <ContactSignalForm />

                  {/* All 9 Social Links with Logos/Icons */}
                  <div className="flex flex-wrap justify-center gap-2 sm:gap-3 pt-2 sm:pt-4">
                    {SOCIAL_LINKS.map((social) => (
                      <StarBorder
                        key={social.label}
                        as="a"
                        href={social.href}
                        target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                        color="#ffffff"
                        trailColor="#71717a"
                        duration={4.5}
                        radius={999}
                        hover="reveal"
                        theme="dark"
                        backgroundColor="#0a0a0a"
                        className="cursor-target px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm"
                        data-cursor-label={social.label.toUpperCase()}
                      >
                        <img
                          src={social.icon}
                          alt={social.label}
                          className="w-4 h-4 object-contain shrink-0"
                        />
                        <span>{social.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                      </StarBorder>
                    ))}
                  </div>

                  {/* Bottom Footer Bar */}
                  <div className="w-full pt-8 mt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-zinc-400 font-[family-name:var(--font-mono)]">
                    <span>
                      © {new Date().getFullYear()} {PROFILE.name}
                    </span>
                    <a
                      href="#home"
                      aria-label="Back to top"
                      className="cursor-target inline-flex items-center"
                      data-cursor-label="TOP"
                    >
                      <CircularText
                        text="BACK TO TOP • SHARIAR MRIDA • "
                        spinDuration={16}
                        onHover="goBonkers"
                        size={86}
                        fontSize={8}
                        fontWeight={700}
                        color="#ffffff"
                        ring
                        ringColor="rgba(255,255,255,0.25)"
                      />
                    </a>
                  </div>
                </SpotlightCard>
              </ElectricBorder>
            </AnimatedContent>
          </div>
        </section>
      </main>
    </ClickSpark>
  );
}

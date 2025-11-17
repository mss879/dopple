'use client';

import { useEffect, useRef, useState } from 'react';
import IconBox from './icon-box';
import Navbar from './navbar';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [iconsReady, setIconsReady] = useState(false);
  const [pathsActive, setPathsActive] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [animationCycle, setAnimationCycle] = useState(0);

  useEffect(() => {
    setMounted(true);

    // Stage the icons first so the dashed line can retrace the Framer path from "Your Team".
    const iconTimer = setTimeout(() => setIconsReady(true), 200);
    const pathTimer = setTimeout(() => setPathsActive(true), 900);
    // Show card after first animation completes (4200ms for full loop)
    const cardTimer = setTimeout(() => setShowCard(true), 5100);

    return () => {
      clearTimeout(iconTimer);
      clearTimeout(pathTimer);
      clearTimeout(cardTimer);
    };
  }, []);

  useEffect(() => {
    if (!pathsActive) return;

    // Loop the animation every 5 seconds
    const loopInterval = setInterval(() => {
      setAnimationCycle((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(loopInterval);
  }, [pathsActive]);

  const bottomRowOffset = '3%';

  const iconConfig = [
    {
      icon: 'actions',
      label: 'Actions',
      className: '-translate-x-1/2',
      style: { left: '16%', bottom: bottomRowOffset },
      delay: 0,
      size: 'sm',
    },
    {
      icon: 'your-team',
      label: 'Your Team',
      className: '-translate-x-1/2',
      style: { left: '48%', bottom: bottomRowOffset },
      delay: 120,
      size: 'sm',
    },
    {
      icon: 'data',
      label: 'Data',
      className: '-translate-x-1/2',
      style: { left: '80%', bottom: bottomRowOffset },
      delay: 240,
      size: 'sm',
    },
    {
      icon: 'treatments',
      label: 'Treatments',
      className: '-translate-x-1/2',
      style: { left: '80%', top: '-2%' },
      delay: 360,
    },
    {
      icon: 'agents',
      label: 'Agents',
      className: '-translate-x-1/2',
      style: { left: '18%', top: '-1%' },
      delay: 480,
      hasGif: true,
    },
  ] as const;

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      <Navbar />
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://framerusercontent.com/images/eyyFo66mGvnB9Y5mlLPHcOifthE.webp?width=2400&height=1600)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-8 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-snug tracking-tight max-w-3xl">
                <WordAnimation text="Agentic Infrastructure for Personalized Experiences" delay={0} />
              </h1>
            </div>

            <div
              className={`transition-all duration-1000 delay-300 ${mounted ? 'opacity-80 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <p className="text-lg text-[#FDE5DB] leading-relaxed font-['Inclusive_Sans',sans-serif]">
                <CharacterAnimation
                  text="Dopple Agentic AI learns and adapts to customer behavior automatically, allowing teams to deliver impactful and personalized experiences. It automates experimentation and delivers actionable insights with no manual modeling required."
                  delay={500}
                />
              </p>
            </div>

            <div className="flex flex-wrap gap-4 items-center">
              <div
                className={`transition-all duration-700 delay-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              >
                <button className="px-8 py-4 bg-[#D7611D] hover:bg-[#C5571A] transition-colors rounded-md text-[#F9F7F6] font-medium">
                  Book a Demo
                </button>
              </div>
              <div
                className={`transition-all duration-700 delay-800 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              >
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-[#FFC2A6] font-medium hover:gap-3 transition-all"
                >
                  <span>Explore Agentic Infrastructure</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 256 256"
                    className="w-5 h-5"
                    fill="currentColor"
                  >
                    <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="relative h-[600px]">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 500 490"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Start: Line going to Your Team (reversed order #12) */}
              <AnimatedPath
                d="M 73.5 0 L 0 0"
                transform="translate(123 483)"
                delay={0}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Arrow pointing down (before Your Team) (reversed order #11) */}
              <AnimatedPath
                d="M 5 0 L 0 5 L 5 10"
                transform="translate(121 478)"
                delay={300}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Path going down from Actions (reversed order #10) */}
              <AnimatedPath
                d="M 35.5 476 L 12 476 C 5.373 476 0 470.627 0 464 L 0 12 C 0 5.373 5.373 0 12 0 L 38 0"
                transform="translate(1 7)"
                delay={600}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Arrow pointing left (before Actions) (reversed order #9) */}
              <AnimatedPath
                d="M 0 0 L 5 5 L 0 10"
                transform="translate(35 2)"
                delay={1100}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Line going left across top (reversed order #8) */}
              <AnimatedPath
                d="M 0 0 L 225.5 0"
                transform="translate(125 7)"
                delay={1400}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Arrow pointing left (after Agents) (reversed order #7) */}
              <AnimatedPath
                d="M 0 0 L 5 5 L 0 10"
                transform="translate(348 2)"
                delay={1700}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Path going up to Agents (reversed order #6) */}
              <AnimatedPath
                d="M 30.5 0 L 68 0 C 74.627 0 80 5.373 80 12 L 80 227 C 80 233.627 74.627 239 68 239 L 0 239"
                transform="translate(414.5 7)"
                delay={2000}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Arrow pointing up (before Treatments) (reversed order #5) */}
              <AnimatedPath
                d="M 5 0 L 0 5 L 5 10"
                transform="translate(412 241)"
                delay={2500}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Path going up from Data (reversed order #4) */}
              <AnimatedPath
                d="M 0 0 L 71.5 0 C 78.127 0 83.5 5.373 83.5 12 L 83.5 201 C 83.5 207.627 78.127 213 71.5 213 L 23.5 213"
                transform="translate(411 271)"
                delay={2800}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Arrow pointing right (before Data) (reversed order #3) */}
              <AnimatedPath
                d="M 5 0 L 0 5 L 5 10"
                transform="translate(432 479)"
                delay={3300}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Line going right (reversed order #2) */}
              <AnimatedPath
                d="M 65.5 0 L 0 0"
                transform="translate(281 483)"
                delay={3600}
                active={pathsActive}
                animationCycle={animationCycle}
              />
              {/* Start: Arrow after Your Team (bottom center) (reversed order #1) */}
              <AnimatedPath
                d="M 5 0 L 0 5 L 5 10"
                transform="translate(281 478)"
                delay={3900}
                active={pathsActive}
                animationCycle={animationCycle}
              />
            </svg>

            {/* Mobile Push Card - Shows after animation */}
            <div 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-700"
              style={{
                opacity: showCard ? 1 : 0,
                transform: showCard ? 'translate(-50%, -50%)' : 'translate(-50%, -50%) scale(0.8)',
              }}
            >
              <div className="w-[220px] rounded-xl bg-white p-3 shadow-2xl">
                <div className="mb-2 flex items-start gap-2">
                  <div className="flex-1">
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs">
                      <span className="font-medium text-orange-900">Person Z</span>
                      <span className="font-medium text-orange-900">Exclusive ↑</span>
                      <span className="font-medium text-orange-900">Lifestyle ↑</span>
                    </div>
                  </div>
                </div>
                
                <div className="mb-2 flex items-start gap-3">
                  <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-teal-400">
                    <img 
                      src="https://framerusercontent.com/images/s4EfsAjeATYUdaowzipwux0X4.png?width=120&height=120" 
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 space-y-1">
                    <p className="text-[10px] font-medium text-gray-900">Fit&Fly</p>
                    <p className="text-xs font-medium leading-tight text-blue-600 underline decoration-dotted underline-offset-2">
                      Fresh kicks just dropped!
                    </p>
                    <p className="text-[10px] font-medium leading-relaxed">
                      <span className="text-purple-700 underline decoration-dotted">Step into the</span>
                      {' '}
                      <span className="text-yellow-700 underline decoration-dotted">season's hottest styles</span>
                      {' '}
                      <span className="text-orange-700 underline decoration-dotted">and secure yours now</span>.
                    </p>
                  </div>
                  
                  <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded">
                    <img 
                      src="https://framerusercontent.com/images/ctrzXwjGLkcXVSqZuAgPy3EEA.png?width=700&height=720" 
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                
                <p className="text-[9px] font-medium text-gray-400">Friday, 5:53 PM</p>
                
                <div className="mt-2 h-8 rounded border border-dashed border-gray-300/40"></div>
                <div className="mt-1.5 flex gap-1.5">
                  <div className="h-6 flex-1 rounded border border-dashed border-gray-300/40"></div>
                  <div className="h-6 w-6 rounded border border-dashed border-gray-300/40"></div>
                </div>
              </div>
            </div>

            {iconConfig.map((icon) => (
              <IconBox
                key={icon.label}
                icon={icon.icon}
                label={icon.label}
                delay={icon.delay}
                hasGif={'hasGif' in icon ? icon.hasGif : undefined}
                className={icon.className}
                style={icon.style}
                active={iconsReady}
                size={'size' in icon ? icon.size : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WordAnimation({ text, delay }: { text: string; delay: number }) {
  const [mounted, setMounted] = useState(false);
  const words = text.split(' ');

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block"
          style={{
            animation: mounted ? `fadeInUp 0.6s ease-out ${i * 0.1}s both` : 'none',
          }}
        >
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </>
  );
}

function CharacterAnimation({ text, delay }: { text: string; delay: number }) {
  const [mounted, setMounted] = useState(false);
  const words = text.split(' ');

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.split('').map((char, charIndex) => (
            <span
              key={charIndex}
              className="inline-block"
              style={{
                animation: mounted
                  ? `fadeInUp 0.3s ease-out ${(wordIndex * 0.05 + charIndex * 0.02)}s both`
                  : 'none',
              }}
            >
              {char}
            </span>
          ))}
          {wordIndex < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </>
  );
}

function AnimatedPath({
  d,
  transform,
  delay,
  active,
  animationCycle,
}: {
  d: string;
  transform: string;
  delay: number;
  active: boolean;
  animationCycle: number;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      const pathLength = pathRef.current.getTotalLength();
      setLength(pathLength);
    }
  }, []);

  return (
    <path
      ref={pathRef}
      d={d}
      fill="transparent"
      stroke="rgb(226, 139, 102)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={length}
      strokeDashoffset={length}
      transform={transform}
      style={{
        animation: active ? `drawPath 1s ease-out ${delay}ms forwards` : 'none',
      }}
      key={animationCycle}
    />
  );
}

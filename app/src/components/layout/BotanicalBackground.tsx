import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function BotanicalBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leavesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Animate floating botanical particles
    const particles = containerRef.current?.querySelectorAll('.botanical-particle');
    if (!particles) return;

    const animations: gsap.core.Tween[] = [];
    particles.forEach((particle, i) => {
      const anim = gsap.to(particle, {
        y: `random(-30, 30)`,
        x: `random(-20, 20)`,
        rotation: `random(-15, 15)`,
        duration: `random(4, 7)`,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3,
      });
      animations.push(anim);
    });

    // Animate gold dust particles
    const goldParticles = containerRef.current?.querySelectorAll('.gold-particle');
    if (goldParticles) {
      goldParticles.forEach((particle, i) => {
        const anim = gsap.to(particle, {
          y: `random(-50, 50)`,
          x: `random(-30, 30)`,
          opacity: `random(0.3, 0.7)`,
          scale: `random(0.8, 1.2)`,
          duration: `random(3, 6)`,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.5,
        });
        animations.push(anim);
      });
    }

    return () => {
      animations.forEach((anim) => anim.kill());
    };
  }, []);

  // Generate leaf SVGs
  const leafShapes = [
    'M10,30 Q5,15 20,5 Q35,15 30,30 Q25,45 10,30Z',
    'M15,35 Q0,20 15,5 Q30,0 40,15 Q35,35 15,35Z',
    'M10,25 Q5,10 25,5 Q40,15 35,30 Q20,40 10,25Z',
  ];

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Layer 1: Warm gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #F6EFE6 0%, #F9F4EC 30%, #F6EFE6 60%, #EDE6DC 100%)',
        }}
      />

      {/* Layer 2: Botanical background image with soft overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'saturate(0.7) brightness(1.1)',
        }}
      />

      {/* Layer 3: Floating botanical leaves */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={`leaf-${i}`}
          ref={(el) => { if (el) leavesRef.current[i] = el; }}
          className="botanical-particle absolute"
          style={{
            left: `${10 + (i * 12) % 80}%`,
            top: `${5 + (i * 15) % 85}%`,
            opacity: 0.08 + (i % 3) * 0.03,
          }}
        >
          <svg
            width={24 + (i % 3) * 12}
            height={32 + (i % 3) * 16}
            viewBox="0 0 50 50"
            fill="none"
          >
            <path
              d={leafShapes[i % 3]}
              fill={i % 2 === 0 ? '#7C9A78' : '#536B4F'}
            />
          </svg>
        </div>
      ))}

      {/* Layer 4: Gold particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={`gold-${i}`}
          className="gold-particle absolute rounded-full"
          style={{
            left: `${5 + (i * 8) % 90}%`,
            top: `${3 + (i * 11) % 90}%`,
            width: 2 + (i % 4),
            height: 2 + (i % 4),
            backgroundColor: '#C7A76A',
            opacity: 0.2 + (i % 3) * 0.15,
            filter: 'blur(0.5px)',
          }}
        />
      ))}

      {/* Layer 5: Soft light orbs */}
      <div
        className="absolute w-96 h-96 rounded-full"
        style={{
          top: '10%',
          left: '60%',
          background: 'radial-gradient(circle, rgba(124,154,120,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute w-80 h-80 rounded-full"
        style={{
          bottom: '20%',
          left: '10%',
          background: 'radial-gradient(circle, rgba(199,167,106,0.06) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />
      <div
        className="absolute w-72 h-72 rounded-full"
        style={{
          top: '50%',
          right: '5%',
          background: 'radial-gradient(circle, rgba(217,182,170,0.06) 0%, transparent 70%)',
          filter: 'blur(45px)',
        }}
      />

      {/* Subtle river flow effect at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(220,233,228,0.15) 100%)',
        }}
      />
    </div>
  );
}

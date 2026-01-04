'use client';

import React, { useEffect, useRef, useState } from 'react';
import { BrainCircuit, Shield, Zap, Users, ArrowRight } from 'lucide-react';
import gsap from 'gsap';

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const FeatureCardsWithThreads: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cardStates, setCardStates] = useState([false, false, false, false]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Thicker, blocky shadows to read as 3D pixel edges
  const pixelShadowBase = '0 0 0 3px #0f172a, 6px 6px 0 #0b0f1a, 12px 12px 0 #000000';
  const pixelShadowHover = '0 0 0 3px #0f172a, 8px 8px 0 #0b0f1a, 16px 16px 0 #000000';

  const features: Feature[] = [
    {
      title: 'AI-Powered Validation',
      description: 'Instant automated verification using advanced AI. Train models on clean Solana data.',
      icon: <BrainCircuit className="w-8 h-8" />,
      color: '#10b981'
    },
    {
      title: 'Smart Contract Security',
      description: 'Funds secured on-chain. Reduces scams and builds ecosystem trust.',
      icon: <Shield className="w-8 h-8" />,
      color: '#06b6d4'
    },
    {
      title: 'Lightning Fast Payments',
      description: 'Sub-second finality on Solana. Validators benefit from clean metadata.',
      icon: <Zap className="w-8 h-8" />,
      color: '#f59e0b'
    },
    {
      title: 'Community Powered',
      description: 'Decentralized validation network. Everyone can contribute and earn.',
      icon: <Users className="w-8 h-8" />,
      color: '#ec4899'
    }
  ];

  // Trigger animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          features.forEach((_, index) => {
            setTimeout(() => {
              setCardStates(prev => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, index * 120);
          });
        } else {
          setCardStates([false, false, false, false]);
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Animate cards with smooth 3D entrance
  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll('[data-card]');
    if (!cards) return;

    cards.forEach((card, i) => {
      if (cardStates[i]) {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 42,
            rotationY: -18,
            scale: 0.9,
            boxShadow: pixelShadowBase,
            z: 0
          },
          {
            opacity: 1,
            y: 0,
            rotationY: 0,
            scale: 1.04,
            boxShadow: pixelShadowHover,
            z: 12,
            duration: 0.65,
            ease: 'back.out(1.5)'
          }
        );

        // Hold a subtle lift once settled
        gsap.to(card, {
          boxShadow: pixelShadowBase,
          scale: 1.01,
          z: 6,
          delay: 0.45,
          duration: 0.3,
          ease: 'power2.out'
        });
      } else {
        gsap.set(card, {
          opacity: 0,
          y: 60,
          rotationY: -25,
          scale: 0.86,
          boxShadow: pixelShadowBase,
          z: 0
        });
      }
    });
  }, [cardStates]);

  // Handle card hover animations
  const handleCardHover = (index: number, isHovering: boolean) => {
    setHoveredCard(isHovering ? index : null);
    const card = containerRef.current?.querySelector(`[data-card="${index}"]`);
    if (!card) return;

    if (isHovering) {
      gsap.to(card, {
        y: -14,
        scale: 1.05,
        boxShadow: pixelShadowHover,
        z: 14,
        duration: 0.22,
        ease: 'power2.out'
      });
    } else {
      gsap.to(card, {
        y: 0,
        scale: 1.01,
        boxShadow: pixelShadowBase,
        z: 6,
        duration: 0.22,
        ease: 'power2.out'
      });
    }
  };

  return (
    <div ref={containerRef} className="relative w-full py-20 md:py-32 px-4">
      {/* Background gradient accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      {/* Cards Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            data-card={index}
            onMouseEnter={() => handleCardHover(index, true)}
            onMouseLeave={() => handleCardHover(index, false)}
            onPointerEnter={() => handleCardHover(index, true)}
            onPointerLeave={() => handleCardHover(index, false)}
            onTouchStart={() => handleCardHover(index, true)}
            onTouchEnd={() => handleCardHover(index, false)}
            className="group relative cursor-pointer"
            style={{
              perspective: '1200px',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Card Container */}
            <div className="relative h-full p-5 rounded-sm backdrop-blur-sm transition-all duration-500"
              style={{
                background: cardStates[index]
                  ? 'linear-gradient(135deg, rgba(31, 41, 55, 0.9) 0%, rgba(24, 24, 27, 0.75) 100%)'
                  : 'linear-gradient(135deg, rgba(24, 24, 27, 0.85) 0%, rgba(15, 15, 18, 0.75) 100%)',
                border: '3px solid #0f172a',
                imageRendering: 'pixelated',
                boxShadow: cardStates[index]
                  ? pixelShadowHover
                  : pixelShadowBase
              }}
            >
              {/* Icon with animated background */}
              <div className="relative mb-4 w-12 h-12 rounded-none flex items-center justify-center overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))`,
                  border: '2px solid #3f3f46',
                  boxShadow: hoveredCard === index 
                    ? '0 0 0 3px rgba(255,255,255,0.08)'
                    : '0 0 0 2px rgba(255,255,255,0.04)'
                }}
              >
                <div style={{ color: feature.color }}>
                  {feature.icon}
                </div>
                
                {/* Icon glow effect on hover */}
                {hoveredCard === index && (
                  <div className="absolute inset-0 rounded-xl animate-pulse"
                    style={{
                      background: `${feature.color}20`
                    }}
                  />
                )}
              </div>

              {/* Content */}
              <h3 className="text-lg md:text-xl font-bold mb-2 text-white transition-colors duration-300">
                {feature.title}
              </h3>

              <p className="text-xs md:text-sm text-zinc-400 leading-relaxed mb-4">
                {feature.description}
              </p>

              {/* Interactive bottom element */}
              <div className="flex items-center gap-2 text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs">
                <span className="font-medium">Details</span>
                <ArrowRight className="w-4 h-4" />
              </div>

              {/* Decorative corner accent */}
              {/* Pixel frame overlay (monochrome) */}
              <div
                className="absolute inset-0 rounded-sm pointer-events-none"
                style={{
                  border: '3px solid transparent',
                  borderImageSlice: 3,
                  borderImageSource: 'repeating-linear-gradient(90deg, #b0b0b8 0 8px, transparent 8px 16px)',
                  mixBlendMode: 'screen',
                  imageRendering: 'pixelated'
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <style>{`
        @keyframes shimmer {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default FeatureCardsWithThreads;

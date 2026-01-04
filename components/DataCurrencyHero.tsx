'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface TextCubeProps {
  maxAngle?: number;
  radius?: number;
  fontSize?: number;
  autoAnimate?: boolean;
  rippleOnClick?: boolean;
  textColor?: string;
  faceColor?: string;
  borderStyle?: string;
  shadow?: string;
}

const DataCurrencyHero: React.FC<TextCubeProps> = ({
  maxAngle = 30,
  radius = 5,
  fontSize = 60,
  autoAnimate = true,
  rippleOnClick = true,
  textColor = '#10b981',
  faceColor = '#0f172a',
  borderStyle = '1px solid rgba(16, 185, 129, 0.3)',
  shadow = '0 0 20px rgba(16, 185, 129, 0.2)'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timer | null>(null);
  const cubeRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [lineAnimated, setLineAnimated] = useState([false, false, false, false]);

  const words = ['DATA', 'IS', 'NEW', 'CURRENCY'];

  const handleMouseMove = (e: MouseEvent) => {
    if (!containerRef.current) return;

    Object.entries(cubeRefs.current).forEach(([_, cube]) => {
      if (!cube) return;

      const rect = cube.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const maxDistance = 300;

      // Cursor following rotation
      const angleX = ((e.clientY - centerY) / window.innerHeight) * maxAngle;
      const angleY = ((e.clientX - centerX) / window.innerWidth) * maxAngle;

      gsap.to(cube, {
        rotationX: angleX,
        rotationY: angleY,
        duration: 0.15,
        overwrite: 'auto'
      });

      // Light up based on proximity to cursor
      const frontFace = cube.querySelector('[data-face="front"]') as HTMLElement;
      if (frontFace && distance < maxDistance) {
        const intensity = 1 - distance / maxDistance;
        const glowColor = textColor;
        gsap.to(frontFace, {
          boxShadow: `0 0 ${20 + intensity * 30}px ${glowColor}${Math.round(intensity * 200).toString(16).padStart(2, '0')}`,
          duration: 0.1,
          overwrite: 'auto'
        });
      } else if (frontFace) {
        gsap.to(frontFace, {
          boxShadow: shadow,
          duration: 0.3,
          overwrite: 'auto'
        });
      }
    });
  };

  const handleCubeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const cube = e.currentTarget;
    const frontFace = cube.querySelector('[data-face="front"]') as HTMLElement;
    
    if (frontFace) {
      gsap.to(frontFace, {
        boxShadow: `0 0 40px ${textColor}ff, 0 0 60px ${textColor}80`,
        duration: 0.1,
        onComplete: () => {
          gsap.to(frontFace, {
            boxShadow: shadow,
            duration: 0.3
          });
        }
      });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          words.forEach((_, index) => {
            setTimeout(() => {
              setLineAnimated(prev => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, index * 200);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoAnimate) return;

    const animate = () => {
      Object.values(cubeRefs.current).forEach((cube) => {
        if (!cube) return;

        gsap.to(cube, {
          rotationX: Math.random() * maxAngle - maxAngle / 2,
          rotationY: Math.random() * maxAngle - maxAngle / 2,
          duration: 3 + Math.random() * 2,
          ease: 'sine.inOut',
          overwrite: 'auto'
        });
      });

      timerRef.current = setTimeout(animate, 3000 + Math.random() * 2000);
    };

    animate();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current as any);
    };
  }, [autoAnimate, maxAngle]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      data-cube-ref="true"
      className="relative w-full py-16 md:py-24 px-4 flex items-center justify-center"
      style={{
        perspective: '1200px',
        transformStyle: 'preserve-3d'
      }}
    >
      <div className="max-w-2xl w-full space-y-6 md:space-y-8">
        {words.map((word, lineIdx) => (
          <div
            key={lineIdx}
            className="flex gap-3 md:gap-4 justify-center items-center"
            style={{
              opacity: lineAnimated[lineIdx] ? 1 : 0,
              transform: lineAnimated[lineIdx] ? 'translateX(0) scale(1)' : 'translateX(-50px) scale(0.95)',
              transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
              transitionDelay: `${lineIdx * 150}ms`
            }}
          >
            {word.split('').map((char, charIdx) => {
              const globalId = lineIdx * 10 + charIdx;
              return (
                <div
                  key={globalId}
                  ref={(el) => {
                    if (el) cubeRefs.current[globalId] = el;
                  }}
                  onClick={handleCubeClick}
                  className="cursor-pointer flex-shrink-0"
                  style={{
                    width: 'clamp(40px, 8vw, 80px)',
                    aspectRatio: '1',
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.2s ease-out',
                    position: 'relative',
                    perspective: '1000px'
                  }}
                >
                  {/* Front face */}
                  <div
                    data-face="front"
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      border: borderStyle,
                      background: faceColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '4px',
                      boxShadow: shadow,
                      transformStyle: 'preserve-3d',
                      transform: 'translateZ(20px)',
                      fontSize: 'clamp(20px, 5vw, 36px)',
                      fontFamily: "'Courier New', monospace",
                      fontWeight: '900',
                      color: textColor,
                      textShadow: `0 0 10px ${textColor}80`,
                      letterSpacing: '0.05em',
                      transition: 'box-shadow 0.3s ease'
                    }}
                  >
                    {char}
                  </div>
                  {/* Back face */}
                  <div
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      border: borderStyle,
                      background: `rgba(15, 23, 42, 0.6)`,
                      borderRadius: '4px',
                      transformStyle: 'preserve-3d',
                      transform: 'translateZ(-20px) rotateY(180deg)'
                    }}
                  />
                  {/* Top face */}
                  <div
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '40px',
                      background: `rgba(16, 185, 129, 0.5)`,
                      borderRadius: '2px',
                      transformStyle: 'preserve-3d',
                      transform: 'rotateX(90deg) translateZ(20px)',
                      top: '0',
                      opacity: 0.7
                    }}
                  />
                  {/* Bottom face */}
                  <div
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '40px',
                      background: `rgba(16, 185, 129, 0.3)`,
                      borderRadius: '2px',
                      transformStyle: 'preserve-3d',
                      transform: 'rotateX(-90deg) translateZ(20px)',
                      bottom: '0',
                      opacity: 0.5
                    }}
                  />
                  {/* Right face */}
                  <div
                    style={{
                      position: 'absolute',
                      width: '40px',
                      height: '100%',
                      background: `rgba(16, 185, 129, 0.6)`,
                      borderRadius: '2px',
                      transformStyle: 'preserve-3d',
                      transform: 'rotateY(90deg) translateZ(20px)',
                      right: '0',
                      opacity: 0.8
                    }}
                  />
                  {/* Left face */}
                  <div
                    style={{
                      position: 'absolute',
                      width: '40px',
                      height: '100%',
                      background: `rgba(16, 185, 129, 0.3)`,
                      borderRadius: '2px',
                      transformStyle: 'preserve-3d',
                      transform: 'rotateY(-90deg) translateZ(20px)',
                      left: '0',
                      opacity: 0.5
                    }}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataCurrencyHero;

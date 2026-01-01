
import React, { useState, useEffect, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  const ringRef = useRef({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    // Advanced check for mobile/touch
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isMobile = window.innerWidth < 1024;
    
    if (isTouchDevice || isMobile) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);

    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      if (!target) return;

      const isClickable = 
        window.getComputedStyle(target).cursor === 'pointer' || 
        ['BUTTON', 'A', 'SELECT', 'INPUT', 'TEXTAREA', 'LABEL'].includes(target.tagName) ||
        target.closest('.group') !== null ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.closest('[role="button"]') !== null;
      
      setIsPointer(isClickable);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    let rafId: number;
    const animateRing = () => {
      const lerp = 0.18;
      ringRef.current.x += (position.x - ringRef.current.x) * lerp;
      ringRef.current.y += (position.y - ringRef.current.y) * lerp;
      setRingPos({ x: ringRef.current.x, y: ringRef.current.y });
      rafId = requestAnimationFrame(animateRing);
    };
    rafId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(rafId);
    };
  }, [position]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[10000] hidden lg:block">
      {/* Halo Glow */}
      <div 
        className="absolute top-0 left-0 w-[120px] h-[120px] rounded-full blur-2xl opacity-30"
        style={{ 
          transform: `translate3d(${position.x - 60}px, ${position.y - 60}px, 0)`,
          background: 'radial-gradient(circle, rgba(0, 113, 227, 0.2) 0%, rgba(0, 113, 227, 0) 70%)',
        }}
      />

      {/* Main Dot */}
      <div 
        className="absolute top-0 left-0 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        style={{ 
          transform: `translate3d(${position.x - 3}px, ${position.y - 3}px, 0) scale(${isClicking ? 2 : 1})`,
          transition: 'transform 0.1s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
      />

      {/* Trailing Ring */}
      <div 
        className={`absolute top-0 left-0 border border-white/30 rounded-full flex items-center justify-center transition-all duration-300 ${
          isPointer ? 'bg-white/10 border-white/50' : 'bg-white/5'
        }`}
        style={{ 
          width: isPointer ? '60px' : '24px',
          height: isPointer ? '60px' : '24px',
          transform: `translate3d(${ringPos.x - (isPointer ? 30 : 12)}px, ${ringPos.y - (isPointer ? 30 : 12)}px, 0) scale(${isClicking ? 0.8 : 1})`,
          opacity: isClicking ? 0.5 : 1,
        }}
      >
        {isPointer && (
          <div className="text-[7px] font-black tracking-widest text-white uppercase opacity-60">
            View
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomCursor;

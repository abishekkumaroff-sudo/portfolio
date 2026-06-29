import { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [isClicking, setIsClicking] = useState(false);
  
  const trailRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Disable on touch screens
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    const handleMouseEnter = () => {
      setIsHidden(false);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Dynamic hover detection
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') !== null || 
        target.closest('button') !== null || 
        target.classList.contains('cursor-hover-scale') ||
        target.closest('.cursor-hover-scale') !== null;
        
      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    // Smooth trailing animation frame
    let animationFrameId: number;
    const updateTrail = () => {
      const targetX = position.x;
      const targetY = position.y;
      
      trailRef.current.x += (targetX - trailRef.current.x) * 0.12;
      trailRef.current.y += (targetY - trailRef.current.y) * 0.12;
      
      setTrail({ x: trailRef.current.x, y: trailRef.current.y });
      animationFrameId = requestAnimationFrame(updateTrail);
    };

    animationFrameId = requestAnimationFrame(updateTrail);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, [position.x, position.y]);

  // Don't render on server/touch devices
  if (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  if (isHidden) return null;

  return (
    <>
      {/* Outer Glow Ring */}
      <div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-9998 mix-blend-screen transition-transform duration-200 ease-out"
        style={{
          transform: `translate3d(${trail.x - 16}px, ${trail.y - 16}px, 0) scale(${isHovered ? 1.8 : isClicking ? 0.8 : 1})`,
          width: '32px',
          height: '32px',
          border: `1.5px solid ${isHovered ? '#FF6D29' : 'rgba(255, 109, 41, 0.45)'}`,
          boxShadow: isHovered ? '0 0 15px rgba(255, 109, 41, 0.4)' : 'none',
          backgroundColor: isHovered ? 'rgba(255, 109, 41, 0.05)' : 'transparent',
        }}
      />
      {/* Inner Solid Dot */}
      <div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-9999 transition-transform duration-100 ease-out"
        style={{
          transform: `translate3d(${position.x - 4}px, ${position.y - 4}px, 0) scale(${isHovered ? 0.5 : isClicking ? 1.5 : 1})`,
          width: '8px',
          height: '8px',
          backgroundColor: '#FF6D29',
          boxShadow: '0 0 8px rgba(255, 109, 41, 0.8)',
        }}
      />
    </>
  );
}

import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const positionRef = useRef({ x: 0, y: 0 });
  const { theme } = useTheme();

  useEffect(() => {
    // Check if device is mobile or touch-enabled
    const checkDevice = () => {
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(isTouch);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    if (isMobile) return;

    const handleMouseMove = (e) => {
      positionRef.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // Smooth trailing effect for the ring
    let frameId;
    const updateRing = () => {
      setRingPosition((prev) => {
        const dx = positionRef.current.x - prev.x;
        const dy = positionRef.current.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      frameId = requestAnimationFrame(updateRing);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      const isClickable = Boolean(
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        (target.closest && target.closest('button')) || 
        (target.closest && target.closest('a')) || 
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' ||
        (target.getAttribute && target.getAttribute('role') === 'button')
      );
      
      setIsHovering(isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    frameId = requestAnimationFrame(updateRing);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(frameId);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      <div 
        className="cursor-dot"
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          backgroundColor: theme === 'dark' ? '#3b82f6' : '#2563eb',
          width: isHovering ? '12px' : '8px',
          height: isHovering ? '12px' : '8px'
        }}
      />
      <div 
        className="cursor-ring"
        style={{ 
          left: `${ringPosition.x}px`, 
          top: `${ringPosition.y}px`,
          borderColor: theme === 'dark' ? '#8b5cf6' : '#7c3aed',
          transform: `translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`,
          backgroundColor: isHovering ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
          borderWidth: isHovering ? '1px' : '2px'
        }}
      />
    </>
  );
}

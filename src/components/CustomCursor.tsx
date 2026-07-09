/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isMobile, setIsMobile] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Detect mobile or touch devices to disable custom cursor
    const checkDevice = () => {
      const mobile = window.matchMedia('(max-width: 768px)').matches || 
                     ('ontouchstart' in window) || 
                     (navigator.maxTouchPoints > 0);
      setIsMobile(mobile);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    if (!isMobile) {
      const moveCursor = (e: MouseEvent) => {
        cursorX.set(e.clientX - 16);
        cursorY.set(e.clientY - 16);
        if (!isVisible) setIsVisible(true);
      };

      const handleMouseLeave = () => setIsVisible(false);
      const handleMouseEnter = () => setIsVisible(true);

      const addHoverEvents = () => {
        const hoverables = document.querySelectorAll(
          'a, button, [role="button"], input, select, textarea, .hover-trigger'
        );
        hoverables.forEach((el) => {
          el.addEventListener('mouseenter', () => setIsHovered(true));
          el.addEventListener('mouseleave', () => setIsHovered(false));
        });
      };

      window.addEventListener('mousemove', moveCursor);
      document.addEventListener('mouseleave', handleMouseLeave);
      document.addEventListener('mouseenter', handleMouseEnter);
      
      // Setup hover listeners initially and on a slight delay to allow React hydration
      addHoverEvents();
      const timer = setTimeout(addHoverEvents, 1000);

      // We also listen to clicks to create a quick pulse animation
      const handleMouseDown = () => {
        const mainCursor = document.getElementById('custom-cursor-inner');
        if (mainCursor) {
          mainCursor.style.transform = 'scale(0.8)';
        }
      };
      const handleMouseUp = () => {
        const mainCursor = document.getElementById('custom-cursor-inner');
        if (mainCursor) {
          mainCursor.style.transform = 'scale(1)';
        }
      };

      window.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mouseup', handleMouseUp);

      return () => {
        window.removeEventListener('mousemove', moveCursor);
        document.removeEventListener('mouseleave', handleMouseLeave);
        document.removeEventListener('mouseenter', handleMouseEnter);
        window.removeEventListener('mousedown', handleMouseDown);
        window.removeEventListener('mouseup', handleMouseUp);
        clearTimeout(timer);
      };
    }

    return () => {
      window.removeEventListener('resize', checkDevice);
    };
  }, [isMobile, isVisible, cursorX, cursorY]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Outer Spring Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary pointer-events-none z-50 mix-blend-difference hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? 'rgba(37, 99, 235, 0.15)' : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
      {/* Inner Dot */}
      <div
        id="custom-cursor-inner"
        className="fixed w-2 h-2 bg-primary rounded-full pointer-events-none z-50 mix-blend-difference hidden md:block transition-transform duration-150 ease-out"
        style={{
          left: `${cursorX.get() + 12}px`,
          top: `${cursorY.get() + 12}px`,
        }}
      />
    </>
  );
}

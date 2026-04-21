// components/CricketCursor.jsx
import { useEffect, useRef } from "react";

export function CricketCursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const ballRef  = useRef(null);
  const pos = useRef({ x: -200, y: -200 });
  const smooth = useRef({ x: -200, y: -200 });
  const rafId = useRef(null);
 
  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
      if (ballRef.current) {
        ballRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };
    
    const animate = () => {
      smooth.current.x += (pos.current.x - smooth.current.x) * 0.12;
      smooth.current.y += (pos.current.y - smooth.current.y) * 0.12;
      if (outerRef.current) {
        outerRef.current.style.transform = `translate(${smooth.current.x}px, ${smooth.current.y}px)`;
      }
      rafId.current = requestAnimationFrame(animate);
    };
    
    // Get all interactive elements
    const hoverEls = document.querySelectorAll(
      "a, button, .premium-card, input, textarea, .btn-trade, .btn-shimmer, .portfolio-card, [role='button'], .glass, .ticker-item"
    );
    
    const onEnter = () => {
      document.body.classList.add("hover-active");
      if (ballRef.current) {
        ballRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) scale(1)`;
      }
    };
    
    const onLeave = () => {
      document.body.classList.remove("hover-active");
      if (ballRef.current) {
        ballRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) scale(0)`;
      }
    };
    
    hoverEls.forEach(el => { 
      el.addEventListener("mouseenter", onEnter); 
      el.addEventListener("mouseleave", onLeave); 
    });
    
    document.addEventListener("mousemove", onMove);
    rafId.current = requestAnimationFrame(animate);
    
    // Cleanup function
    return () => { 
      document.removeEventListener("mousemove", onMove);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
      hoverEls.forEach(el => { 
        el.removeEventListener("mouseenter", onEnter); 
        el.removeEventListener("mouseleave", onLeave); 
      });
    };
  }, []);
 
  return (
    <>
      {/* Outer Ring */}
      <div 
        className="cur-outer" 
        ref={outerRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 9999,
          pointerEvents: "none",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: "2px solid rgba(0, 208, 156, 0.7)",
          transform: "translate(-50%, -50%)",
          transition: "width 0.3s ease, height 0.3s ease, border-color 0.3s ease, background 0.3s ease",
          mixBlendMode: "normal",
          willChange: "transform",
        }}
      />
      
      {/* Inner Dot */}
      <div 
        className="cur-inner" 
        ref={innerRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 10000,
          pointerEvents: "none",
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: "#00D09C",
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 15px rgba(0, 208, 156, 0.9)",
          transition: "transform 0.1s ease",
          willChange: "transform",
        }}
      />
      
      {/* Cricket Ball Icon */}
      <div 
        className="cur-ball" 
        ref={ballRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 9998,
          pointerEvents: "none",
          fontSize: "28px",
          transform: "translate(-50%, -130%) scale(0) rotate(-20deg)",
          opacity: 0,
          transition: "transform 0.3s cubic-bezier(0.34, 1.2, 0.64, 1), opacity 0.3s ease",
          willChange: "transform, opacity",
          filter: "drop-shadow(0 0 5px rgba(0, 208, 156, 0.5))",
        }}
      >
        🏏
      </div>
      
      {/* Add global styles for cursor effects */}
      <style>{`
        /* Hide default cursor */
        body, a, button, input, textarea, .premium-card, .btn-trade {
          cursor: none !important;
        }
        
        /* Hover active styles */
        body.hover-active .cur-outer {
          width: 70px !important;
          height: 70px !important;
          background: rgba(0, 208, 156, 0.08) !important;
          border-color: #00D09C !important;
          box-shadow: 0 0 20px rgba(0, 208, 156, 0.2) !important;
        }
        
        body.hover-active .cur-inner {
          transform: translate(-50%, -50%) scale(1.5) !important;
          background: #00FFB5 !important;
          box-shadow: 0 0 20px rgba(0, 255, 181, 0.8) !important;
        }
        
        body.hover-active .cur-ball {
          transform: translate(-50%, -130%) scale(1) rotate(0deg) !important;
          opacity: 1 !important;
        }
        
        /* Click animation */
        .cur-inner:active {
          transform: translate(-50%, -50%) scale(0.8) !important;
          transition: transform 0.05s ease !important;
        }
        
        /* Smooth transitions */
        .cur-outer, .cur-inner, .cur-ball {
          transition-timing-function: cubic-bezier(0.2, 0.9, 0.4, 1.1);
        }
        
        /* Hide cursor on mobile devices */
        @media (max-width: 768px) {
          body, a, button, input, textarea, .premium-card, .btn-trade {
            cursor: auto !important;
          }
          .cur-outer, .cur-inner, .cur-ball {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
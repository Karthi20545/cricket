// components/Nav.jsx
import { useState, useEffect } from "react";

const navLinks = ["Markets","Trade","Portfolio","Analytics","About"];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
 
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
 
  const scrollTo = id => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior:"smooth", block:"start" });
  };
 
  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:700,
      padding:"0 5vw", height:70,
      display:"flex", alignItems:"center", justifyContent:"space-between",
      background: scrolled ? "rgba(4,8,15,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(200,169,81,0.12)" : "none",
      transition:"background .4s,backdrop-filter .4s,border-color .4s"
    }}>
      <div style={{display:"flex", alignItems:"center", gap:10, cursor:"none"}} onClick={() => scrollTo("hero")}>
        <span style={{fontSize:26}}>🏏</span>
        <span style={{fontFamily:"'Playfair Display',serif", fontSize:22, letterSpacing:2, color:"#C8A951"}}>PITCH<span style={{color:"#F0EDE6"}}>STOCK</span></span>
      </div>
 
      <div style={{display:"flex", gap:36, alignItems:"center"}} className="nav-desktop">
        {navLinks.map(l => (
          <button key={l} onClick={() => scrollTo(l.toLowerCase())} style={{
            background:"none", border:"none", color:"#A0A8B8", fontFamily:"'DM Sans',sans-serif",
            fontSize:13, letterSpacing:1.5, textTransform:"uppercase", cursor:"none",
            transition:"color .3s", padding:0
          }}
          onMouseEnter={e=>e.currentTarget.style.color="#C8A951"}
          onMouseLeave={e=>e.currentTarget.style.color="#A0A8B8"}>
            {l}
          </button>
        ))}
        <button className="btn-shimmer" style={{
          border:"none", color:"#04080F", fontFamily:"'DM Sans',sans-serif",
          fontWeight:700, fontSize:13, letterSpacing:1, textTransform:"uppercase",
          padding:"10px 24px", borderRadius:4, cursor:"none",
        }} onClick={() => scrollTo("cta")}>
          Start Trading
        </button>
      </div>
 
      <button onClick={() => setOpen(!open)} style={{
        display:"none", background:"none", border:"none", color:"#C8A951",
        fontSize:22, cursor:"none",
      }} className="hamburger">☰</button>
 
      {open && (
        <div className="glass" style={{
          position:"fixed", top:70, left:0, right:0,
          display:"flex", flexDirection:"column", alignItems:"center", gap:24, padding:"30px 0",
        }}>
          {navLinks.map(l => (
            <button key={l} onClick={() => scrollTo(l.toLowerCase())} style={{
              background:"none", border:"none", color:"#F0EDE6", fontFamily:"'DM Sans',sans-serif",
              fontSize:16, cursor:"none",
            }}>{l}</button>
          ))}
        </div>
      )}
 
      <style>{`@media(max-width:768px){.nav-desktop{display:none!important}.hamburger{display:flex!important}}`}</style>
    </nav>
  );
}
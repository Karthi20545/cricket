// components/Hero.jsx - Ultra Clear Version
import { useState, useEffect } from "react";

export function Hero() {
  const [count, setCount] = useState({ players:0, trades:0, vol:0 });
  useEffect(() => {
    const targets = { players:12400, trades:3800000, vol:920 };
    const duration = 2200;
    const start = performance.now();
    const raf = () => {
      const t = Math.min((performance.now()-start)/duration, 1);
      const ease = 1 - Math.pow(1-t, 3);
      setCount({
        players: Math.round(targets.players * ease),
        trades:  Math.round(targets.trades  * ease),
        vol:     Math.round(targets.vol     * ease),
      });
      if (t < 1) requestAnimationFrame(raf);
    };
    setTimeout(() => requestAnimationFrame(raf), 800);
  }, []);
 
  return (
    <section id="hero" className="noise" style={{
      minHeight:"100vh", display:"flex", alignItems:"center",
      padding:"120px 6vw 80px", position:"relative", overflow:"hidden",
      // Clear cricket background - Minimal overlay
      backgroundImage: "url('https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2067&auto=format&fit=crop')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: "fixed",
    }}>
      {/* Very light overlay - only 20% opacity for maximum background visibility */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "linear-gradient(135deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.15) 100%)",
        pointerEvents: "none",
        zIndex: 0,
      }}/>
      
      <div style={{maxWidth:720, position:"relative", zIndex:2}}>
        <div className="fade-up" style={{
          display:"inline-flex", alignItems:"center", gap:8,
          border:"1px solid rgba(200,169,81,0.6)", borderRadius:30,
          padding:"6px 18px", marginBottom:32,
          background:"rgba(0,0,0,0.5)",
          backdropFilter: "blur(10px)",
        }}>
          <span style={{animation:"blink 2s infinite", fontSize:8, color:"#1DB95A"}}>●</span>
          <span style={{fontFamily:"'DM Sans',sans-serif", fontSize:12, fontWeight:600, letterSpacing:2, color:"#C8A951", textTransform:"uppercase"}}>
            Live Markets Open · IPL Season 2025
          </span>
        </div>
 
        <h1 className="fade-up delay-1" style={{
          fontFamily:"'Playfair Display',serif",
          fontSize:"clamp(48px,7vw,96px)", lineHeight:.95, marginBottom:28,
          fontWeight:900,
          color: "#FFFFFF",
          textShadow: "2px 2px 8px rgba(0,0,0,0.5)",
        }}>
          Trade Cricket<br/>
          <span className="grad-text">Stars Like</span><br/>
          <em style={{fontStyle:"italic", color:"#F0EDE6"}}>Stocks.</em>
        </h1>
 
        <p className="fade-up delay-2" style={{
          fontFamily:"'DM Sans',sans-serif", fontSize:"clamp(15px,1.6vw,18px)",
          lineHeight:1.75, color:"#FFFFFF", maxWidth:520, marginBottom:44, fontWeight:500,
          textShadow: "1px 1px 4px rgba(0,0,0,0.5)",
          background: "rgba(0,0,0,0.4)",
          padding: "12px 20px",
          borderRadius: "8px",
          backdropFilter: "blur(8px)",
        }}>
          The world's first premium fantasy cricket exchange. Buy, sell & hold player stocks in real-time. Profit from performance. Build your elite portfolio.
        </p>
 
        <div className="fade-up delay-3" style={{display:"flex", gap:16, flexWrap:"wrap", marginBottom:60}}>
          <button className="btn-shimmer" style={{
            border:"none", color:"#04080F", fontFamily:"'DM Sans',sans-serif",
            fontWeight:700, fontSize:15, letterSpacing:1, textTransform:"uppercase",
            padding:"16px 40px", borderRadius:4, cursor:"pointer",
            boxShadow:"0 8px 30px rgba(0,0,0,0.3)",
            transition: "transform 0.3s ease",
          }}
          onMouseEnter={e=>{e.currentTarget.style.transform = "translateY(-2px)"}}
          onMouseLeave={e=>{e.currentTarget.style.transform = "translateY(0)"}}>
            Start Trading Free
          </button>
          <button style={{
            background:"rgba(0,0,0,0.5)", border:"1px solid rgba(255,255,255,0.4)",
            color:"#F0EDE6", fontFamily:"'DM Sans',sans-serif",
            fontWeight:500, fontSize:15, padding:"16px 36px", borderRadius:4, cursor:"pointer",
            transition:"all 0.3s ease", backdropFilter: "blur(8px)",
          }}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="#C8A951"; e.currentTarget.style.color="#C8A951"; e.currentTarget.style.background="rgba(200,169,81,0.3)"}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.4)"; e.currentTarget.style.color="#F0EDE6"; e.currentTarget.style.background="rgba(0,0,0,0.5)"}}>
            ▶ Watch Demo
          </button>
        </div>
 
        <div className="fade-up delay-4" style={{display:"flex", gap:48, flexWrap:"wrap"}}>
          {[
            { val: count.players.toLocaleString()+"+", label:"Active Traders" },
            { val: "₹"+count.vol+"Cr+",               label:"Volume Traded" },
            { val: count.trades.toLocaleString()+"+",  label:"Trades Executed" },
          ].map((s,i) => (
            <div key={i} style={{
              background: "rgba(0,0,0,0.4)",
              padding: "10px 20px",
              borderRadius: "8px",
              backdropFilter: "blur(8px)",
            }}>
              <div style={{fontFamily:"'Playfair Display',serif", fontSize:"clamp(28px,3vw,42px)",
                color:"#C8A951", fontWeight:700, lineHeight:1}}>{s.val}</div>
              <div style={{fontFamily:"'DM Sans',sans-serif", fontSize:12, letterSpacing:2,
                color:"#FFFFFF", textTransform:"uppercase", marginTop:4}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
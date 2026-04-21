// components/Services.jsx
const services = [
  { icon:"📈", title:"Player Stock Exchange",      color:"#00D09C",
    desc:"Buy & sell cricket player stocks just like equity. Price moves with real match performance, form & market demand.",
    badge:"Live Market", metric:"₹920Cr+ Volume" },
  { icon:"🧠", title:"AI-Powered Analytics",        color:"#00D09C",
    desc:"Deep ML models predict player value shifts before they happen. Get ahead of the market with predictive intelligence.",
    badge:"98% Accuracy", metric:"Real-time" },
  { icon:"⚡", title:"Real-Time Trading Engine",    color:"#00D09C",
    desc:"Sub-millisecond order execution. Live orderbook, depth charts, and instant portfolio sync across all devices.",
    badge:"<1ms Latency", metric:"24/7 Uptime" },
  { icon:"🏆", title:"Fantasy League Integration", color:"#00D09C",
    desc:"Your trading profits unlock exclusive fantasy leagues with massive prize pools. Play. Trade. Win. Repeat.",
    badge:"₹2Cr+ Prizes", metric:"Weekly" },
  { icon:"🔐", title:"Secure Asset Custody",        color:"#00D09C",
    desc:"Bank-grade encryption & SEBI-compliant fund management. Your assets are audited, insured, and always accessible.",
    badge:"ISO 27001", metric:"Insured" },
  { icon:"📊", title:"Pro Portfolio Dashboard",    color:"#00D09C",
    desc:"Track P&L, exposure, batting stats correlations, and market cap in one gorgeous command center.",
    badge:"Advanced", metric:"Real-time Sync" },
];

export function Services() {
  return (
    <section id="trade" style={{
      padding:"100px 6vw",
      background:"linear-gradient(135deg, rgba(0,208,156,0.02), rgba(0,0,0,0.3))",
      position:"relative",
      overflow:"hidden",
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position:"absolute",
        top:"10%",
        right:"0",
        width:"400px",
        height:"400px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,208,156,0.05), transparent 70%)",
        animation:"floatY 12s ease-in-out infinite",
      }}/>
      <div style={{
        position:"absolute",
        bottom:"10%",
        left:"0",
        width:"300px",
        height:"300px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,255,181,0.03), transparent 70%)",
        animation:"floatY 8s ease-in-out infinite reverse",
      }}/>
      
      {/* Grid Pattern Overlay */}
      <div style={{
        position:"absolute",
        top:0,
        left:0,
        right:0,
        bottom:0,
        backgroundImage:"radial-gradient(rgba(0,208,156,0.02) 1px, transparent 1px)",
        backgroundSize:"40px 40px",
        pointerEvents:"none",
      }}/>
      
      <div style={{textAlign:"center", marginBottom:70, position:"relative", zIndex:1}}>
        {/* Services Badge */}
        <div className="fade-up" style={{
          display:"inline-flex",
          alignItems:"center",
          gap:8,
          background:"rgba(0,208,156,0.1)",
          border:"1px solid rgba(0,208,156,0.2)",
          borderRadius:30,
          padding:"6px 18px",
          marginBottom:20,
        }}>
          <span style={{
            width:8,
            height:8,
            borderRadius:"50%",
            background:"#00D09C",
            animation:"pulse 2s infinite",
          }}/>
          <span style={{
            fontFamily:"'JetBrains Mono',monospace",
            fontSize:11,
            color:"#00D09C",
            fontWeight:600,
            letterSpacing:1,
          }}>PLATFORM FEATURES</span>
        </div>
        
        <p className="fade-up delay-1" style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:12,
          letterSpacing:4,
          color:"#00D09C",
          textTransform:"uppercase",
          marginBottom:12,
          fontWeight:600,
        }}>What We Offer</p>
        
        <h2 className="fade-up delay-2" style={{
          fontFamily:"'Playfair Display',serif",
          fontSize:"clamp(32px,4vw,56px)",
          fontWeight:700,
          marginBottom:16,
          color:"#E8EDF5",
        }}>
          A Complete Trading <span className="grad-text">Ecosystem</span>
        </h2>
        
        <p className="fade-up delay-3" style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:15,
          color:"#9CA3AF",
          maxWidth:520,
          margin:"0 auto",
          lineHeight:1.7,
        }}>
          Every tool a serious cricket investor needs — all in one platform.
        </p>
      </div>
      
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",
        gap:28,
        position:"relative",
        zIndex:1,
      }}>
        {services.map((s,i) => (
          <div key={i} className={`premium-card fade-up delay-${(i%3)+1}`} style={{
            padding:"32px 28px",
            borderRadius:16,
            border:"1px solid rgba(0,208,156,0.15)",
            cursor:"pointer",
            background:"linear-gradient(135deg, rgba(0,208,156,0.04), rgba(0,0,0,0.2))",
            backdropFilter:"blur(10px)",
            transition:"all 0.3s ease",
            position:"relative",
            overflow:"hidden",
          }}
          onMouseEnter={e=>{
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.borderColor = "rgba(0,208,156,0.4)";
            e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3), 0 0 30px rgba(0,208,156,0.1)";
          }}
          onMouseLeave={e=>{
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.borderColor = "rgba(0,208,156,0.15)";
            e.currentTarget.style.boxShadow = "none";
          }}>
            {/* Animated Border Gradient */}
            <div style={{
              position:"absolute",
              top:0,
              left:0,
              right:0,
              height:3,
              background:"linear-gradient(90deg, #00D09C, #00FFB5, #00D09C)",
              transform:"scaleX(0)",
              transition:"transform 0.3s ease",
              transformOrigin:"left",
            }}
            onMouseEnter={e=>e.currentTarget.style.transform = "scaleX(1)"}
            onMouseLeave={e=>e.currentTarget.style.transform = "scaleX(0)"}/>
            
            {/* Icon Container */}
            <div style={{
              width:64,
              height:64,
              borderRadius:16,
              background:"linear-gradient(135deg, rgba(0,208,156,0.15), rgba(0,208,156,0.04))",
              border:`1px solid rgba(0,208,156,0.3)`,
              display:"flex",
              alignItems:"center",
              justifyContent:"center",
              fontSize:28,
              marginBottom:24,
              transition:"all 0.3s ease",
            }}
            onMouseEnter={e=>{
              e.currentTarget.style.transform = "scale(1.05) rotate(5deg)";
              e.currentTarget.style.borderColor = "#00D09C";
              e.currentTarget.style.boxShadow = "0 0 20px rgba(0,208,156,0.2)";
            }}
            onMouseLeave={e=>{
              e.currentTarget.style.transform = "scale(1) rotate(0deg)";
              e.currentTarget.style.borderColor = "rgba(0,208,156,0.3)";
              e.currentTarget.style.boxShadow = "none";
            }}>
              {s.icon}
            </div>
            
            {/* Title and Badge */}
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12}}>
              <h3 style={{
                fontFamily:"'Playfair Display',serif",
                fontSize:20,
                fontWeight:700,
                color:"#E8EDF5",
              }}>{s.title}</h3>
              <span style={{
                fontSize:10,
                color:"#00D09C",
                background:"rgba(0,208,156,0.15)",
                padding:"4px 10px",
                borderRadius:12,
                fontFamily:"'JetBrains Mono',monospace",
                fontWeight:600,
              }}>{s.badge}</span>
            </div>
            
            {/* Description */}
            <p style={{
              fontFamily:"'DM Sans',sans-serif",
              fontSize:13,
              lineHeight:1.8,
              color:"#9CA3AF",
              marginBottom:20,
            }}>{s.desc}</p>
            
            {/* Metric Display */}
            <div style={{
              display:"flex",
              alignItems:"center",
              gap:8,
              paddingTop:16,
              borderTop:"1px solid rgba(0,208,156,0.1)",
            }}>
              <span style={{
                fontSize:12,
                color:"#00D09C",
                fontFamily:"'JetBrains Mono',monospace",
                fontWeight:600,
              }}>📊 {s.metric}</span>
              <span style={{color:"#00D09C"}}>•</span>
              <span style={{
                fontSize:11,
                color:"#9CA3AF",
              }}>Learn more →</span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Stats Section */}
      <div style={{
        marginTop:70,
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",
        gap:24,
        position:"relative",
        zIndex:1,
      }}>
        {[
          { value:"₹920Cr+", label:"Total Trading Volume", icon:"💰", trend:"+156%" },
          { value:"50,000+", label:"Active Traders", icon:"👥", trend:"+32%" },
          { value:"4.9★", label:"User Rating", icon:"⭐", trend:"+0.4" },
          { value:"99.99%", label:"Uptime Guarantee", icon:"⚡", trend:"100%" }
        ].map((stat, i) => (
          <div key={i} style={{
            textAlign:"center",
            padding:"24px",
            background:"linear-gradient(135deg, rgba(0,208,156,0.04), rgba(0,0,0,0.2))",
            borderRadius:12,
            border:"1px solid rgba(0,208,156,0.1)",
            transition:"all 0.3s ease",
          }}
          onMouseEnter={e=>{
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.borderColor = "rgba(0,208,156,0.3)";
          }}
          onMouseLeave={e=>{
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.borderColor = "rgba(0,208,156,0.1)";
          }}>
            <div style={{fontSize:32, marginBottom:8}}>{stat.icon}</div>
            <div style={{
              fontFamily:"'Playfair Display',serif",
              fontSize:28,
              color:"#00D09C",
              fontWeight:700,
              marginBottom:4,
            }}>{stat.value}</div>
            <div style={{
              fontFamily:"'DM Sans',sans-serif",
              fontSize:12,
              color:"#9CA3AF",
              marginBottom:8,
            }}>{stat.label}</div>
            <span style={{
              fontSize:11,
              color:"#00D09C",
              background:"rgba(0,208,156,0.15)",
              padding:"2px 8px",
              borderRadius:10,
            }}>↑ {stat.trend}</span>
          </div>
        ))}
      </div>
      
      {/* CTA Banner */}
      <div style={{
        marginTop:60,
        padding:"30px 40px",
        background:"linear-gradient(135deg, rgba(0,208,156,0.1), rgba(0,0,0,0.4))",
        borderRadius:20,
        border:"1px solid rgba(0,208,156,0.2)",
        textAlign:"center",
        position:"relative",
        zIndex:1,
        overflow:"hidden",
      }}>
        <div style={{
          position:"absolute",
          top:-50,
          right:-50,
          width:200,
          height:200,
          borderRadius:"50%",
          background:"radial-gradient(circle, rgba(0,208,156,0.1), transparent)",
        }}/>
        <h3 style={{
          fontFamily:"'Playfair Display',serif",
          fontSize:"clamp(20px,3vw,28px)",
          fontWeight:700,
          marginBottom:12,
          color:"#E8EDF5",
        }}>
          Ready to Start Trading?
        </h3>
        <p style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:14,
          color:"#9CA3AF",
          marginBottom:24,
          maxWidth:500,
          marginLeft:"auto",
          marginRight:"auto",
        }}>
          Join 50,000+ traders and start your cricket investment journey today
        </p>
        <button className="btn-trade" style={{
          background:"linear-gradient(135deg, #00D09C, #00B386)",
          border:"none",
          color:"#0A0E17",
          fontFamily:"'DM Sans',sans-serif",
          fontWeight:700,
          fontSize:14,
          padding:"14px 36px",
          borderRadius:8,
          cursor:"pointer",
          transition:"all 0.3s ease",
        }}
        onMouseEnter={e=>{
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,208,156,0.3)";
        }}
        onMouseLeave={e=>{
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}>
          Create Free Account →
        </button>
      </div>
      
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @media(max-width: 768px) {
          #trade > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
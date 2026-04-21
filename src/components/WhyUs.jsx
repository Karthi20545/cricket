// components/WhyUs.jsx
const whyCards = [
  { icon:"⚡", title:"Fastest Execution", sub:"Sub-5ms order fill", desc:"Our matching engine processes 1M+ orders per second with institutional-grade infrastructure.", metric:"99.99%", metricLabel:"Uptime" },
  { icon:"🔒", title:"100% Secure Funds", sub:"Bank-level custody",  desc:"All funds held in escrow with SEBI-registered custodians. Audited quarterly by Big 4 firms.", metric:"₹500Cr+", metricLabel:"Protected" },
  { icon:"📡", title:"Live Data Feeds",   sub:"Ball-by-ball sync",   desc:"Player stock prices update every ball bowled. Zero latency between ground reality and your portfolio.", metric:"<1ms", metricLabel:"Latency" },
  
];
 
export function WhyUs() {
  return (
    <section id="portfolio" style={{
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
        animation:"floatY 8s ease-in-out infinite",
      }}/>
      <div style={{
        position:"absolute",
        bottom:"10%",
        left:"0",
        width:"300px",
        height:"300px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,255,181,0.03), transparent 70%)",
        animation:"floatY 6s ease-in-out infinite reverse",
      }}/>
      
      {/* Grid Pattern */}
      <div style={{
        position:"absolute",
        inset:0,
        backgroundImage:"radial-gradient(rgba(0,208,156,0.02) 1px, transparent 1px)",
        backgroundSize:"40px 40px",
        pointerEvents:"none",
      }}/>
      
      <div style={{textAlign:"center", marginBottom:70, position:"relative", zIndex:1}}>
        {/* Badge */}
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
          }}>WHY CHOOSE US</span>
        </div>
        
        <p className="fade-up delay-1" style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:12,
          letterSpacing:4,
          color:"#00D09C",
          textTransform:"uppercase",
          marginBottom:12,
          fontWeight:600,
        }}>Why PitchStock</p>
        
        <h2 className="fade-up delay-2" style={{
          fontFamily:"'Playfair Display',serif",
          fontSize:"clamp(32px,4vw,56px)",
          fontWeight:700,
          color:"#E8EDF5",
        }}>
          An Unfair <span className="grad-text">Advantage</span>
        </h2>
        
        <p className="fade-up delay-3" style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:14,
          color:"#9CA3AF",
          marginTop:16,
          maxWidth:500,
          marginLeft:"auto",
          marginRight:"auto",
        }}>
          Built for serious traders who demand the best
        </p>
      </div>
      
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",
        gap:28,
        position:"relative",
        zIndex:1,
      }}>
        {whyCards.map((c,i) => (
          <div key={i} className={`premium-card fade-up delay-${i+1}`} style={{
            border:"1px solid rgba(0,208,156,0.15)",
            borderRadius:20,
            padding:"36px 28px",
            background:"linear-gradient(135deg, rgba(0,208,156,0.04), rgba(0,0,0,0.2))",
            cursor:"pointer",
            position:"relative",
            overflow:"hidden",
            transition:"all 0.3s ease",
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
              border:"1px solid rgba(0,208,156,0.3)",
              display:"flex",
              alignItems:"center",
              justifyContent:"center",
              fontSize:32,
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
              {c.icon}
            </div>
            
            {/* Title */}
            <h3 style={{
              fontFamily:"'Playfair Display',serif",
              fontSize:22,
              fontWeight:700,
              marginBottom:4,
              color:"#E8EDF5",
            }}>{c.title}</h3>
            
            {/* Subtitle */}
            <div style={{
              fontFamily:"'JetBrains Mono',monospace",
              fontSize:11,
              color:"#00D09C",
              letterSpacing:1,
              marginBottom:14,
              fontWeight:600,
            }}>{c.sub}</div>
            
            {/* Description */}
            <p style={{
              fontFamily:"'DM Sans',sans-serif",
              fontSize:13,
              lineHeight:1.8,
              color:"#9CA3AF",
              marginBottom:20,
            }}>{c.desc}</p>
            
            {/* Metric Display */}
            <div style={{
              display:"flex",
              alignItems:"center",
              justifyContent:"space-between",
              paddingTop:16,
              marginTop:8,
              borderTop:"1px solid rgba(0,208,156,0.1)",
            }}>
              <div>
                <div style={{
                  fontSize:20,
                  fontWeight:700,
                  color:"#00D09C",
                  fontFamily:"'Playfair Display',serif",
                }}>{c.metric}</div>
                <div style={{
                  fontSize:10,
                  color:"#9CA3AF",
                  marginTop:2,
                }}>{c.metricLabel}</div>
              </div>
              <div style={{
                fontSize:12,
                color:"#00D09C",
                opacity:0.7,
              }}>
                →
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Trust Indicators */}
      <div style={{
        marginTop:70,
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",
        gap:24,
        position:"relative",
        zIndex:1,
      }}>
        {[
          { value:"1M+", label:"Orders/sec", icon:"⚡", color:"#00D09C" },
          { value:"Big 4", label:"Auditors", icon:"🔍", color:"#00D09C" },
          { value:"14", label:"Data Points", icon:"📊", color:"#00D09C" },
          { value:"24/7", label:"Support", icon:"🎧", color:"#00D09C" },
        ].map((stat, i) => (
          <div key={i} style={{
            textAlign:"center",
            padding:"20px",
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
            <div style={{fontSize:28, marginBottom:8}}>{stat.icon}</div>
            <div style={{
              fontFamily:"'Playfair Display',serif",
              fontSize:24,
              color:"#00D09C",
              fontWeight:700,
              marginBottom:4,
            }}>{stat.value}</div>
            <div style={{
              fontFamily:"'DM Sans',sans-serif",
              fontSize:11,
              color:"#9CA3AF",
            }}>{stat.label}</div>
          </div>
        ))}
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
          #portfolio > div:nth-child(2),
          #portfolio > div:nth-child(3) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
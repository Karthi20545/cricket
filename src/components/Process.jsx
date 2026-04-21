// components/Process.jsx
const steps = [
  { n:"01", icon:"📝", title:"Create Account", desc:"Sign up in 60 seconds. Complete KYC with Aadhaar + PAN. Funds available instantly via UPI.", duration:"~2 min", status:"Quick & Secure" },
  { n:"02", icon:"💰", title:"Fund Your Wallet", desc:"Deposit via UPI, NEFT or cards. Minimum ₹500. Withdraw anytime, T+1 settlement.", duration:"Instant", status:"Zero Charges" },
  { n:"03", icon:"🔍", title:"Analyse Players",  desc:"Study live form, AI predictions, historical data and market sentiment before buying.", duration:"Real-time", status:"AI Powered" },
  { n:"04", icon:"📈", title:"Trade & Profit",   desc:"Buy low, sell high. Earn dividends on each match played. Reinvest. Scale your portfolio.", duration:"24/7 Market", status:"High Returns" },
];

export function Process() {
  return (
    <section style={{
      padding:"100px 6vw",
      background:"linear-gradient(135deg, rgba(0,208,156,0.02), rgba(0,0,0,0.3))",
      position:"relative",
      overflow:"hidden",
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position:"absolute",
        top:"50%",
        left:"50%",
        transform:"translate(-50%, -50%)",
        width:"800px",
        height:"800px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,208,156,0.03), transparent 70%)",
        pointerEvents:"none",
      }}/>
      
      {/* Connecting Line Animation */}
      <div style={{
        position:"absolute",
        top:"50%",
        left:0,
        right:0,
        height:"2px",
        background:"linear-gradient(90deg, transparent, rgba(0,208,156,0.2), rgba(0,208,156,0.4), rgba(0,208,156,0.2), transparent)",
        transform:"translateY(-50%)",
        pointerEvents:"none",
        zIndex:0,
      }}/>
      
      <div style={{textAlign:"center", marginBottom:80, position:"relative", zIndex:1}}>
        {/* Trading Process Badge */}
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
          }}>START YOUR TRADING JOURNEY</span>
        </div>
        
        <p className="fade-up delay-1" style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:12,
          letterSpacing:4,
          color:"#00D09C",
          textTransform:"uppercase",
          marginBottom:12,
          fontWeight:600,
        }}>How It Works</p>
        
        <h2 className="fade-up delay-2" style={{
          fontFamily:"'Playfair Display',serif",
          fontSize:"clamp(32px,4vw,56px)",
          fontWeight:700,
          color:"#E8EDF5",
        }}>
          Four Steps to <span className="grad-text">Your First Win</span>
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
          Start trading cricket stocks in just 4 simple steps
        </p>
      </div>
      
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",
        gap:30,
        position:"relative",
        zIndex:1,
      }}>
        {steps.map((s,i) => (
          <div key={i} className={`fade-up delay-${i+1}`} style={{
            textAlign:"center",
            padding:"32px 24px",
            background:"linear-gradient(135deg, rgba(0,208,156,0.04), rgba(0,0,0,0.2))",
            backdropFilter:"blur(10px)",
            borderRadius:20,
            border:"1px solid rgba(0,208,156,0.15)",
            transition:"all 0.3s ease",
            cursor:"pointer",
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
            {/* Step Number Background */}
            <div style={{
              position:"absolute",
              top:-20,
              right:-20,
              fontSize:80,
              fontWeight:900,
              opacity:0.03,
              color:"#00D09C",
              fontFamily:"'Playfair Display',serif",
              pointerEvents:"none",
            }}>
              {s.n}
            </div>
            
            {/* Icon Container */}
            <div style={{
              width:80,
              height:80,
              borderRadius:"50%",
              margin:"0 auto 24px",
              background:"linear-gradient(135deg, rgba(0,208,156,0.15), rgba(0,208,156,0.04))",
              border:"2px solid rgba(0,208,156,0.3)",
              display:"flex",
              alignItems:"center",
              justifyContent:"center",
              fontSize:36,
              position:"relative",
              transition:"all 0.3s ease",
            }}
            onMouseEnter={e=>{
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.borderColor = "#00D09C";
              e.currentTarget.style.boxShadow = "0 0 20px rgba(0,208,156,0.2)";
            }}
            onMouseLeave={e=>{
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.borderColor = "rgba(0,208,156,0.3)";
              e.currentTarget.style.boxShadow = "none";
            }}>
              {s.icon}
              {/* Step Number Badge */}
              <div style={{
                position:"absolute",
                top:-8,
                right:-8,
                width:28,
                height:28,
                borderRadius:"50%",
                background:"linear-gradient(135deg, #00D09C, #00FFB5)",
                color:"#0A0E17",
                fontFamily:"'JetBrains Mono',monospace",
                fontSize:12,
                fontWeight:800,
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
                boxShadow:"0 0 10px rgba(0,208,156,0.5)",
              }}>{s.n}</div>
            </div>
            
            {/* Title */}
            <h3 style={{
              fontFamily:"'Playfair Display',serif",
              fontSize:22,
              fontWeight:700,
              marginBottom:12,
              color:"#E8EDF5",
            }}>{s.title}</h3>
            
            {/* Description */}
            <p style={{
              fontFamily:"'DM Sans',sans-serif",
              fontSize:13,
              lineHeight:1.8,
              color:"#9CA3AF",
              marginBottom:20,
            }}>{s.desc}</p>
            
            {/* Duration & Status Tags */}
            <div style={{
              display:"flex",
              justifyContent:"center",
              gap:10,
              marginTop:16,
              paddingTop:16,
              borderTop:"1px solid rgba(0,208,156,0.1)",
            }}>
              <span style={{
                fontSize:10,
                color:"#00D09C",
                background:"rgba(0,208,156,0.1)",
                padding:"4px 10px",
                borderRadius:12,
                fontFamily:"'JetBrains Mono',monospace",
              }}>
                ⏱ {s.duration}
              </span>
              <span style={{
                fontSize:10,
                color:"#00D09C",
                background:"rgba(0,208,156,0.1)",
                padding:"4px 10px",
                borderRadius:12,
                fontFamily:"'JetBrains Mono',monospace",
              }}>
                {s.status}
              </span>
            </div>
            
            {/* Progress Indicator */}
            {i < steps.length - 1 && (
              <div style={{
                position:"absolute",
                top:"50%",
                right:"-15px",
                transform:"translateY(-50%)",
                width:30,
                height:30,
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
                color:"#00D09C",
                fontSize:20,
                opacity:0.5,
              }}>
                →
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Additional Info Banner */}
      <div style={{
        marginTop:60,
        padding:"24px 32px",
        background:"linear-gradient(135deg, rgba(0,208,156,0.08), rgba(0,0,0,0.3))",
        borderRadius:16,
        border:"1px solid rgba(0,208,156,0.15)",
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        flexWrap:"wrap",
        gap:20,
        position:"relative",
        zIndex:1,
      }}>
        <div style={{display:"flex", alignItems:"center", gap:12}}>
          <span style={{fontSize:32}}>🎯</span>
          <div>
            <div style={{fontWeight:700, color:"#E8EDF5", marginBottom:4}}>Zero Commission on First 10 Trades</div>
            <div style={{fontSize:12, color:"#9CA3AF"}}>For new users only. Limited period offer.</div>
          </div>
        </div>
        <button style={{
          background:"linear-gradient(135deg, #00D09C, #00B386)",
          border:"none",
          color:"#0A0E17",
          fontFamily:"'DM Sans',sans-serif",
          fontWeight:700,
          fontSize:13,
          padding:"12px 28px",
          borderRadius:8,
          cursor:"pointer",
          transition:"all 0.3s ease",
        }}
        onMouseEnter={e=>{
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,208,156,0.3)";
        }}
        onMouseLeave={e=>{
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}>
          Start Trading Now →
        </button>
      </div>
      
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
        @media(max-width: 968px) {
          #process-steps > div:last-child {
            grid-template-columns: 1fr !important;
          }
          .process-arrow {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
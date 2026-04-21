// components/About.jsx
export function About() {
  return (
    <section id="about" style={{
      padding:"100px 6vw",
      background:"linear-gradient(135deg, rgba(0,208,156,0.03), rgba(0,0,0,0.4))",
      position:"relative",
      overflow:"hidden",
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position:"absolute",
        top:"10%",
        left:"-5%",
        width:"300px",
        height:"300px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,208,156,0.08), transparent 70%)",
        animation:"floatY 8s ease-in-out infinite",
      }}/>
      <div style={{
        position:"absolute",
        bottom:"10%",
        right:"-5%",
        width:"400px",
        height:"400px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,255,181,0.05), transparent 70%)",
        animation:"floatY 6s ease-in-out infinite reverse",
      }}/>
      
      <div style={{
        display:"grid",
        gridTemplateColumns:"1fr 1fr",
        gap:80,
        alignItems:"center",
        position:"relative",
        zIndex:1,
      }}>
        {/* Left Side - Stats Card */}
        <div className="fade-left">
          <div className="glass" style={{
            borderRadius:24,
            border:"1px solid rgba(0,208,156,0.2)",
            padding:40,
            position:"relative",
            overflow:"hidden",
            background:"linear-gradient(135deg, rgba(0,208,156,0.08), rgba(0,0,0,0.3))",
            backdropFilter:"blur(10px)",
            transition:"transform 0.3s ease, box-shadow 0.3s ease",
          }}>
            <div style={{
              position:"absolute",
              top:-60,
              right:-60,
              width:200,
              height:200,
              borderRadius:"50%",
              background:"radial-gradient(circle, rgba(0,208,156,0.15), transparent 70%)",
              pointerEvents:"none",
            }}/>
            
            {/* Animated Trading Icon */}
            <div style={{
              fontFamily:"'Playfair Display',serif",
              fontSize:64,
              color:"#00D09C",
              lineHeight:1,
              marginBottom:8,
              animation:"floatY 4s ease-in-out infinite",
              display:"inline-block",
            }}>📈</div>
            
            <div style={{
              fontFamily:"'Playfair Display',serif",
              fontSize:36,
              fontWeight:900,
              color:"#E8EDF5",
              marginBottom:4,
            }}>Est. 2023</div>
            
            <div style={{
              fontFamily:"'DM Sans',sans-serif",
              fontSize:13,
              color:"#00D09C",
              letterSpacing:2,
              textTransform:"uppercase",
              fontWeight:500,
            }}>Building the Future of Sports Finance</div>
            
            {/* Stats Grid */}
            <div style={{
              marginTop:32,
              display:"grid",
              gridTemplateColumns:"repeat(2, 1fr)",
              gap:20,
            }}>
              {[
                {v:"₹920Cr+",l:"Total Volume",icon:"💰",trend:"+156%"},
                {v:"12,400+",l:"Active Traders",icon:"👥",trend:"+32%"},
                {v:"350+",l:"Players Listed",icon:"🏏",trend:"+18%"},
                {v:"4.9★",l:"App Rating",icon:"⭐",trend:"+0.4"}
              ].map((s,i)=>(
                <div key={i} style={{
                  background:"linear-gradient(135deg, rgba(0,208,156,0.06), rgba(0,0,0,0.2))",
                  borderRadius:12,
                  padding:"16px",
                  border:"1px solid rgba(0,208,156,0.15)",
                  transition:"all 0.3s ease",
                  cursor:"pointer",
                }}
                onMouseEnter={e=>{
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = "rgba(0,208,156,0.4)";
                  e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,208,156,0.12), rgba(0,0,0,0.3))";
                }}
                onMouseLeave={e=>{
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(0,208,156,0.15)";
                  e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,208,156,0.06), rgba(0,0,0,0.2))";
                }}>
                  <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8}}>
                    <span style={{fontSize:20}}>{s.icon}</span>
                    <span style={{
                      fontSize:10,
                      color:"#00D09C",
                      fontFamily:"'JetBrains Mono',monospace",
                      background:"rgba(0,208,156,0.15)",
                      padding:"2px 6px",
                      borderRadius:4,
                    }}>{s.trend}</span>
                  </div>
                  <div style={{
                    fontFamily:"'Playfair Display',serif",
                    fontSize:24,
                    color:"#00D09C",
                    fontWeight:700,
                    marginBottom:4,
                  }}>{s.v}</div>
                  <div style={{
                    fontFamily:"'DM Sans',sans-serif",
                    fontSize:11,
                    color:"#9CA3AF",
                    letterSpacing:1,
                    textTransform:"uppercase",
                  }}>{s.l}</div>
                </div>
              ))}
            </div>
            
            {/* Volume Progress Bar */}
            <div style={{marginTop:24}}>
              <div style={{display:"flex", justifyContent:"space-between", marginBottom:8, fontSize:12, color:"#9CA3AF"}}>
                <span>Weekly Trading Volume</span>
                <span style={{color:"#00D09C", fontFamily:"'JetBrains Mono',monospace"}}>↑ 42%</span>
              </div>
              <div style={{height:4, background:"rgba(0,208,156,0.1)", borderRadius:2, overflow:"hidden"}}>
                <div style={{width:"68%", height:"100%", background:"linear-gradient(90deg, #00D09C, #00FFB5)", borderRadius:2, animation:"fillBar 1s ease-out"}}/>
              </div>
            </div>
          </div>
        </div>
 
        {/* Right Side - Content */}
        <div className="fade-right">
          {/* Trading Badge */}
          <div style={{
            display:"inline-flex",
            alignItems:"center",
            gap:8,
            background:"rgba(0,208,156,0.1)",
            border:"1px solid rgba(0,208,156,0.2)",
            borderRadius:30,
            padding:"6px 16px",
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
              fontFamily:"'DM Sans',sans-serif",
              fontSize:11,
              letterSpacing:2,
              color:"#00D09C",
              textTransform:"uppercase",
              fontWeight:600,
            }}>IPO Alert • Series B Coming Soon</span>
          </div>
          
          <p style={{
            fontFamily:"'DM Sans',sans-serif",
            fontSize:12,
            letterSpacing:4,
            color:"#00D09C",
            textTransform:"uppercase",
            marginBottom:14,
            fontWeight:600,
          }}>Our Story</p>
          
          <h2 style={{
            fontFamily:"'Playfair Display',serif",
            fontSize:"clamp(30px,3.5vw,50px)",
            fontWeight:700,
            marginBottom:24,
            lineHeight:1.1,
            color:"#E8EDF5",
          }}>
            Born From <span className="grad-text">Passion</span>,<br/>Engineered for <em style={{color:"#00D09C", fontStyle:"italic"}}>Profit.</em>
          </h2>
          
          <p style={{
            fontFamily:"'DM Sans',sans-serif",
            fontSize:15,
            lineHeight:1.9,
            color:"#B0B5C0",
            marginBottom:20,
          }}>
            PitchStock was founded by a team of cricket fanatics and Wall Street quants who believed cricket deserved a real financial market — not just a game.
          </p>
          
          <p style={{
            fontFamily:"'DM Sans',sans-serif",
            fontSize:15,
            lineHeight:1.9,
            color:"#B0B5C0",
            marginBottom:32,
          }}>
            We built a platform where player talent translates to investable value. Where a Kohli century spikes his stock price. Where your cricket IQ becomes your biggest financial edge.
          </p>
          
          {/* Tags with Trading Theme */}
          <div style={{display:"flex", gap:12, flexWrap:"wrap", marginBottom:32}}>
            {[
              {text:"IIT Founders", icon:"🎓"},
              {text:"Backed by Top VCs", icon:"💰"},
              {text:"₹48Cr Seed Round", icon:"🚀"},
              {text:"SEBI Registered", icon:"✅"}
            ].map((tag,i) => (
              <span key={i} style={{
                fontFamily:"'DM Sans',sans-serif",
                fontSize:12,
                fontWeight:600,
                letterSpacing:1,
                border:"1px solid rgba(0,208,156,0.3)",
                borderRadius:20,
                padding:"8px 18px",
                color:"#00D09C",
                background:"rgba(0,208,156,0.08)",
                textTransform:"uppercase",
                display:"inline-flex",
                alignItems:"center",
                gap:6,
                transition:"all 0.3s ease",
                cursor:"pointer",
              }}
              onMouseEnter={e=>{
                e.currentTarget.style.background = "rgba(0,208,156,0.15)";
                e.currentTarget.style.borderColor = "rgba(0,208,156,0.6)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e=>{
                e.currentTarget.style.background = "rgba(0,208,156,0.08)";
                e.currentTarget.style.borderColor = "rgba(0,208,156,0.3)";
                e.currentTarget.style.transform = "translateY(0)";
              }}>
                <span>{tag.icon}</span> {tag.text}
              </span>
            ))}
          </div>
          
          {/* CTA Button */}
          <button className="btn-trade" style={{
            background:"linear-gradient(135deg, #00D09C, #00B386)",
            border:"none",
            color:"#0A0E17",
            fontFamily:"'DM Sans',sans-serif",
            fontWeight:700,
            fontSize:14,
            letterSpacing:1,
            padding:"14px 32px",
            borderRadius:8,
            cursor:"pointer",
            transition:"all 0.3s ease",
            display:"inline-flex",
            alignItems:"center",
            gap:10,
          }}
          onMouseEnter={e=>{
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,208,156,0.3)";
          }}
          onMouseLeave={e=>{
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}>
            <span>📊</span> View Investor Deck <span>→</span>
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes fillBar {
          from { width: 0; }
          to { width: 68%; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @media(max-width: 968px) {
          #about > div {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
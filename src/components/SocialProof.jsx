// components/SocialProof.jsx
const testimonials = [
  { name:"Arjun Mehta",    role:"Pro Trader, Mumbai",   stars:5,
    text:"PitchStock turned my fantasy cricket obsession into real returns. Up 340% since IPL started. The analytics are insane.",
    pnl:"+340%", trades:"1,284", avatar:"🏏" },
  { name:"Priya Nair",     role:"Portfolio Investor",   stars:5,
    text:"Finally a platform that treats cricket fans like serious investors. The UI is gorgeous and the market data is lightning fast.",
    pnl:"+156%", trades:"892", avatar:"📈" },
  { name:"Rahul Singhania",role:"Angel Investor",       stars:5,
    text:"I've used every fantasy platform out there. PitchStock is in a different league. Premium product, premium experience.",
    pnl:"+520%", trades:"2,145", avatar:"💎" },
];

const logos = [
  { name:"🏟️ BCCI Partner", verified:true },
  { name:"📺 Star Sports", verified:true },
  { name:"💰 Dream11 Verified", verified:true },
  { name:"🛡️ SEBI Compliant", verified:true },
  { name:"🏆 IPL Official", verified:true },
  { name:"📊 NSE Partner", verified:false },
];

export function SocialProof() {
  return (
    <section id="markets" style={{
      padding:"100px 6vw",
      background:"linear-gradient(135deg, rgba(0,208,156,0.02), rgba(0,0,0,0.3))",
      position:"relative",
      overflow:"hidden",
    }}>
      {/* Animated Background */}
      <div style={{
        position:"absolute",
        top:"20%",
        left:"50%",
        transform:"translateX(-50%)",
        width:"600px",
        height:"600px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,208,156,0.04), transparent 70%)",
        animation:"pulse 4s ease-in-out infinite",
      }}/>
      
      <div style={{
        position:"absolute",
        bottom:"0",
        right:"0",
        width:"300px",
        height:"300px",
        background:"radial-gradient(circle, rgba(0,255,181,0.03), transparent)",
        animation:"floatY 10s ease-in-out infinite",
      }}/>
      
      {/* Trust Badges Section */}
      <div className="fade-up" style={{
        display:"flex",
        gap:16,
        justifyContent:"center",
        flexWrap:"wrap",
        marginBottom:80,
        position:"relative",
        zIndex:1,
      }}>
        {logos.map((l,i) => (
          <div key={i} style={{
            padding:"10px 22px",
            borderRadius:30,
            fontFamily:"'DM Sans',sans-serif",
            fontSize:12,
            fontWeight:600,
            letterSpacing:1,
            color:"#9CA3AF",
            textTransform:"uppercase",
            background:"rgba(0,208,156,0.05)",
            border:"1px solid rgba(0,208,156,0.15)",
            backdropFilter:"blur(10px)",
            transition:"all 0.3s ease",
            display:"inline-flex",
            alignItems:"center",
            gap:8,
          }}
          onMouseEnter={e=>{
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.borderColor = "rgba(0,208,156,0.4)";
            e.currentTarget.style.color = "#00D09C";
            e.currentTarget.style.background = "rgba(0,208,156,0.1)";
          }}
          onMouseLeave={e=>{
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.borderColor = "rgba(0,208,156,0.15)";
            e.currentTarget.style.color = "#9CA3AF";
            e.currentTarget.style.background = "rgba(0,208,156,0.05)";
          }}>
            {l.name}
            {l.verified && (
              <span style={{
                width:16,
                height:16,
                borderRadius:"50%",
                background:"#00D09C",
                color:"#0A0E17",
                fontSize:10,
                display:"inline-flex",
                alignItems:"center",
                justifyContent:"center",
              }}>✓</span>
            )}
          </div>
        ))}
      </div>

      {/* Header Section */}
      <div style={{textAlign:"center", marginBottom:60, position:"relative", zIndex:1}}>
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
          }}>VERIFIED TESTIMONIALS</span>
        </div>
        
        <p className="fade-up delay-1" style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:12,
          letterSpacing:4,
          color:"#00D09C",
          textTransform:"uppercase",
          marginBottom:12,
          fontWeight:600,
        }}>Trusted by Elite Traders</p>
        
        <h2 className="fade-up delay-2" style={{
          fontFamily:"'Playfair Display',serif",
          fontSize:"clamp(32px,4vw,56px)",
          fontWeight:700,
          color:"#E8EDF5",
        }}>
          Real Traders. <span className="grad-text">Real Returns.</span>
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
          Join 50,000+ successful traders who trust PitchStock
        </p>
      </div>

      {/* Testimonials Grid */}
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",
        gap:28,
        position:"relative",
        zIndex:1,
      }}>
        {testimonials.map((t,i) => (
          <div key={i} className={`premium-card fade-up delay-${i+1}`} style={{
            padding:"32px 28px",
            borderRadius:20,
            border:"1px solid rgba(0,208,156,0.15)",
            background:"linear-gradient(135deg, rgba(0,208,156,0.04), rgba(0,0,0,0.2))",
            backdropFilter:"blur(10px)",
            transition:"all 0.3s ease",
            position:"relative",
            cursor:"pointer",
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
            {/* Gradient Border */}
            <div style={{
              position:"absolute",
              top:0,
              left:0,
              right:0,
              height:3,
              background:"linear-gradient(90deg, #00D09C, #00FFB5, #00D09C)",
              borderRadius:"20px 20px 0 0",
            }}/>
            
            {/* Quote Icon */}
            <div style={{
              position:"absolute",
              top:20,
              right:28,
              fontSize:48,
              opacity:0.1,
              color:"#00D09C",
              fontFamily:"Georgia, serif",
            }}>"</div>
            
            {/* Star Rating */}
            <div style={{
              color:"#00D09C",
              fontSize:16,
              marginBottom:16,
              letterSpacing:2,
              display:"flex",
              gap:2,
            }}>
              {"★".repeat(t.stars)}
              <span style={{color:"#9CA3AF"}}>{"★".repeat(5-t.stars)}</span>
            </div>
            
            {/* Testimonial Text */}
            <p style={{
              fontFamily:"'DM Sans',sans-serif",
              fontSize:14,
              lineHeight:1.8,
              color:"#B0B5C0",
              marginBottom:24,
              fontStyle:"italic",
              minHeight:100,
            }}>
              "{t.text}"
            </p>
            
            {/* User Info Section */}
            <div style={{
              display:"flex",
              alignItems:"center",
              gap:12,
              marginBottom:20,
              paddingBottom:20,
              borderBottom:"1px solid rgba(0,208,156,0.1)",
            }}>
              <div style={{
                width:48,
                height:48,
                borderRadius:"50%",
                background:"linear-gradient(135deg, #00D09C, #00B386)",
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
                fontSize:24,
                boxShadow:"0 0 20px rgba(0,208,156,0.2)",
              }}>
                {t.avatar}
              </div>
              <div>
                <div style={{
                  fontFamily:"'DM Sans',sans-serif",
                  fontSize:14,
                  fontWeight:700,
                  color:"#E8EDF5",
                }}>{t.name}</div>
                <div style={{
                  fontFamily:"'DM Sans',sans-serif",
                  fontSize:11,
                  color:"#00D09C",
                }}>{t.role}</div>
              </div>
            </div>
            
            {/* Trading Stats */}
            <div style={{
              display:"flex",
              gap:16,
            }}>
              <div style={{flex:1}}>
                <div style={{
                  fontSize:10,
                  color:"#9CA3AF",
                  marginBottom:4,
                }}>P&L</div>
                <div style={{
                  fontSize:16,
                  color:"#00D09C",
                  fontWeight:700,
                  fontFamily:"'JetBrains Mono',monospace",
                }}>{t.pnl}</div>
              </div>
              <div style={{flex:1}}>
                <div style={{
                  fontSize:10,
                  color:"#9CA3AF",
                  marginBottom:4,
                }}>Trades</div>
                <div style={{
                  fontSize:16,
                  color:"#E8EDF5",
                  fontWeight:700,
                  fontFamily:"'JetBrains Mono',monospace",
                }}>{t.trades}</div>
              </div>
              <div style={{flex:1}}>
                <div style={{
                  fontSize:10,
                  color:"#9CA3AF",
                  marginBottom:4,
                }}>Win Rate</div>
                <div style={{
                  fontSize:16,
                  color:"#00D09C",
                  fontWeight:700,
                  fontFamily:"'JetBrains Mono',monospace",
                }}>89%</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Platform Stats */}
      <div style={{
        marginTop:70,
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))",
        gap:24,
        position:"relative",
        zIndex:1,
      }}>
        {[
          { value:"50,000+", label:"Active Traders", icon:"👥", change:"+156% this month" },
          { value:"₹920Cr+", label:"Total Volume", icon:"💰", change:"+342% YoY" },
          { value:"4.9★", label:"App Store Rating", icon:"⭐", change:"Based on 12k reviews" },
          { value:"99.99%", label:"Satisfaction Rate", icon:"😊", change:"Industry leading" }
        ].map((stat, i) => (
          <div key={i} style={{
            textAlign:"center",
            padding:"28px",
            background:"linear-gradient(135deg, rgba(0,208,156,0.04), rgba(0,0,0,0.2))",
            borderRadius:16,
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
            <div style={{fontSize:36, marginBottom:12}}>{stat.icon}</div>
            <div style={{
              fontFamily:"'Playfair Display',serif",
              fontSize:32,
              color:"#00D09C",
              fontWeight:700,
              marginBottom:8,
            }}>{stat.value}</div>
            <div style={{
              fontFamily:"'DM Sans',sans-serif",
              fontSize:13,
              color:"#E8EDF5",
              fontWeight:500,
              marginBottom:8,
            }}>{stat.label}</div>
            <div style={{
              fontSize:11,
              color:"#9CA3AF",
            }}>{stat.change}</div>
          </div>
        ))}
      </div>
      
      {/* Trust CTA */}
      <div style={{
        marginTop:60,
        textAlign:"center",
        padding:"40px",
        background:"linear-gradient(135deg, rgba(0,208,156,0.08), rgba(0,0,0,0.3))",
        borderRadius:20,
        border:"1px solid rgba(0,208,156,0.15)",
        position:"relative",
        zIndex:1,
      }}>
        <h3 style={{
          fontFamily:"'Playfair Display',serif",
          fontSize:"clamp(20px,3vw,24px)",
          fontWeight:700,
          marginBottom:16,
          color:"#E8EDF5",
        }}>
          Join the Community of Elite Traders
        </h3>
        <p style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:14,
          color:"#9CA3AF",
          marginBottom:24,
        }}>
          Start your journey with PitchStock today
        </p>
        <div style={{display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap"}}>
          <button className="btn-trade" style={{
            background:"linear-gradient(135deg, #00D09C, #00B386)",
            border:"none",
            color:"#0A0E17",
            fontFamily:"'DM Sans',sans-serif",
            fontWeight:700,
            fontSize:14,
            padding:"12px 32px",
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
            Create Free Account →
          </button>
          <button style={{
            background:"transparent",
            border:"1px solid rgba(0,208,156,0.3)",
            color:"#00D09C",
            fontFamily:"'DM Sans',sans-serif",
            fontWeight:600,
            fontSize:14,
            padding:"12px 32px",
            borderRadius:8,
            cursor:"pointer",
            transition:"all 0.3s ease",
          }}
          onMouseEnter={e=>{
            e.currentTarget.style.borderColor = "#00D09C";
            e.currentTarget.style.background = "rgba(0,208,156,0.1)";
          }}
          onMouseLeave={e=>{
            e.currentTarget.style.borderColor = "rgba(0,208,156,0.3)";
            e.currentTarget.style.background = "transparent";
          }}>
            View Success Stories
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @media(max-width: 768px) {
          #markets > div:nth-child(3),
          #markets > div:nth-child(4) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
// components/CTA.jsx
import { useState } from "react";

export function CTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent]   = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = async () => {
    if (!email) return;
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSent(true);
      setIsLoading(false);
    }, 1000);
  };
  
  return (
    <section id="cta" style={{
      padding:"100px 6vw",
      background:"linear-gradient(135deg, rgba(0,208,156,0.08), rgba(0,0,0,0.4), rgba(0,208,156,0.02))",
      position:"relative",
      overflow:"hidden",
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position:"absolute",
        top:"-20%",
        right:"-10%",
        width:"500px",
        height:"500px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,208,156,0.1), transparent 70%)",
        animation:"pulse 4s ease-in-out infinite",
        pointerEvents:"none",
      }}/>
      
      <div style={{
        position:"absolute",
        bottom:"-20%",
        left:"-10%",
        width:"400px",
        height:"400px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,255,181,0.06), transparent 70%)",
        animation:"floatY 6s ease-in-out infinite",
        pointerEvents:"none",
      }}/>
      
      {/* Grid Pattern */}
      <div style={{
        position:"absolute",
        inset:0,
        backgroundImage:"radial-gradient(rgba(0,208,156,0.03) 1px, transparent 1px)",
        backgroundSize:"40px 40px",
        pointerEvents:"none",
      }}/>
      
      <div className="fade-up" style={{
        maxWidth:750,
        margin:"0 auto",
        textAlign:"center",
        position:"relative",
        zIndex:1,
      }}>
        {/* Animated Trophy/Chart Icon */}
        <div style={{
          fontSize:64,
          marginBottom:24,
          animation:"floatY 3s ease-in-out infinite",
          display:"inline-block",
          filter:"drop-shadow(0 0 20px rgba(0,208,156,0.3))",
        }}>
          📈
        </div>
        
        {/* Badge */}
        <div style={{
          display:"inline-flex",
          alignItems:"center",
          gap:8,
          background:"rgba(0,208,156,0.1)",
          border:"1px solid rgba(0,208,156,0.2)",
          borderRadius:30,
          padding:"6px 18px",
          marginBottom:24,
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
          }}>LIMITED OFFER</span>
        </div>
        
        <h2 style={{
          fontFamily:"'Playfair Display',serif",
          fontSize:"clamp(36px,5vw,68px)",
          fontWeight:900,
          lineHeight:1.1,
          marginBottom:20,
          color:"#E8EDF5",
        }}>
          Your Portfolio.<br/><span className="grad-text">Your Edge.</span>
        </h2>
        
        <p style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:16,
          lineHeight:1.7,
          color:"#9CA3AF",
          marginBottom:32,
          maxWidth:500,
          margin:"0 auto 32px",
        }}>
          Join 50,000+ traders already profiting from cricket intelligence. Start with ₹500. No experience needed.
        </p>
        
        {/* Stats Row */}
        <div style={{
          display:"flex",
          justifyContent:"center",
          gap:40,
          marginBottom:40,
          flexWrap:"wrap",
        }}>
          {[
            { value:"₹0", label:"Brokerage", icon:"💰" },
            { value:"T+0", label:"Settlement", icon:"⚡" },
            { value:"24/7", label:"Trading", icon:"🕒" },
          ].map((stat, i) => (
            <div key={i} style={{textAlign:"center"}}>
              <div style={{fontSize:20, marginBottom:4}}>{stat.icon}</div>
              <div style={{
                fontFamily:"'JetBrains Mono',monospace",
                fontSize:18,
                color:"#00D09C",
                fontWeight:700,
              }}>{stat.value}</div>
              <div style={{
                fontSize:11,
                color:"#9CA3AF",
                marginTop:4,
              }}>{stat.label}</div>
            </div>
          ))}
        </div>
        
        {!sent ? (
          <div style={{
            maxWidth:520,
            margin:"0 auto",
          }}>
            <div style={{
              display:"flex",
              gap:12,
              flexWrap:"wrap",
              justifyContent:"center",
            }}>
              <div style={{flex:1, minWidth:240, position:"relative"}}>
                <input
                  className="prem-input"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={e=>setEmail(e.target.value)}
                  style={{
                    width:"100%",
                    background:"rgba(0,208,156,0.08)",
                    border:"1px solid rgba(0,208,156,0.2)",
                    borderRadius:12,
                    padding:"14px 20px",
                    fontSize:14,
                    color:"#E8EDF5",
                    transition:"all 0.3s ease",
                  }}
                  onFocus={e=>{
                    e.currentTarget.style.borderColor = "#00D09C";
                    e.currentTarget.style.boxShadow = "0 0 20px rgba(0,208,156,0.2)";
                  }}
                  onBlur={e=>{
                    e.currentTarget.style.borderColor = "rgba(0,208,156,0.2)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                {email && email.includes('@') && (
                  <div style={{
                    position:"absolute",
                    right:12,
                    top:"50%",
                    transform:"translateY(-50%)",
                    color:"#00D09C",
                    fontSize:16,
                  }}>✓</div>
                )}
              </div>
              
              <button 
                className="btn-trade"
                onClick={handleSubmit}
                disabled={isLoading}
                style={{
                  background:"linear-gradient(135deg, #00D09C, #00B386)",
                  border:"none",
                  color:"#0A0E17",
                  fontFamily:"'DM Sans',sans-serif",
                  fontWeight:700,
                  fontSize:14,
                  padding:"14px 32px",
                  borderRadius:12,
                  cursor:"pointer",
                  whiteSpace:"nowrap",
                  flexShrink:0,
                  transition:"all 0.3s ease",
                  opacity: isLoading ? 0.7 : 1,
                  display:"flex",
                  alignItems:"center",
                  gap:8,
                }}
                onMouseEnter={e=>{
                  if (!isLoading) {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,208,156,0.4)";
                  }
                }}
                onMouseLeave={e=>{
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}>
                {isLoading ? (
                  <>
                    <span className="loader-spinner" style={{
                      width:16,
                      height:16,
                      border:"2px solid rgba(10,14,23,0.3)",
                      borderTopColor:"#0A0E17",
                      borderRadius:"50%",
                      display:"inline-block",
                      animation:"spin 0.6s linear infinite",
                    }}/>
                    Processing...
                  </>
                ) : (
                  <>
                    Get Early Access →
                  </>
                )}
              </button>
            </div>
            
            {/* Trust indicators */}
            <div style={{
              display:"flex",
              justifyContent:"center",
              gap:16,
              marginTop:20,
              flexWrap:"wrap",
            }}>
              {["No credit card required", "Free forever plan", "Cancel anytime"].map((text, i) => (
                <div key={i} style={{
                  display:"flex",
                  alignItems:"center",
                  gap:6,
                  fontSize:11,
                  color:"#9CA3AF",
                }}>
                  <span style={{color:"#00D09C"}}>✓</span>
                  {text}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="glass" style={{
            display:"inline-flex",
            alignItems:"center",
            gap:16,
            padding:"20px 36px",
            borderRadius:16,
            border:"1px solid rgba(0,208,156,0.3)",
            background:"linear-gradient(135deg, rgba(0,208,156,0.1), rgba(0,0,0,0.2))",
            animation:"fadeInUp 0.5s ease",
          }}>
            <div style={{
              width:40,
              height:40,
              borderRadius:"50%",
              background:"linear-gradient(135deg, #00D09C, #00FFB5)",
              display:"flex",
              alignItems:"center",
              justifyContent:"center",
              fontSize:20,
            }}>
              ✓
            </div>
            <div style={{textAlign:"left"}}>
              <div style={{
                fontFamily:"'DM Sans',sans-serif",
                fontSize:16,
                fontWeight:700,
                color:"#E8EDF5",
                marginBottom:4,
              }}>
                You're on the list! 🎉
              </div>
              <div style={{
                fontFamily:"'DM Sans',sans-serif",
                fontSize:13,
                color:"#9CA3AF",
              }}>
                We'll be in touch with early access details soon.
              </div>
            </div>
          </div>
        )}
        
        {/* Social Proof */}
        <div style={{
          marginTop:48,
          paddingTop:32,
          borderTop:"1px solid rgba(0,208,156,0.1)",
        }}>
          <div style={{
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            gap:20,
            flexWrap:"wrap",
          }}>
            <div style={{display:"flex", alignItems:"center", gap:8}}>
              <div style={{display:"flex", gap:2}}>
                {[1,2,3,4,5].map(i => (
                  <span key={i} style={{color:"#00D09C", fontSize:12}}>★</span>
                ))}
              </div>
              <span style={{fontSize:12, color:"#9CA3AF"}}>4.9/5 from 12k+ reviews</span>
            </div>
            <div style={{width:1, height:20, background:"rgba(0,208,156,0.2)"}}/>
            <div style={{display:"flex", alignItems:"center", gap:8}}>
              <span style={{fontSize:12, color:"#9CA3AF"}}>⭐ Featured on</span>
              <span style={{fontSize:12, color:"#00D09C", fontWeight:600}}>TechCrunch</span>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
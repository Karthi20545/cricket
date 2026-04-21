// components/Footer.jsx
const footerLinks = {
  Platform: ["Trade Now","Analytics","Live Prices","Leaderboard","Mobile App"],
  Company:  ["About Us","Careers","Press","Blog","Partners"],
  Legal:    ["Privacy Policy","Terms of Service","SEBI Disclosure","Cookie Policy"],
  Support:  ["Help Center","Community","API Docs","Contact Us","Status Page"],
};

const socialLinks = [
  { name:"𝕏", url:"privacy", color:"#00D09C" },
  { name:"in", url:"privacy", color:"#00D09C" },
  { name:"ig", url:"privacy", color:"#00D09C" },
  { name:"yt", url:"privacy", color:"#00D09C" },
  { name:"dis", url:"privacy", color:"#00D09C" },
];

export function Footer() {
  return (
    <footer style={{
      borderTop:"1px solid rgba(0,208,156,0.15)",
      padding:"70px 6vw 30px",
      background:"linear-gradient(135deg, rgba(0,208,156,0.02), rgba(0,0,0,0.4))",
      position:"relative",
      overflow:"hidden",
    }}>
      {/* Animated Background */}
      <div style={{
        position:"absolute",
        bottom:0,
        right:0,
        width:"400px",
        height:"400px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,208,156,0.03), transparent 70%)",
        pointerEvents:"none",
      }}/>
      
      <div style={{
        position:"absolute",
        top:"20%",
        left:"10%",
        width:"200px",
        height:"200px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,255,181,0.02), transparent 70%)",
        pointerEvents:"none",
      }}/>
      
      <div style={{
        display:"grid",
        gridTemplateColumns:"2fr repeat(4, 1fr)",
        gap:40,
        marginBottom:60,
        position:"relative",
        zIndex:1,
      }}>
        {/* Brand Section */}
        <div>
          <div style={{
            display:"flex",
            alignItems:"center",
            gap:12,
            marginBottom:20,
            cursor:"pointer",
          }}>
            <div style={{
              width:40,
              height:40,
              borderRadius:"50%",
              background:"linear-gradient(135deg, #00D09C, #00B386)",
              display:"flex",
              alignItems:"center",
              justifyContent:"center",
              fontSize:22,
              boxShadow:"0 0 20px rgba(0,208,156,0.2)",
            }}>
              🏏
            </div>
            <div>
              <span style={{
                fontFamily:"'Playfair Display',serif",
                fontSize:22,
                letterSpacing:2,
                fontWeight:900,
                color:"#00D09C",
              }}>PITCH<span style={{color:"#E8EDF5"}}>STOCK</span>
              </span>
              <div style={{
                fontSize:8,
                letterSpacing:2,
                color:"#9CA3AF",
                marginTop:2,
              }}>TRADE CRICKET STARS LIKE STOCKS</div>
            </div>
          </div>
          
          <p style={{
            fontFamily:"'DM Sans',sans-serif",
            fontSize:13,
            lineHeight:1.8,
            color:"#9CA3AF",
            maxWidth:280,
            marginBottom:24,
          }}>
            The world's premier fantasy cricket stock exchange. Trade smarter. Win bigger.
          </p>
          
          {/* Social Links */}
          <div style={{display:"flex", gap:12, marginBottom:24}}>
            {socialLinks.map((s,i) => (
              <div key={i} style={{
                width:36,
                height:36,
                borderRadius:"50%",
                background:"rgba(0,208,156,0.08)",
                border:"1px solid rgba(0,208,156,0.2)",
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
                fontFamily:"'DM Sans',sans-serif",
                fontSize:14,
                color:"#00D09C",
                cursor:"pointer",
                transition:"all 0.3s ease",
              }}
              onMouseEnter={e=>{
                e.currentTarget.style.background = "rgba(0,208,156,0.2)";
                e.currentTarget.style.borderColor = "#00D09C";
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,208,156,0.2)";
              }}
              onMouseLeave={e=>{
                e.currentTarget.style.background = "rgba(0,208,156,0.08)";
                e.currentTarget.style.borderColor = "rgba(0,208,156,0.2)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}>
                {s.name}
              </div>
            ))}
          </div>
          
          {/* Download Badges */}
          <div style={{display:"flex", gap:12}}>
            <div style={{
              padding:"8px 16px",
              background:"rgba(0,208,156,0.08)",
              border:"1px solid rgba(0,208,156,0.15)",
              borderRadius:8,
              display:"flex",
              alignItems:"center",
              gap:8,
              cursor:"pointer",
              transition:"all 0.3s ease",
            }}
            onMouseEnter={e=>{
              e.currentTarget.style.background = "rgba(0,208,156,0.15)";
              e.currentTarget.style.borderColor = "rgba(0,208,156,0.3)";
            }}
            onMouseLeave={e=>{
              e.currentTarget.style.background = "rgba(0,208,156,0.08)";
              e.currentTarget.style.borderColor = "rgba(0,208,156,0.15)";
            }}>
              <span style={{fontSize:16}}>📱</span>
              <div>
                <div style={{fontSize:8, color:"#9CA3AF"}}>GET IT ON</div>
                <div style={{fontSize:12, color:"#E8EDF5", fontWeight:600}}>App Store</div>
              </div>
            </div>
            <div style={{
              padding:"8px 16px",
              background:"rgba(0,208,156,0.08)",
              border:"1px solid rgba(0,208,156,0.15)",
              borderRadius:8,
              display:"flex",
              alignItems:"center",
              gap:8,
              cursor:"pointer",
              transition:"all 0.3s ease",
            }}
            onMouseEnter={e=>{
              e.currentTarget.style.background = "rgba(0,208,156,0.15)";
              e.currentTarget.style.borderColor = "rgba(0,208,156,0.3)";
            }}
            onMouseLeave={e=>{
              e.currentTarget.style.background = "rgba(0,208,156,0.08)";
              e.currentTarget.style.borderColor = "rgba(0,208,156,0.15)";
            }}>
              <span style={{fontSize:16}}>▶️</span>
              <div>
                <div style={{fontSize:8, color:"#9CA3AF"}}>GET IT ON</div>
                <div style={{fontSize:12, color:"#E8EDF5", fontWeight:600}}>Google Play</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer Links Columns */}
        {Object.entries(footerLinks).map(([col, links]) => (
          <div key={col}>
            <div style={{
              fontFamily:"'DM Sans',sans-serif",
              fontSize:11,
              letterSpacing:2.5,
              fontWeight:700,
              color:"#00D09C",
              textTransform:"uppercase",
              marginBottom:20,
              position:"relative",
              display:"inline-block",
            }}>
              {col}
              <div style={{
                position:"absolute",
                bottom:-8,
                left:0,
                width:30,
                height:2,
                background:"linear-gradient(90deg, #00D09C, transparent)",
              }}/>
            </div>
            <ul style={{
              display:"flex",
              flexDirection:"column",
              gap:12,
              listStyle:"none",
              padding:0,
            }}>
              {links.map((l,i) => (
                <li key={i}>
                  <a href="#" style={{
                    fontFamily:"'DM Sans',sans-serif",
                    fontSize:13,
                    color:"#9CA3AF",
                    transition:"all 0.3s ease",
                    textDecoration:"none",
                    display:"inline-block",
                  }}
                  onMouseEnter={e=>{
                    e.currentTarget.style.color = "#00D09C";
                    e.currentTarget.style.transform = "translateX(5px)";
                  }}
                  onMouseLeave={e=>{
                    e.currentTarget.style.color = "#9CA3AF";
                    e.currentTarget.style.transform = "translateX(0)";
                  }}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      {/* Newsletter Section */}
      <div style={{
        marginBottom:40,
        padding:"24px 32px",
        background:"linear-gradient(135deg, rgba(0,208,156,0.06), rgba(0,0,0,0.2))",
        borderRadius:16,
        border:"1px solid rgba(0,208,156,0.1)",
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        flexWrap:"wrap",
        gap:20,
        position:"relative",
        zIndex:1,
      }}>
        <div style={{display:"flex", alignItems:"center", gap:12}}>
          <span style={{fontSize:28}}>📧</span>
          <div>
            <div style={{fontWeight:700, color:"#E8EDF5", marginBottom:4}}>Stay Updated</div>
            <div style={{fontSize:12, color:"#9CA3AF"}}>Get weekly trading insights & market updates</div>
          </div>
        </div>
        <div style={{display:"flex", gap:12, flex:1, maxWidth:400}}>
          <input 
            type="email" 
            placeholder="Enter your email"
            className="prem-input"
            style={{
              flex:1,
              background:"rgba(0,208,156,0.08)",
              border:"1px solid rgba(0,208,156,0.2)",
              borderRadius:8,
              padding:"12px 16px",
              fontSize:13,
              color:"#E8EDF5",
            }}
          />
          <button style={{
            background:"linear-gradient(135deg, #00D09C, #00B386)",
            border:"none",
            color:"#0A0E17",
            fontWeight:700,
            fontSize:13,
            padding:"0 24px",
            borderRadius:8,
            cursor:"pointer",
            transition:"all 0.3s ease",
            whiteSpace:"nowrap",
          }}
          onMouseEnter={e=>{
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,208,156,0.3)";
          }}
          onMouseLeave={e=>{
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}>
            Subscribe
          </button>
        </div>
      </div>
      
      {/* Bottom Footer */}
      <div style={{
        borderTop:"1px solid rgba(0,208,156,0.1)",
        paddingTop:24,
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        flexWrap:"wrap",
        gap:12,
        position:"relative",
        zIndex:1,
      }}>
        <div style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:12,
          color:"#9CA3AF",
        }}>
          © 2025 <span style={{color:"#00D09C", fontWeight:600}}>PitchStock Technologies Pvt. Ltd.</span> All rights reserved.
        </div>
        
        <div style={{
          display:"flex",
          gap:20,
          flexWrap:"wrap",
        }}>
          <div style={{
            fontFamily:"'JetBrains Mono',monospace",
            fontSize:10,
            color:"#9CA3AF",
            display:"flex",
            alignItems:"center",
            gap:6,
          }}>
            <span style={{width:8, height:8, borderRadius:"50%", background:"#00D09C", display:"inline-block"}}/>
            SEBI Reg: INZ000XXXXXX
          </div>
          <div style={{
            fontFamily:"'JetBrains Mono',monospace",
            fontSize:10,
            color:"#9CA3AF",
            display:"flex",
            alignItems:"center",
            gap:6,
          }}>
            <span style={{width:8, height:8, borderRadius:"50%", background:"#00D09C", display:"inline-block"}}/>
            CIN: U72900MH2023PTC000001
          </div>
          <div style={{
            fontFamily:"'JetBrains Mono',monospace",
            fontSize:10,
            color:"#9CA3AF",
            display:"flex",
            alignItems:"center",
            gap:6,
          }}>
            <span style={{width:8, height:8, borderRadius:"50%", background:"#00D09C", display:"inline-block"}}/>
            ISO 27001 Certified
          </div>
        </div>
      </div>
      
      {/* Back to Top Button */}
      <button 
        className="scroll-top show"
        onClick={() => window.scrollTo({top:0, behavior:"smooth"})}
        style={{
          position:"fixed",
          bottom:30,
          right:30,
          zIndex:800,
          width:46,
          height:46,
          borderRadius:"50%",
          background:"linear-gradient(135deg, #00D09C, #00B386)",
          color:"#0A0E17",
          border:"none",
          cursor:"pointer",
          display:"flex",
          alignItems:"center",
          justifyContent:"center",
          fontSize:18,
          boxShadow:"0 0 20px rgba(0,208,156,0.4)",
          transition:"all 0.3s ease",
        }}
        onMouseEnter={e=>{
          e.currentTarget.style.transform = "translateY(-4px)";
          e.currentTarget.style.boxShadow = "0 0 30px rgba(0,208,156,0.6)";
        }}
        onMouseLeave={e=>{
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 0 20px rgba(0,208,156,0.4)";
        }}>
        ↑
      </button>
    </footer>
  );
}
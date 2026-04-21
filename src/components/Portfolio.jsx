// components/Portfolio.jsx
const portfolioItems = [
  { player:"Virat Kohli",  team:"RCB", pos:"Batsman",      price:"₹248.50", change:"+42%",  week:"IPL 2025", up:true,  score:"186/3 — WOW", volume:"2.4M", pe:"18.5x" },
  { player:"Jasprit Bumrah",team:"MI", pos:"Bowler",       price:"₹189.75", change:"-8%",   week:"4 wkt haul",up:false, score:"4/18", volume:"1.8M", pe:"12.3x" },
  { player:"Shubman Gill", team:"GT",  pos:"Opener",       price:"₹134.60", change:"+27%",  week:"Hat-trick run",up:true, score:"124* not out", volume:"2.1M", pe:"15.7x" },
  { player:"Hardik Pandya",team:"MI",  pos:"All-rounder",  price:"₹156.20", change:"+61%",  week:"MVP month", up:true,  score:"68 + 3/22", volume:"3.2M", pe:"22.1x" },
  { player:"Rohit Sharma", team:"MI",  pos:"Opener",       price:"₹212.30", change:"+15%",  week:"Form peak", up:true,  score:"89 runs", volume:"1.9M", pe:"14.2x" },
  { player:"Rashid Khan",  team:"GT",  pos:"Bowler",       price:"₹167.80", change:"+34%",  week:"Economy 5.2",up:true, score:"2/24", volume:"1.5M", pe:"16.8x" },
];
 
export function Portfolio() {
  return (
    <section id="analytics" style={{
      padding:"100px 6vw",
      background:"linear-gradient(135deg, rgba(0,208,156,0.02), rgba(0,0,0,0.3))",
      position:"relative",
      overflow:"hidden",
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position:"absolute",
        top:"20%",
        right:"0",
        width:"500px",
        height:"500px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,208,156,0.04), transparent 70%)",
        animation:"floatY 10s ease-in-out infinite",
      }}/>
      <div style={{
        position:"absolute",
        bottom:"10%",
        left:"0",
        width:"300px",
        height:"300px",
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,255,181,0.03), transparent 70%)",
        animation:"floatY 7s ease-in-out infinite reverse",
      }}/>
      
      <div style={{textAlign:"center", marginBottom:70, position:"relative", zIndex:1}}>
        {/* Live Market Badge */}
        <div className="fade-up" style={{
          display:"inline-flex",
          alignItems:"center",
          gap:10,
          background:"rgba(0,208,156,0.1)",
          border:"1px solid rgba(0,208,156,0.2)",
          borderRadius:30,
          padding:"8px 20px",
          marginBottom:20,
        }}>
          <span style={{
            width:10,
            height:10,
            borderRadius:"50%",
            background:"#00D09C",
            animation:"pulse 2s infinite",
            boxShadow:"0 0 10px rgba(0,208,156,0.8)",
          }}/>
          <span style={{
            fontFamily:"'JetBrains Mono',monospace",
            fontSize:12,
            color:"#00D09C",
            fontWeight:600,
          }}>LIVE MARKET DATA • REAL-TIME PRICES</span>
        </div>
        
        <p className="fade-up delay-1" style={{
          fontFamily:"'DM Sans',sans-serif",
          fontSize:12,
          letterSpacing:4,
          color:"#00D09C",
          textTransform:"uppercase",
          marginBottom:12,
          fontWeight:600,
        }}>Top Gainers & Movers</p>
        
        <h2 className="fade-up delay-2" style={{
          fontFamily:"'Playfair Display',serif",
          fontSize:"clamp(32px,4vw,56px)",
          fontWeight:700,
          color:"#E8EDF5",
        }}>
          Top <span className="grad-text">Player Stocks</span>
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
          Trade real-time player stocks based on IPL 2025 performance
        </p>
      </div>
      
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",
        gap:24,
        position:"relative",
        zIndex:1,
      }}>
        {portfolioItems.map((p,i) => (
          <div key={i} className={`premium-card fade-up delay-${(i%3)+1}`} style={{
            borderRadius:16,
            border:"1px solid rgba(0,208,156,0.15)",
            padding:"24px",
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
            {/* Gradient Border Effect */}
            <div style={{
              position:"absolute",
              top:0,
              left:0,
              right:0,
              height:3,
              background:`linear-gradient(90deg, ${p.up ? "#00D09C" : "#FF3B6F"}, ${p.up ? "#00FFB5" : "#FF6B8A"})`,
            }}/>
            
            {/* Header Section */}
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20}}>
              <div style={{display:"flex", alignItems:"center", gap:12}}>
                {/* Player Avatar Placeholder */}
                <div style={{
                  width:48,
                  height:48,
                  borderRadius:"50%",
                  background:`linear-gradient(135deg, ${p.up ? "rgba(0,208,156,0.2)" : "rgba(255,59,111,0.2)"}, rgba(0,0,0,0.3))`,
                  display:"flex",
                  alignItems:"center",
                  justifyContent:"center",
                  fontSize:24,
                  border:`1px solid ${p.up ? "rgba(0,208,156,0.3)" : "rgba(255,59,111,0.3)"}`,
                }}>
                  🏏
                </div>
                <div>
                  <div style={{
                    fontFamily:"'Playfair Display',serif",
                    fontSize:18,
                    fontWeight:700,
                    color:"#E8EDF5",
                    marginBottom:4,
                  }}>{p.player}</div>
                  <div style={{
                    fontFamily:"'DM Sans',sans-serif",
                    fontSize:11,
                    color:"#9CA3AF",
                    display:"flex",
                    gap:8,
                  }}>
                    <span>{p.team}</span>
                    <span>•</span>
                    <span>{p.pos}</span>
                  </div>
                </div>
              </div>
              
              {/* Change Badge */}
              <div style={{
                fontFamily:"'JetBrains Mono',monospace",
                fontSize:12,
                fontWeight:700,
                color: p.up ? "#00D09C" : "#FF3B6F",
                background: p.up ? "rgba(0,208,156,0.15)" : "rgba(255,59,111,0.15)",
                border: `1px solid ${p.up ? "rgba(0,208,156,0.3)" : "rgba(255,59,111,0.3)"}`,
                borderRadius:20,
                padding:"6px 12px",
                display:"flex",
                alignItems:"center",
                gap:4,
              }}>
                <span>{p.up ? "▲" : "▼"}</span> {p.change}
              </div>
            </div>
            
            {/* Price and Volume Section */}
            <div style={{marginBottom:20}}>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:8}}>
                <div style={{
                  fontFamily:"'JetBrains Mono',monospace",
                  fontSize:28,
                  color:"#00D09C",
                  fontWeight:700,
                }}>{p.price}</div>
                <div style={{
                  fontFamily:"'DM Sans',sans-serif",
                  fontSize:11,
                  color:"#9CA3AF",
                }}>
                  Vol: {p.volume}
                </div>
              </div>
              
              {/* Performance Metrics */}
              <div style={{
                display:"flex",
                gap:12,
                marginTop:12,
                padding:"8px 0",
                borderTop:"1px solid rgba(0,208,156,0.1)",
                borderBottom:"1px solid rgba(0,208,156,0.1)",
              }}>
                <div style={{flex:1}}>
                  <div style={{fontSize:10, color:"#9CA3AF", marginBottom:2}}>P/E Ratio</div>
                  <div style={{fontSize:12, color:"#E8EDF5", fontWeight:600}}>{p.pe}</div>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:10, color:"#9CA3AF", marginBottom:2}}>Market Cap</div>
                  <div style={{fontSize:12, color:"#E8EDF5", fontWeight:600}}>₹{(parseInt(p.price.replace('₹','').replace('+','')) * 1.5).toFixed(1)}Cr</div>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:10, color:"#9CA3AF", marginBottom:2}}>24h High</div>
                  <div style={{fontSize:12, color:"#E8EDF5", fontWeight:600}}>₹{(parseInt(p.price.replace('₹','').replace('+','')) + 15).toFixed(1)}</div>
                </div>
              </div>
            </div>
            
            {/* Score Card */}
            <div style={{
              background:"rgba(0,0,0,0.3)",
              borderRadius:8,
              padding:"12px",
              marginBottom:20,
              border:"1px solid rgba(0,208,156,0.1)",
            }}>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4}}>
                <span style={{fontSize:11, color:"#9CA3AF"}}>Recent Performance</span>
                <span style={{fontSize:10, color:"#00D09C"}}>{p.week}</span>
              </div>
              <div style={{
                fontFamily:"'JetBrains Mono',monospace",
                fontSize:13,
                color:"#E8EDF5",
                fontWeight:500,
              }}>{p.score}</div>
            </div>
            
            {/* Buy/Sell Buttons */}
            <div style={{display:"flex", gap:12}}>
              <button className="btn-trade" style={{
                flex:1,
                background:"linear-gradient(135deg, #00D09C, #00B386)",
                border:"none",
                color:"#0A0E17",
                fontFamily:"'DM Sans',sans-serif",
                fontWeight:700,
                fontSize:12,
                letterSpacing:1,
                textTransform:"uppercase",
                padding:"10px 16px",
                borderRadius:6,
                cursor:"pointer",
                transition:"all 0.3s ease",
              }}
              onMouseEnter={e=>{
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,208,156,0.3)";
              }}
              onMouseLeave={e=>{
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}>
                📈 Buy
              </button>
              <button style={{
                flex:1,
                background:"rgba(255,59,111,0.1)",
                border:"1px solid rgba(255,59,111,0.3)",
                color:"#FF3B6F",
                fontFamily:"'DM Sans',sans-serif",
                fontWeight:700,
                fontSize:12,
                letterSpacing:1,
                textTransform:"uppercase",
                padding:"10px 16px",
                borderRadius:6,
                cursor:"pointer",
                transition:"all 0.3s ease",
              }}
              onMouseEnter={e=>{
                e.currentTarget.style.background = "rgba(255,59,111,0.2)";
                e.currentTarget.style.borderColor = "rgba(255,59,111,0.5)";
              }}
              onMouseLeave={e=>{
                e.currentTarget.style.background = "rgba(255,59,111,0.1)";
                e.currentTarget.style.borderColor = "rgba(255,59,111,0.3)";
              }}>
                📉 Sell
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* View All Button */}
      <div style={{textAlign:"center", marginTop:50, position:"relative", zIndex:1}}>
        <button style={{
          background:"transparent",
          border:"2px solid rgba(0,208,156,0.3)",
          color:"#00D09C",
          fontFamily:"'DM Sans',sans-serif",
          fontWeight:600,
          fontSize:14,
          letterSpacing:1,
          padding:"14px 40px",
          borderRadius:8,
          cursor:"pointer",
          transition:"all 0.3s ease",
        }}
        onMouseEnter={e=>{
          e.currentTarget.style.borderColor = "#00D09C";
          e.currentTarget.style.background = "rgba(0,208,156,0.1)";
          e.currentTarget.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={e=>{
          e.currentTarget.style.borderColor = "rgba(0,208,156,0.3)";
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.transform = "translateY(0)";
        }}>
          View All 50+ Players →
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
          #analytics > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
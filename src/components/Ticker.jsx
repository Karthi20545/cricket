// components/Ticker.jsx - Advanced Version with Live Updates
import { useState, useEffect } from 'react';

const initialTickerData = [
  { name:"V. Kohli",  val:248.50, chg:3.2, up:true, volume:2.4, icon:"🏏" },
  { name:"R. Sharma", val:312.00, chg:1.8, up:true, volume:1.9, icon:"🏏" },
  { name:"J. Bumrah", val:189.75, chg:-0.9, up:false, volume:1.8, icon:"🎯" },
  { name:"H. Pandya", val:156.20, chg:4.1, up:true, volume:3.2, icon:"💪" },
  { name:"S. Gill",   val:134.60, chg:2.7, up:true, volume:2.1, icon:"⚡" },
  { name:"R. Jadeja", val:198.40, chg:-1.2, up:false, volume:1.5, icon:"🛡️" },
  { name:"K. Yadav",  val:89.90,  chg:5.8, up:true, volume:2.8, icon:"🌀" },
  { name:"S. Iyer",   val:142.30, chg:0.5, up:true, volume:1.6, icon:"🎯" },
];

export function Ticker() {
  const [tickerData, setTickerData] = useState(initialTickerData);
  const doubled = [...tickerData, ...tickerData];
  
  // Simulate live price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerData(prevData => 
        prevData.map(item => {
          const change = (Math.random() - 0.5) * 4;
          const newVal = Math.max(10, item.val + change);
          const percentChange = ((newVal - item.val) / item.val) * 100;
          return {
            ...item,
            val: parseFloat(newVal.toFixed(2)),
            chg: parseFloat(percentChange.toFixed(1)),
            up: percentChange > 0,
          };
        })
      );
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="ticker-wrap" style={{
      background:"linear-gradient(90deg, rgba(0,208,156,0.06), rgba(0,0,0,0.3), rgba(0,208,156,0.06))",
      padding:"12px 0",
      borderTop:"1px solid rgba(0,208,156,0.15)",
      borderBottom:"1px solid rgba(0,208,156,0.15)",
      position:"relative",
      overflow:"hidden",
    }}>
      {/* Live Indicator */}
      <div style={{
        position:"absolute",
        left:20,
        top:"50%",
        transform:"translateY(-50%)",
        zIndex:3,
        display:"flex",
        alignItems:"center",
        gap:8,
        background:"rgba(0,0,0,0.6)",
        padding:"4px 12px",
        borderRadius:20,
        backdropFilter:"blur(5px)",
      }}>
        <span style={{
          width:8,
          height:8,
          borderRadius:"50%",
          background:"#FF3B6F",
          animation:"pulse 1.5s infinite",
        }}/>
        <span style={{
          fontFamily:"'JetBrains Mono',monospace",
          fontSize:10,
          color:"#FF3B6F",
          fontWeight:600,
        }}>LIVE</span>
      </div>
      
      <div className="ticker-inner" style={{
        display:"inline-flex",
        gap:48,
        animation:"ticker 35s linear infinite",
        marginLeft:100,
      }}>
        {doubled.map((d,i) => (
          <div key={i} style={{
            display:"inline-flex",
            alignItems:"center",
            gap:12,
            flexShrink:0,
            padding:"6px 12px",
            borderRadius:30,
            background:"rgba(0,208,156,0.04)",
            transition:"all 0.3s ease",
            cursor:"pointer",
          }}>
            <span style={{fontSize:14}}>{d.icon}</span>
            <span style={{
              fontFamily:"'DM Sans',sans-serif",
              fontSize:13,
              fontWeight:700,
              color:"#E8EDF5",
            }}>{d.name}</span>
            <span style={{
              fontFamily:"'JetBrains Mono',monospace",
              fontSize:13,
              fontWeight:600,
              color:"#00D09C",
            }}>₹{d.val.toFixed(2)}</span>
            <div style={{
              display:"flex",
              alignItems:"center",
              gap:4,
              background: d.up ? "rgba(0,208,156,0.15)" : "rgba(255,59,111,0.15)",
              padding:"2px 8px",
              borderRadius:20,
            }}>
              <span style={{fontSize:10, color: d.up ? "#00D09C" : "#FF3B6F"}}>
                {d.up ? "▲" : "▼"}
              </span>
              <span style={{
                fontFamily:"'JetBrains Mono',monospace",
                fontSize:11,
                fontWeight:600,
                color: d.up ? "#00D09C" : "#FF3B6F",
              }}>{d.chg > 0 ? `+${d.chg}` : d.chg}%</span>
            </div>
            <span style={{color:"rgba(0,208,156,0.2)", fontSize:14}}>|</span>
          </div>
        ))}
      </div>
      
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.8); }
        }
        .ticker-wrap:hover .ticker-inner {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
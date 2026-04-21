// components/Loader.jsx
export function Loader({ done }) {
  return (
    <div style={{
      position:"fixed", inset:0, zIndex:9000, background:"#04080F",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:20,
      opacity: done ? 0 : 1, pointerEvents: done ? "none" : "all",
      transition:"opacity .7s ease"
    }}>
      <div style={{fontSize:52, animation:"loaderPulse 1.2s ease infinite"}}>🏏</div>
      <p style={{fontFamily:"'Playfair Display',serif", fontSize:22, letterSpacing:4, color:"#C8A951"}}>PITCHSTOCK</p>
      <div style={{width:180, height:2, background:"rgba(255,255,255,0.08)", borderRadius:2, overflow:"hidden"}}>
        <div style={{
          height:"100%", background:"linear-gradient(90deg,#C8A951,#FFD166)",
          borderRadius:2, width: done ? "100%" : "60%",
          transition:"width 1.4s ease"
        }} />
      </div>
    </div>
  );
}
// styles/globalStyles.js
export const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
 
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;overflow-x:hidden}
body{background:#0A0E17;color:#E8EDF5;font-family:'DM Sans',system-ui,sans-serif;overflow-x:hidden;cursor:none}
::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-track{background:#0A0E17}
::-webkit-scrollbar-thumb{background:#00D09C;border-radius:4px}
::selection{background:#00D09C;color:#0A0E17}
a{text-decoration:none;color:inherit}
 
/* TRADING CURSOR */
.cur-outer{
  position:fixed;top:0;left:0;z-index:9999;pointer-events:none;
  width:40px;height:40px;border-radius:50%;
  border:1.5px solid rgba(0,208,156,0.6);
  transform:translate(-50%,-50%);
  transition:width .3s,height .3s,border-color .3s,background .3s;
  mix-blend-mode:normal;
}
.cur-inner{
  position:fixed;top:0;left:0;z-index:10000;pointer-events:none;
  width:10px;height:10px;border-radius:50%;
  background:#00D09C;
  transform:translate(-50%,-50%);
  box-shadow:0 0 12px rgba(0,208,156,0.8);
  transition:transform .1s;
}
.cur-trade{
  position:fixed;top:0;left:0;z-index:9998;pointer-events:none;
  font-size:18px;
  transform:translate(-50%,-130%) scale(0);
  opacity:0;
  transition:transform .25s,opacity .25s;
}
body.hover-active .cur-outer{
  width:60px;height:60px;
  background:rgba(0,208,156,0.06);
  border-color:#00D09C;
}
body.hover-active .cur-trade{
  transform:translate(-50%,-130%) scale(1);
  opacity:1;
}
 
/* FADE / SLIDE ANIMATIONS */
.fade-up{opacity:0;transform:translateY(50px);transition:opacity .8s ease,transform .8s ease}
.fade-up.in{opacity:1;transform:translateY(0)}
.fade-left{opacity:0;transform:translateX(-50px);transition:opacity .8s ease,transform .8s ease}
.fade-left.in{opacity:1;transform:translateX(0)}
.fade-right{opacity:0;transform:translateX(50px);transition:opacity .8s ease,transform .8s ease}
.fade-right.in{opacity:1;transform:translateX(0)}
.scale-in{opacity:0;transform:scale(.88);transition:opacity .8s ease,transform .8s ease}
.scale-in.in{opacity:1;transform:scale(1)}
.delay-1{transition-delay:.1s}
.delay-2{transition-delay:.2s}
.delay-3{transition-delay:.3s}
.delay-4{transition-delay:.4s}
.delay-5{transition-delay:.5s}
.delay-6{transition-delay:.6s}
 
/* TICKER - Trading Style */
@keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.ticker-wrap{overflow:hidden;white-space:nowrap;border-top:1px solid rgba(0,208,156,0.2);border-bottom:1px solid rgba(0,208,156,0.2);background:rgba(0,0,0,0.3)}
.ticker-inner{display:inline-flex;animation:ticker 28s linear infinite}
.ticker-item{display:inline-flex;align-items:center;gap:8px;margin-right:32px;font-family:'JetBrains Mono',monospace;font-size:13px;color:#00D09C}
.ticker-item span{color:#FF3B6F;font-weight:600}
.ticker-up{color:#00D09C}
.ticker-down{color:#FF3B6F}
 
/* SHIMMER BTN - Trading Green */
@keyframes shimmer{from{background-position:200% center}to{background-position:-200% center}}
.btn-shimmer{
  background:linear-gradient(90deg,#00D09C 0%,#00FFB5 40%,#00D09C 60%,#00FFB5 100%);
  background-size:200% auto;
  animation:shimmer 3s linear infinite;
}
 
/* FLOATING */
@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes rotSlow{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:.6}50%{opacity:1}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
 
/* CARD HOVER - Premium Trading Cards */
.premium-card{
  transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease;
  background:linear-gradient(135deg,rgba(0,208,156,0.05) 0%,rgba(0,0,0,0.2) 100%);
  border:1px solid rgba(0,208,156,0.15);
}
.premium-card:hover{
  transform:translateY(-6px);
  border-color:rgba(0,208,156,0.4) !important;
  box-shadow:0 20px 60px rgba(0,0,0,0.5),0 0 40px rgba(0,208,156,0.15);
}
 
/* NOISE OVERLAY */
.noise::before{
  content:'';position:absolute;inset:0;z-index:0;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events:none;opacity:.4;
}
 
/* SCROLLTOP - Trading Style */
.scroll-top{
  position:fixed;bottom:30px;right:30px;z-index:800;
  width:46px;height:46px;border-radius:50%;
  background:#00D09C;color:#0A0E17;
  border:none;cursor:none;
  display:flex;align-items:center;justify-content:center;
  font-size:18px;
  box-shadow:0 0 20px rgba(0,208,156,0.4);
  opacity:0;transform:translateY(20px);
  transition:opacity .3s,transform .3s;
}
.scroll-top.show{opacity:1;transform:translateY(0)}
.scroll-top:hover{background:#00FFB5;transform:translateY(-2px)}
 
/* STAT COUNTER */
@keyframes countUp{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:scale(1)}}
 
/* PROCESS LINE - Trading Theme */
.process-line{position:absolute;top:30px;left:50%;width:calc(100% - 60px);height:2px;background:linear-gradient(90deg,transparent,#00D09C,transparent);transform:translateX(-50%)}
 
/* GLASS PANEL */
.glass{
  background:rgba(10,14,23,0.7);
  backdrop-filter:blur(24px);
  -webkit-backdrop-filter:blur(24px);
  border:1px solid rgba(0,208,156,0.15);
}
 
/* GRADIENT TEXT - Trading Colors */
.grad-text{
  background:linear-gradient(135deg,#00D09C 0%,#00FFB5 50%,#00D09C 100%);
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
  background-clip:text;
}
 
/* INPUT - Trading Style */
.prem-input{
  background:rgba(10,14,23,0.8);
  border:1px solid rgba(0,208,156,0.2);
  border-radius:8px;
  color:#E8EDF5;
  padding:14px 18px;
  font-family:'DM Sans',system-ui;
  font-size:14px;
  outline:none;
  width:100%;
  transition:border-color .3s,box-shadow .3s;
}
.prem-input:focus{
  border-color:#00D09C;
  box-shadow:0 0 20px rgba(0,208,156,0.2);
}
.prem-input::placeholder{color:#6B7280}
 
/* LOADER - Trading Style */
@keyframes loaderPulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.7}}
.loader-trading{
  display:inline-block;
  width:40px;
  height:40px;
  border:3px solid rgba(0,208,156,0.2);
  border-top-color:#00D09C;
  border-radius:50%;
  animation:spin 0.8s linear infinite;
}
@keyframes spin{to{transform:rotate(360deg)}}

/* Trading Chart Pattern */
.chart-pattern{
  background:linear-gradient(135deg,rgba(0,208,156,0.05) 0%,rgba(0,0,0,0.3) 100%);
  border:1px solid rgba(0,208,156,0.15);
  border-radius:12px;
  padding:20px;
}

/* Buy/Sell Tags */
.tag-buy{
  background:rgba(0,208,156,0.15);
  color:#00D09C;
  padding:4px 12px;
  border-radius:20px;
  font-size:12px;
  font-weight:600;
  font-family:'JetBrains Mono',monospace;
}
.tag-sell{
  background:rgba(255,59,111,0.15);
  color:#FF3B6F;
  padding:4px 12px;
  border-radius:20px;
  font-size:12px;
  font-weight:600;
  font-family:'JetBrains Mono',monospace;
}

/* Price Display */
.price-up{
  color:#00D09C;
  font-weight:600;
}
.price-down{
  color:#FF3B6F;
  font-weight:600;
}

/* Trading Card Grid */
.trading-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
  gap:24px;
  padding:20px;
}

/* Market Status */
.market-open{
  background:rgba(0,208,156,0.15);
  border:1px solid rgba(0,208,156,0.3);
  color:#00D09C;
}
.market-closed{
  background:rgba(255,59,111,0.15);
  border:1px solid rgba(255,59,111,0.3);
  color:#FF3B6F;
}

/* Volume Bar */
.volume-bar{
  height:4px;
  background:rgba(0,208,156,0.2);
  border-radius:2px;
  overflow:hidden;
}
.volume-fill{
  height:100%;
  background:linear-gradient(90deg,#00D09C,#00FFB5);
  border-radius:2px;
  animation:fillBar 1s ease-out;
}
@keyframes fillBar{
  from{width:0}
  to{width:var(--fill-percentage)}
}

/* Trading Stats */
.trading-stats{
  display:flex;
  justify-content:space-between;
  padding:16px;
  background:rgba(0,0,0,0.3);
  border-radius:8px;
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
}

/* Candle Pattern */
.candle{
  width:8px;
  height:40px;
  background:#00D09C;
  margin:0 4px;
  border-radius:2px;
}
.candle-red{
  background:#FF3B6F;
}

/* Portfolio Card */
.portfolio-card{
  background:linear-gradient(135deg,rgba(0,208,156,0.08) 0%,rgba(0,0,0,0.4) 100%);
  border-radius:16px;
  padding:20px;
  border:1px solid rgba(0,208,156,0.2);
  transition:all 0.3s ease;
}
.portfolio-card:hover{
  border-color:rgba(0,208,156,0.4);
  transform:translateY(-4px);
}

/* Trading Button */
.btn-trade{
  background:linear-gradient(135deg,#00D09C,#00B386);
  border:none;
  color:#0A0E17;
  font-weight:700;
  padding:12px 24px;
  border-radius:8px;
  cursor:pointer;
  transition:transform 0.2s ease,box-shadow 0.2s ease;
}
.btn-trade:hover{
  transform:translateY(-2px);
  box-shadow:0 8px 20px rgba(0,208,156,0.3);
}
.btn-trade:active{
  transform:translateY(0);
}
`;
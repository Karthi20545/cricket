// App.jsx
import { useState, useEffect } from "react";
import { GLOBAL_CSS } from "./styles/globalStyles";
import { useReveal } from "./hooks/useReveal";
import { Loader } from "./components/Loader";
import { CricketCursor } from "./components/CricketCursor";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Ticker } from "./components/Ticker";
import { SocialProof } from "./components/SocialProof";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { WhyUs } from "./components/WhyUs";
import { Portfolio } from "./components/Portfolio";
import { Process } from "./components/Process";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [showTop, setShowTop] = useState(false);
 
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = GLOBAL_CSS;
    document.head.appendChild(style);
    setTimeout(() => setLoaded(true), 2000);
    const scroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", scroll);
    return () => { 
      window.removeEventListener("scroll", scroll); 
      document.head.removeChild(style); 
    };
  }, []);
 
  useReveal();
 
  return (
    <>
      <Loader done={loaded} />
      <CricketCursor />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <SocialProof />
        <Services />
        <About />
        <WhyUs />
        <Portfolio />
        <Process />
        <CTA />
      </main>
      <Footer />
 
      <button className={`scroll-top ${showTop?"show":""}`}
        onClick={() => window.scrollTo({top:0, behavior:"smooth"})}>
        ↑
      </button>
 
      <style>{`
        @media(max-width:1024px){
          #about > div > div { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
        @media(max-width:768px){
          footer > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media(max-width:480px){
          footer > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
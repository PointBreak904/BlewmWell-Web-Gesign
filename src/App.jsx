import './App.css';
import { useState, useEffect } from "react";
import Header from "./header/header";
import Hero from "./hero/hero";
import BlewmLogo from "./assets/blewmloading.webp";
import LearnMore from "./learnmore/learnmore";
import Footer from "./footer/footer";
import Contact from "./contact/contact";
import About from "./about/about";

function App() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 2000); // start fade out
    return () => clearTimeout(timer);
  }, []);

  // Remove splash after fade-out completes
  useEffect(() => {
    if (fadeOut) {
      const timer = setTimeout(() => setLoading(false), 500); // match fade-out duration
      return () => clearTimeout(timer);
    }
  }, [fadeOut]);

  return (
    <>
      {loading && (
        <div className={`splash-screen ${fadeOut ? 'fade-out' : ''}`}>
          <img src={BlewmLogo} alt="Blewm Logo" className="splash-logo" />
        </div>
      )}

      {!loading && <Header />}
      {!loading && <Hero />}
      {!loading && <LearnMore />}
      {!loading && <About />}
      {!loading && <Contact />}
      {!loading && <Footer />}
      
      
    </>
  );
}

export default App;

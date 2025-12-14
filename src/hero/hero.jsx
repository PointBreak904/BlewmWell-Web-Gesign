import React from 'react'
import "./hero.css"
import BlewmLogo from "../assets/blewmlogo.webp";
import Img1 from "../assets/img1.webp"
import Img2 from "../assets/img2.webp"
import Img3 from "../assets/img3.webp"

const Hero = () => {

  const scrollToLearnMore = () => {
    const section = document.getElementById("learn-more-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className='general'id="hero-wrapper">
      <div className='hero-part'>
        <div className='hero-mid'>
          <div className='img-div'>
            <div className='img1'><img src={Img3} alt="" /></div>
            <div className='img2'><img src={Img2} alt="" /></div>
            <div className='img3'><img src={Img1} alt="" /></div>
          </div>
          <div className='hero-top'>
            <img className='hero-logo' src={BlewmLogo} alt="" />
          </div>
        </div>

        <div className='hero-bot'>
          <button className="learn-btn" onClick={scrollToLearnMore}>
            Learn More 
            <svg 
              width="18" 
              height="18" 
              viewBox="0 0 20 20" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M12 5v14" />
              <path d="M5 12l7 7 7-7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Hero;

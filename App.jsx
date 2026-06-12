import React from 'react';
import './App.css'; // Apni css file ko import kiya hai

export default function App() {
  
  // YAHA APNA VIDEO LINK DALO OK! 
  // Agar link nahi hai to ye default image/color layout rakhega.
  const myVideoUrl = "https://byd-mega.com/videos/shark/byd-shark-dvc-6.webm";

  return (
    <div>
      
      {/* ================= NAVBAR SECTION ================= */}
      <header className="site-header">
        <div className="logo">BYD</div>
        <ul className="nav-links">
          <li><a href="#about">About Us</a></li>
          <li><a href="#vehicles">Vehicles</a></li>
          <li><a href="#tech">Technology</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#care">Byd Care</a></li>
        </ul>
        <div className="dealer-app">Dealership Application</div>
      </header>

      <main>
        
        {/* ================= 1. HERO BANNER (IMG_20260612_182548.jpg) ================= */}
        <section className="hero-viewport">
          {/* Video ka pure block yahan hai, aap is source ke quotes me apna koi bhi mp4 link badal sakte ho */}
          <video autoPlay loop muted playsInline className="hero-video-element">
            <source src={myVideoUrl} type="video/mp4" />
          </video>
          
          <div className="hero-bottom-overlay">
            <div className="hero-tagline">
              <h2>WORLD'S NO.1 PHEV BRAND*</h2>
              <p>*Based on the publicly available sources</p>
            </div>
            <div className="hero-buttons">
              <button className="btn-white">Express Your Interest</button>
              <button className="btn-outline">Test Drive</button>
              <button className="btn-outline">Book Now</button>
            </div>
          </div>
        </section>


        {/* ================= 2. METRICS & CAR VIEW (IMG_20260612_182605.jpg) ================= */}
        <section id="vehicles" className="section specs-display-section">
          <div className="specs-metrics-row">
            <div className="metric-block">
              <h3>800km</h3>
              <p>Combined Range</p>
            </div>
            <div className="metric-block">
              <h3>5.7 sec</h3>
              <p>0 - 100 km/h</p>
            </div>
            <div className="metric-block">
              <h3>436 HP & 650 NM</h3>
              <p>Torque / Power</p>
            </div>
          </div>
          
          {/* Clean vehicle visual structure */}
          <img 
            className="center-car-image" 
            src="https://byd-mega.com/_next/image?url=%2Fimages%2Fbyd-shark%2Fbyd-shark-angle.webp&w=828&q=75" alt="BYD Shark Angle" 
            alt="BYD Shark 6 Exterior View" 
          />
        </section>


        {/* ================= 3. ADVENTURE INSIDE-OUT (IMG_20260612_182624.jpg) ================= */}
        <section className="section adventure-section">
          <h2 className="section-title">Adventure Inside-Out!</h2>
          <div className="two-column-grid">
            <img className="column-img" src="https://byd-mega.com/_next/image?url=%2Fimages%2Fbyd-shark%2Finterior%2Finterior-shark-01.webp&w=3840&q=75" alt="Front View" />
            <img className="column-img" src="https://byd-mega.com/_next/image?url=%2Fimages%2Fbyd-shark%2Finterior%2Finterior-shark-02-left.webp&w=2048&q=75" alt="Rear View" />
          </div>
        </section>


        {/* ================= 4. INTERIOR VIEW (IMG_20260612_182634.jpg) ================= */}
        <section className="interior-showcase">
          <img 
            className="full-width-banner" 
            src="https://byd-mega.com/_next/image?url=%2Fimages%2Fbyd-shark%2Fexterior%2Fexterior-shark-01.webp&w=3840&q=75" 
            alt="Premium Cockpit Setup" 
          />
        </section>


        {/* ================= 5. NEXT LEVEL CAPABILITY (IMG_20260612_182655.jpg) ================= */}
        <section className="section capability-section">
          <h2 className="section-title">Next Level Capability</h2>
          <div className="three-column-grid">
            <div className="capability-card">
              <img src="https://elnexus.bg/cdn/shop/files/IMG_0688.jpg?v=1764848817&width=536" alt="Camera Matrix View" />
              <h4>360° Camera</h4>
            </div>
            <div className="capability-card">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn09QUPv8JuxsyLQ6UeYI4ckqHPTgiFW1_8w&s" alt="Screen Display Setup" />
              <h4>Intelligent Cockpit System 15.6" LCD</h4>
            </div>
            <div className="capability-card">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR931MF49x49PHPuRShIlehgxOLafxdC50kSA&s" alt="Towing Capacity Power" />
              <h4>2,500KG of Towing</h4>
            </div>
          </div>
        </section>


        {/* ================= 6. ADVANCED TECHNICAL ASSEMBLY (IMG_20260612_182732.jpg) ================= */}
        <section id="tech" className="section assembly-section">
          <h2 className="section-title">Advanced Technical Assembly</h2>
          <div className="four-column-grid">
            
            <div className="assembly-card">
              <h4>Electric Hybrid</h4>
              <h3>EHS Assembly</h3>
              <p>The world's first longitudinal EHS drive assembly system.</p>
            </div>

            <div className="assembly-card">
              <h4>Innovation</h4>
              <h3>CTC Technology</h3>
              <p>Cell to Chassis technology increases rigidity by 22% overall.</p>
            </div>

            <div className="assembly-card">
              <h4>Set Free</h4>
              <h3>Protection</h3>
              <p>High strength steel underbody protection plate system.</p>
            </div>

            <div className="assembly-card">
              <h4>Off-Road Chassis</h4>
              <h3>Suspension</h3>
              <p>Long travel double wishbone suspension stabilizes Shark 6 around corners.</p>
            </div>

          </div>
        </section>

      </main>

      {/* ================= ASSIGNMENT STANDARD FOOTER ================= */}
      <footer className="assignment-footer">
        <div className="footer-main-links">
          <div className="footer-brand">
            <h4>BYD SHARK 6 Project</h4>
            <p>Clean Web Interface Architecture.</p>
          </div>
          <div className="footer-group">
            <h5>Ecosystem</h5>
            <p>DMO Technology</p>
            <p>Blade Battery</p>
          </div>
          <div className="footer-group">
            <h5>Quick Jumps</h5>
            <p>Vehicle Specifications</p>
            <p>Interior Experience</p>
          </div>
        </div>
        <div className="footer-copyright">
          <p>&copy; 2026 BYD Home Page Alignment Submission. Built for Evaluation Standard.</p>
        </div>
      </footer>

    </div>
  );
}
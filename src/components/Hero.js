import React from 'react';
import profileImage from '../assets/vinay pic (1).jpg';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="text-section">
          <h3>Hello, I am</h3>
          <h2>Gollagopu vinay</h2>
          <h3>Software developer</h3>
          <p>
            I’m Vinay, an Engineering graduate from Kalasalingam Acedamy of Research and Education in Tamil Nadu,
            with a passion for front-end and full-stack development. Through academic projects and personal initiatives,
            I’ve honed skills in building clean, responsive web applications using technologies like React, JavaScript, HTML5, and CSS3.
          </p>
          <a className="btn" href="/G Vinay Resume.pdf" rel="noopener noreferrer" target="_blank">Download CV</a>
        </div>
        <div className="image-section">
          <img src={profileImage} alt="Vinay" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

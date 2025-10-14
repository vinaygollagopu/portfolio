import React from 'react';
import profileImage from '../assets/praveensn.jpg';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="text-section">
          <h3>Hello, I am</h3>
          <h2>Praveen S N</h2>
          <h3>UI/UX Designer</h3>
          <p>
            I’m Praveen S N, an Engineering graduate from East Point College of Engineering and Technology in Bengaluru,
            with a passion for front-end and full-stack development. Through academic projects and personal initiatives,
            I’ve honed skills in building clean, responsive web applications using technologies like React, JavaScript, HTML5, and CSS3.
          </p>
          <a className="btn" href="/resume.pdf" rel="noopener noreferrer" target="_blank">Download CV</a>
        </div>
        <div className="image-section">
          <img src={profileImage} alt="Praveen" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

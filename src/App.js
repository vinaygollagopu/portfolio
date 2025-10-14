import React, { Suspense } from 'react';
import Navbar from './components/Navbar';

// lazy-load large sections
const Hero = React.lazy(() => import('./components/Hero'));
const About = React.lazy(() => import('./components/About'));
const Projects = React.lazy(() => import('./components/Projects'));
const Skills = React.lazy(() => import('./components/Skills'));
const Resume = React.lazy(() => import('./components/Resume'));
const Contact = React.lazy(() => import('./components/Contact'));
const Footer = React.lazy(() => import('./components/Footer'));

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Suspense fallback={<div className="skeleton">Loading…</div>}>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Resume />
          <Contact />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
}

export default App;

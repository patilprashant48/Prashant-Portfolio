import { useEffect, useRef, lazy, Suspense } from 'react';
import { gsap } from 'gsap';

// Lazy load the 3D scene for better performance
const HeroScene = lazy(() => import('../canvas/HeroScene'));

const Hero = () => {
  const heroRef = useRef();
  const textRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text elements on load
      gsap.fromTo(
        '.hero-text',
        { 
          opacity: 0, 
          y: 50 
        },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          delay: 0.5 
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Canvas Background */}
      <Suspense fallback={
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-darker to-dark" />
      }>
        <HeroScene />
      </Suspense>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-darker/50 to-darker pointer-events-none" />

      {/* Content */}
      <div 
        ref={textRef}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        {/* Greeting */}
        <p className="hero-text text-primary font-medium text-lg md:text-xl mb-4">
          Hello, I'm
        </p>

        {/* Name */}
        <h1 className="hero-text text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-4">
          <span className="text-white">PRASHANT PATIL</span>
        </h1>

        {/* Role */}
        <h2 className="hero-text text-2xl sm:text-3xl md:text-4xl font-display font-semibold mb-6">
          <span className="gradient-text">Web Developer</span>
          <span className="text-light/70"> & </span>
          <span className="gradient-text">Frontend Engineer</span>
        </h2>

        {/* Description */}
        <p className="hero-text text-light/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 text-balance">
          I craft beautiful, performant web experiences that bring ideas to life. 
          Specializing in React, Three.js, and modern web technologies.
        </p>

        {/* CTA Buttons */}
        <div className="hero-text flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={scrollToProjects}
            className="btn-primary"
          >
            View My Work
          </button>
          <a 
            href="#contact"
            className="btn-secondary"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

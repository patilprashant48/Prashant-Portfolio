import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef();
  const contentRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-animate',
        { 
          opacity: 0, 
          y: 60 
        },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { number: '3+', label: 'Years Experience' },
    { number: '50+', label: 'Projects Completed' },
    { number: '30+', label: 'Happy Clients' },
    { number: '100%', label: 'Client Satisfaction' },
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="section-padding bg-dark relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="about-animate text-primary font-medium text-sm uppercase tracking-wider mb-2">
            Get to Know Me
          </p>
          <h2 className="about-animate text-3xl md:text-5xl font-display font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="about-animate w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div ref={contentRef} className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Image/Visual */}
          <div className="about-animate relative order-1 lg:order-none">
            <div className="relative aspect-square max-w-[280px] sm:max-w-sm md:max-w-md mx-auto">
              {/* Decorative frame */}
              <div className="absolute inset-4 border-2 border-primary/30 rounded-2xl" />
              
              {/* Main image container */}
              <div className="absolute inset-0 glass-card overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20" />
                
                {/* Profile image */}
                <img 
                  src="/profile.jpeg" 
                  alt="Prashant Patil - Web Developer"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/20 rounded-lg backdrop-blur-sm border border-primary/30 flex items-center justify-center animate-float">
                <span className="text-2xl">💻</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-secondary/20 rounded-lg backdrop-blur-sm border border-secondary/30 flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-2xl">🚀</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6 px-2 sm:px-0">
            <h3 className="about-animate text-xl sm:text-2xl md:text-3xl font-display font-semibold text-white leading-tight">
              Passionate Developer & Creative Problem Solver
            </h3>
            
            <p className="about-animate text-light/70 leading-relaxed text-sm sm:text-base">
              I'm a web developer with a passion for creating digital experiences that are not only 
              visually stunning but also highly functional and user-friendly. My journey in web 
              development started 3 years ago, and since then, I've been on a constant path of 
              learning and growth.
            </p>
            
            <p className="about-animate text-light/70 leading-relaxed text-sm sm:text-base">
              I believe that great websites are built at the intersection of creativity and 
              technology. Whether it's crafting pixel-perfect interfaces, implementing smooth 
              animations, or building robust backend systems, I approach every project with 
              dedication and attention to detail.
            </p>
            
            <p className="about-animate text-light/70 leading-relaxed text-sm sm:text-base">
              When I'm not coding, you'll find me exploring new technologies, contributing to 
              open-source projects, or sharing my knowledge through technical writing and mentoring.
            </p>

            <div className="about-animate flex flex-wrap gap-3 sm:gap-4 pt-2 sm:pt-4">
              <a href="#contact" className="btn-primary">
                Let's Talk
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-14 md:mt-16 pt-12 sm:pt-14 md:pt-16 border-t border-white/10">
          {stats.map((stat, index) => (
            <div 
              key={stat.label}
              className="about-animate text-center"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <p className="text-2xl sm:text-3xl md:text-4xl font-display font-bold gradient-text mb-1 sm:mb-2">
                {stat.number}
              </p>
              <p className="text-light/60 text-xs sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

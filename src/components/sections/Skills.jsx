import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '../../data/skills';

gsap.registerPlugin(ScrollTrigger);

const SkillCard = ({ skill, delay }) => {
  const [isHovered, setIsHovered] = useState(false);
  const barRef = useRef();

  return (
    <div 
      className="skill-card glass-card p-4 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-white/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-white font-medium">{skill.name}</span>
        <span className={`text-sm transition-colors duration-300 ${isHovered ? 'text-primary' : 'text-light/50'}`}>
          {skill.level}%
        </span>
      </div>
      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
        <div 
          ref={barRef}
          className="skill-bar h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-700 ease-out"
          style={{ width: '0%' }}
          data-width={skill.level}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  const sectionRef = useRef();
  const [activeCategory, setActiveCategory] = useState('frontend');

  const categories = [
    { id: 'frontend', label: 'Frontend', icon: '🎨' },
    { id: 'backend', label: 'Backend', icon: '⚙️' },
    { id: 'tools', label: 'Tools', icon: '🛠️' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section header
      gsap.fromTo(
        '.skills-header',
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animate skill cards
      gsap.fromTo(
        '.skill-card',
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.5,
          stagger: 0.05,
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animate skill bars
      ScrollTrigger.create({
        trigger: '.skills-grid',
        start: 'top 80%',
        onEnter: () => {
          document.querySelectorAll('.skill-bar').forEach((bar) => {
            const width = bar.dataset.width;
            gsap.to(bar, { width: `${width}%`, duration: 1, ease: 'power3.out' });
          });
        },
        onLeaveBack: () => {
          document.querySelectorAll('.skill-bar').forEach((bar) => {
            gsap.to(bar, { width: '0%', duration: 0.5 });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="section-padding bg-darker relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="skills-header text-primary font-medium text-sm uppercase tracking-wider mb-2">
            What I Know
          </p>
          <h2 className="skills-header text-3xl md:text-5xl font-display font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="skills-header w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="skills-header text-light/60 max-w-2xl mx-auto">
            I've spent years honing my craft and staying up-to-date with the latest technologies.
            Here's an overview of my technical expertise.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="skills-header flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-10 md:mb-12 px-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25'
                  : 'glass-card text-light/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {skills[activeCategory].map((skill, index) => (
            <SkillCard 
              key={skill.name} 
              skill={skill} 
              delay={index * 50} 
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="skills-header text-light/50 text-sm">
            And always learning more... 🚀
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;

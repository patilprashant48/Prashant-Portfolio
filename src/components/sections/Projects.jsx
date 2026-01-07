import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../../data/projects';

gsap.registerPlugin(ScrollTrigger);

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef();
  const [isHovered, setIsHovered] = useState(false);

  // Project-specific icons and gradients
  const projectVisuals = {
    1: { icon: '💰', gradient: 'from-emerald-600 to-teal-600', emoji: '💳📊' },
    2: { icon: '📈', gradient: 'from-blue-600 to-indigo-600', emoji: '🏢💼' },
    3: { icon: '✅', gradient: 'from-purple-600 to-pink-600', emoji: '📝📋' },
    4: { icon: '🎓', gradient: 'from-orange-600 to-red-600', emoji: '📚🎯' },
    5: { icon: '📖', gradient: 'from-green-600 to-emerald-600', emoji: '☪️✨' },
    6: { icon: '🎫', gradient: 'from-violet-600 to-purple-600', emoji: '💻🎪' },
    7: { icon: '📇', gradient: 'from-cyan-600 to-blue-600', emoji: '👥📱' },
    8: { icon: '🐦', gradient: 'from-yellow-600 to-orange-600', emoji: '🎮🕹️' },
    9: { icon: '🤝', gradient: 'from-rose-600 to-pink-600', emoji: '🐍⚡' },
    10: { icon: '📡', gradient: 'from-sky-600 to-cyan-600', emoji: '🌐🚀' },
    11: { icon: '🌾', gradient: 'from-lime-600 to-green-600', emoji: '🚜🌱' },
    12: { icon: '📱', gradient: 'from-indigo-600 to-violet-600', emoji: '🤖📲' },
  };

  const visual = projectVisuals[project.id] || projectVisuals[1];

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    setIsHovered(false);
  };

  return (
    <div 
      ref={cardRef}
      className="project-card glass-card overflow-hidden transition-all duration-300"
      style={{ transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Project Image */}
      <div className="relative h-40 sm:h-48 overflow-hidden">
        {/* Dynamic gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${visual.gradient} opacity-80`} />
        <div className="absolute inset-0 bg-gradient-to-t from-darker/80 to-transparent" />
        
        {/* Project icon display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <span className="text-6xl drop-shadow-2xl transform transition-transform duration-300 hover:scale-110">
            {visual.icon}
          </span>
          <div className="flex gap-2 text-2xl opacity-70">
            {visual.emoji.split('').map((emoji, i) => (
              <span 
                key={i}
                className="animate-float"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                {emoji}
              </span>
            ))}
          </div>
        </div>

        {/* Overlay on hover */}
        <div className={`absolute inset-0 bg-darker/80 flex items-center justify-center gap-4 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <a 
            href={project.githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/80 transition-colors"
            aria-label="View on GitHub"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
          </a>
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-primary to-secondary rounded-full text-xs font-medium text-white">
            Featured
          </div>
        )}
      </div>

      {/* Project Info */}
      <div className="p-4 sm:p-5 md:p-6">
        <h3 className="text-lg sm:text-xl font-display font-semibold text-white mb-2">
          {project.title}
        </h3>
        <p className="text-light/60 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span 
              key={tech}
              className="px-2 sm:px-3 py-0.5 sm:py-1 bg-white/5 border border-white/10 rounded-full text-[10px] sm:text-xs text-light/70"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-white/5 border border-white/10 rounded-full text-[10px] sm:text-xs text-light/50">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const sectionRef = useRef();
  const [showAll, setShowAll] = useState(false);

  const displayedProjects = showAll ? projects : projects.slice(0, 4);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section header
      gsap.fromTo(
        '.projects-header',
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

      // Animate project cards
      gsap.fromTo(
        '.project-card',
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [showAll]);

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="section-padding bg-dark relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="projects-header text-primary font-medium text-sm uppercase tracking-wider mb-2">
            My Work
          </p>
          <h2 className="projects-header text-3xl md:text-5xl font-display font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="projects-header w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="projects-header text-light/60 max-w-2xl mx-auto">
            Here are some of my recent projects. Each one was crafted with care, 
            focusing on user experience, performance, and clean code.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          {displayedProjects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index}
            />
          ))}
        </div>

        {/* Show More Button */}
        {projects.length > 4 && (
          <div className="text-center mt-8 sm:mt-10 md:mt-12 px-4">
            <button
              onClick={() => setShowAll(!showAll)}
              className="btn-secondary"
            >
              {showAll ? 'Show Less' : `View All Projects (${projects.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;

function HeroSection() {
  const [scrollY, setScrollY] = React.useState(0);
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  
  React.useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  try {
    const parallaxOffset = scrollY * 0.5;
    const mouseParallaxX = (mousePosition.x - window.innerWidth / 2) * 0.02;
    const mouseParallaxY = (mousePosition.y - window.innerHeight / 2) * 0.02;
    
    const particles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 6,
      duration: Math.random() * 4 + 4,
      color: i % 3 === 0 ? '#1E90FF' : i % 3 === 1 ? '#6A5ACD' : '#FFFFFF'
    }));
    
    return (
      <section id="home" className="min-h-screen flex items-center justify-center galaxy-gradient relative overflow-hidden" data-name="hero-section" data-file="components/HeroSection.js">
        {/* Animated particles layer */}
        <div className="absolute inset-0 opacity-40 parallax-layer" style={{transform: `translateY(${parallaxOffset}px)`}}>
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="particle"
              style={{
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                top: `${particle.top}%`,
                left: `${particle.left}%`,
                backgroundColor: particle.color,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`
              }}
            ></div>
          ))}
        </div>
        
        {/* Larger floating orbs */}
        <div className="absolute inset-0 opacity-30">
          <div 
            className="absolute w-64 h-64 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(30,144,255,0.4) 0%, transparent 70%)',
              top: '20%',
              left: '10%',
              transform: `translate(${mouseParallaxX}px, ${mouseParallaxY}px)`,
              transition: 'transform 0.3s ease-out'
            }}
          ></div>
          <div 
            className="absolute w-96 h-96 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(106,90,205,0.3) 0%, transparent 70%)',
              bottom: '15%',
              right: '15%',
              transform: `translate(${-mouseParallaxX}px, ${-mouseParallaxY}px)`,
              transition: 'transform 0.3s ease-out'
            }}
          ></div>
          <div 
            className="absolute w-80 h-80 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(30,144,255,0.25) 0%, transparent 70%)',
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) translate(${mouseParallaxX * 0.5}px, ${mouseParallaxY * 0.5}px)`,
              transition: 'transform 0.3s ease-out'
            }}
          ></div>
        </div>
        
        {/* Content */}
        <div className="text-center z-10 max-w-4xl mx-auto px-4 parallax-layer" style={{transform: `translateY(${parallaxOffset * 0.3}px)`}}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 fade-in">
            <span className="block text-white mb-4" style={{textShadow: 'none'}}>Welcome to my</span>
            <span 
              className="block text-white" 
              style={{
                textShadow: '0 0 30px rgba(255, 255, 255, 0.6), 0 0 60px rgba(30, 144, 255, 0.5), 0 0 90px rgba(10, 31, 68, 0.4)',
                letterSpacing: '0.05em'
              }}
            >
              Portfolio
            </span>
          </h1>
          
          <p className="text-lg mb-10 text-gray-300 max-w-2xl mx-auto fade-in leading-relaxed" style={{
            textShadow: '0 2px 10px rgba(0,0,0,0.5)'
          }}>
            Where I highlight my projects, skills, certificates & badges and experience, targeting roles in Data Analytics, BI, Data Science, and Data Visualization.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in">
            <button 
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 hero-button rounded-lg relative group overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center">
                <div className="icon-briefcase text-xl mr-3"></div>
                View My Work
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent-color)] to-[var(--secondary-color)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 hero-button rounded-lg relative group overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center">
                <div className="icon-send text-xl mr-3"></div>
                Get In Touch
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--secondary-color)] to-[var(--accent-color)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
          
          {/* Scroll indicator */}
          <div className="mt-16 fade-in" style={{animationDelay: '1s'}}>
            <div className="flex flex-col items-center animate-bounce">
              <span className="text-gray-400 text-sm mb-2">Scroll Down</span>
              <div className="icon-chevron-down text-2xl text-[var(--accent-color)]"></div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('HeroSection component error:', error);
    return null;
  }
}

import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Loading from './components/Loading';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import AIAgentShowcase from './components/AIAgentShowcase';
import Contact from './components/Contact';
import { Menu, X, ChevronUp, Download } from 'lucide-react';

function App() {
  const [isLoading, setIsLoading] = useState(true); // Start with true to show loading animation
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const navItems = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'AI Agent', href: '#ai-agent' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToTop = () => {
    console.log('Scrolling to top');
    try {
      // Method 1: Standard smooth scroll
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Method 2: Fallback for older browsers
      if ('scrollBehavior' in document.documentElement.style === false) {
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    } catch (error) {
      console.error('Error scrolling to top:', error);
      // Last resort: instant scroll
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCV = () => {
    // In a real implementation, this would download the actual CV file
    const link = document.createElement('a');
    link.href = '/cv.pdf'; // Placeholder path
    link.download = 'Ankit_Kumar_Rai_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-primary overflow-hidden">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-accent2 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 bg-primary/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold gradient-text"
            >
              Ankit Kumar Rai
            </motion.div>

            {/* Desktop navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-gray-300 hover:text-accent transition-colors font-medium relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
              <motion.button
                onClick={handleDownloadCV}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-accent to-accent2 text-white font-semibold flex items-center gap-2 shadow-xl"
              >
                <Download className="w-4 h-4" />
                Download CV
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg glass"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile menu backdrop and menu */}
          {isMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 z-40 md:hidden"
                onClick={() => setIsMenuOpen(false)}
              />

              {/* Mobile menu */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="md:hidden absolute top-full left-0 right-0 mt-2 p-6 rounded-2xl glass border border-white/10 z-50 bg-primary/95 backdrop-blur-xl"
              >
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="text-gray-300 hover:text-accent py-3 px-4 rounded-lg hover:bg-white/5 transition-colors text-lg font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                  <motion.button
                    onClick={() => {
                      handleDownloadCV();
                      setIsMenuOpen(false);
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-4 py-3 px-5 rounded-full bg-gradient-to-r from-accent to-accent2 text-white font-semibold flex items-center justify-center gap-2 text-lg"
                  >
                    <Download className="w-5 h-5" />
                    Download CV
                  </motion.button>
                </div>
              </motion.div>
            </>
          )}
        </div>
      </nav>

      {/* Main content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <AIAgentShowcase />
        <Contact />
      </main>

      {/* Scroll to top button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-r from-accent to-accent2 flex items-center justify-center shadow-xl z-50 animate-pulse-glow"
        >
          <ChevronUp className="w-6 h-6 text-white" />
        </motion.button>
      )}

      {/* Floating particles background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-accent"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${6 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: 0.3 + Math.random() * 0.4,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

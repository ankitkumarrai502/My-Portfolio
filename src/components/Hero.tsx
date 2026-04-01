import { motion } from 'framer-motion';
import { Download, Rocket, ArrowRight, Code } from 'lucide-react';
import MyImage from '../assets/Images/My Image.png';

const Hero = () => {
    const handleDownloadCV = () => {
        // In a real implementation, this would download the actual CV file
        const link = document.createElement('a');
        link.href = '/cv.pdf'; // Placeholder path
        link.download = 'Ankit_Kumar_Rai_CV.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden section-padding">
            {/* Animated background elements */}
            <div className="absolute inset-0 particle-bg"></div>
            <div className="absolute top-0 left-0 w-full h-full grid-bg opacity-10"></div>

            {/* Floating particles - behind image with lower z-index */}
            {[...Array(20)].map((_, i) => (
                <div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-accent z-0"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animation: `float ${6 + Math.random() * 4}s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 2}s`,
                    }}
                />
            ))}

            <div className="container mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left column - Text content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                            <Code className="w-4 h-4 text-accent" />
                            <span className="text-sm font-mono">QA Automation Engineer</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            Building{' '}
                            <span className="gradient-text">Bug‑Free</span>{' '}
                            Digital Experiences
                            <br />
                            <span className="text-white">with <span className="neon-text">AI</span></span>
                        </h1>

                        <p className="text-xl text-gray-300 mb-8 max-w-2xl">
                            I'm <span className="font-semibold text-accent">Ankit Kumar Rai</span>, a GenAI enthusiast and QA Automation Engineer with 4+ years of experience crafting flawless digital products through automated testing and AI‑driven solutions.
                        </p>

                        <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-12">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn-primary flex items-center gap-2"
                            >
                                Hire Me <ArrowRight className="w-5 h-5" />
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn-secondary flex items-center gap-2"
                            >
                                View Projects
                            </motion.button>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-8">
                            {[
                                { value: '4+', label: 'Years Experience' },
                                { value: '100+', label: 'Projects Tested' },
                                { value: 'AI', label: 'Powered' },
                                { value: '24/7', label: 'QA Support' },
                            ].map((stat, idx) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 * idx }}
                                    className="text-center lg:text-left"
                                >
                                    <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                                    <div className="text-sm text-gray-400">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right column - Empty space for now */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative flex justify-center"
                    >
                        <div className="relative w-full max-w-lg">
                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-accent2/20 blur-3xl rounded-full"></div>

                            {/* Outer container with revolving glow border */}
                            <div className="relative h-[500px] rounded-3xl">
                                {/* Revolving glowing line effect on the border outline */}
                                <div className="absolute inset-0 rounded-3xl overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-full animate-revolve">
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-16 bg-gradient-to-b from-accent via-accent2 to-transparent rounded-full shadow-[0_0_25px_#00d9ff,0_0_50px_#9d00ff]"></div>
                                    </div>
                                    <div className="absolute top-0 left-0 w-full h-full animate-revolve" style={{ animationDelay: '1s' }}>
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-12 bg-gradient-to-b from-accent2 via-accent to-transparent rounded-full shadow-[0_0_20px_#9d00ff,0_0_40px_#00d9ff]"></div>
                                    </div>
                                    <div className="absolute top-0 left-0 w-full h-full animate-revolve" style={{ animationDelay: '2s' }}>
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-accent via-accent2 to-transparent rounded-full shadow-[0_0_15px_#00d9ff,0_0_30px_#9d00ff]"></div>
                                    </div>
                                </div>

                                {/* Image container with glass effect - no border, image fills completely */}
                                <div className="relative h-full rounded-3xl overflow-hidden glass flex items-center justify-center">
                                    <div className="relative w-full h-full">
                                        {/* Glow effect behind image */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-accent2/10 blur-2xl rounded-3xl"></div>

                                        {/* Image fills entire container */}
                                        <motion.div
                                            className="relative w-full h-full overflow-hidden"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ duration: 0.8, delay: 0.3 }}
                                            style={{
                                                boxShadow: `
                                                    0 25px 50px -12px rgba(0, 217, 255, 0.25),
                                                    0 0 60px rgba(157, 0, 255, 0.2),
                                                    inset 0 1px 0 rgba(255, 255, 255, 0.1)
                                                `,
                                            }}
                                        >
                                            <img
                                                src={MyImage}
                                                alt="Ankit Kumar Rai"
                                                className="w-full h-full object-cover"
                                            />

                                            {/* Gradient overlay for better visibility */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

                                            {/* Reflective edge effect */}
                                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>
                                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent2/50 to-transparent"></div>

                                            {/* Corner accents */}
                                            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent/50 rounded-tl-lg"></div>
                                            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent2/50 rounded-tr-lg"></div>
                                            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent/50 rounded-bl-lg"></div>
                                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent2/50 rounded-br-lg"></div>
                                        </motion.div>
                                    </div>
                                </div>
                            </div>

                            {/* Location badge */}
                            <motion.div
                                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-full glass border border-accent/50 text-white font-semibold flex items-center gap-2"
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                            >
                                <span>Bengaluru, India</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 rounded-full border-2 border-accent/50 flex justify-center">
                    <div className="w-1 h-3 rounded-full bg-accent mt-2"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
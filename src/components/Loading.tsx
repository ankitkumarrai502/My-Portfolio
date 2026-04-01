import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Loading = () => {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setIsVisible(false), 500);
                    return 100;
                }
                return prev + 2;
            });
        }, 30);

        return () => clearInterval(interval);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary particle-bg">
            {/* Animated grid background */}
            <div className="absolute inset-0 grid-bg opacity-20"></div>

            {/* Glowing orb */}
            <div className="relative mb-12">
                <div className="w-40 h-40 rounded-full bg-gradient-to-r from-accent to-accent2 animate-pulse-glow"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-primary"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-to-r from-accent to-accent2 animate-spin-slow">
                    <div className="absolute inset-4 rounded-full bg-primary"></div>
                </div>

                {/* Floating particles */}
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-accent"
                        style={{
                            left: `${50 + 40 * Math.cos((i * Math.PI) / 4)}%`,
                            top: `${50 + 40 * Math.sin((i * Math.PI) / 4)}%`,
                        }}
                        animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.2,
                        }}
                    />
                ))}
            </div>

            {/* Loading text */}
            <motion.h1
                className="text-4xl md:text-5xl font-bold gradient-text mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                ANKIT KUMAR RAI
            </motion.h1>
            <p className="text-lg text-gray-300 mb-8">QA Automation Engineer | GenAI Enthusiast</p>

            {/* Progress bar */}
            <div className="w-80 max-w-full h-2 bg-secondary rounded-full overflow-hidden mb-4">
                <motion.div
                    className="h-full bg-gradient-to-r from-accent to-accent2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                />
            </div>
            <p className="text-accent font-mono">{progress}%</p>

            {/* Loading message */}
            <motion.p
                className="mt-8 text-gray-400 text-center max-w-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                Initializing quantum testing environment...
            </motion.p>

            {/* Tech stack icons */}
            <div className="flex gap-6 mt-12">
                {['Python', 'Selenium', 'AI', 'Docker', 'AWS'].map((tech, idx) => (
                    <motion.div
                        key={tech}
                        className="px-4 py-2 glass rounded-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 * idx }}
                    >
                        <span className="text-sm font-mono">{tech}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Loading;
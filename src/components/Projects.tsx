import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState } from 'react';
import { ExternalLink, Code, Cpu, Globe, Bot, BarChart } from 'lucide-react';

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    icon: React.ReactNode;
    gradient: string;
    tilt?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, tags, icon, gradient, tilt = true }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springX = useSpring(x, { stiffness: 150, damping: 20 });
    const springY = useSpring(y, { stiffness: 150, damping: 20 });

    const rotateX = useTransform(springY, [-100, 100], [10, -10]);
    const rotateY = useTransform(springX, [-100, 100], [-10, 10]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!tilt) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        x.set(mouseX);
        y.set(mouseY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            className="relative h-full"
            style={tilt ? { rotateX, rotateY } : {}}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="glass p-8 rounded-3xl border border-white/10 h-full card-hover overflow-hidden">
                {/* Background gradient */}
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full ${gradient} opacity-20 blur-3xl`}></div>

                {/* Icon */}
                <div className="mb-6">
                    <div className={`w-16 h-16 rounded-2xl ${gradient} flex items-center justify-center`}>
                        <div className="text-white">{icon}</div>
                    </div>
                </div>

                <h3 className="text-2xl font-bold mb-4">{title}</h3>
                <p className="text-gray-300 mb-6">{description}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-white/5 text-sm border border-white/10"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex items-center justify-between mt-auto">
                    <button className="text-accent font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                        View Details <ExternalLink className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                        <Code className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const projects = [
        {
            title: 'AI‑Powered API Testing Platform',
            description: 'A comprehensive API testing solution combining manual testing with Postman, automated testing with Python/Selenium, and AI‑driven analysis. Features a custom tool that tests APIs and shares results via AI Agent with detailed analytics.',
            tags: ['Python', 'Postman', 'Selenium', 'FastAPI', 'AI Agent', 'Docker'],
            icon: <Code className="w-8 h-8" />,
            gradient: 'bg-gradient-to-r from-accent to-accent2',
        },
        {
            title: 'Test Automation AI Agent',
            description: 'An intelligent agent that generates structured test cases from prompts or BRD documents, writes modular automation scripts, and provides a dashboard with pass/fail analytics.',
            tags: ['Python', 'OpenAI', 'Selenium', 'FastAPI', 'React'],
            icon: <Bot className="w-8 h-8" />,
            gradient: 'bg-gradient-to-r from-purple-500 to-pink-500',
        },
        {
            title: 'AI‑Driven Website Evaluation',
            description: 'A platform that automatically evaluates website quality, performance, accessibility, and SEO using AI‑powered analysis and generates detailed reports.',
            tags: ['JavaScript', 'Puppeteer', 'Lighthouse', 'ML', 'AWS'],
            icon: <Globe className="w-8 h-8" />,
            gradient: 'bg-gradient-to-r from-green-500 to-teal-500',
        },
        {
            title: 'Performance Testing Suite',
            description: 'A scalable performance testing framework that simulates millions of concurrent users and provides real‑time analytics with AI‑based anomaly detection.',
            tags: ['Locust', 'Grafana', 'Docker', 'Kubernetes', 'Python'],
            icon: <BarChart className="w-8 h-8" />,
            gradient: 'bg-gradient-to-r from-orange-500 to-yellow-500',
        },
        {
            title: 'Self‑Healing Test Framework',
            description: 'An automation framework that uses computer vision and ML to adapt to UI changes, reducing maintenance effort by 70%.',
            tags: ['Computer Vision', 'PyTest', 'Selenium', 'TensorFlow'],
            icon: <Cpu className="w-8 h-8" />,
            gradient: 'bg-gradient-to-r from-blue-500 to-cyan-500',
        },
    ];

    return (
        <section id="projects" className="section-padding relative">
            {/* Background effects */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent2/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Where AI meets quality assurance—transforming testing from a manual process into an intelligent ecosystem.
                    </p>
                </motion.div>

                {/* Projects grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                        >
                            <ProjectCard {...project} />
                        </motion.div>
                    ))}
                </div>

                {/* Project showcase highlight */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-3xl overflow-hidden glass border border-accent/30"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="p-12">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold mb-6">
                                <Bot className="w-4 h-4" />
                                <span>Flagship Project</span>
                            </div>
                            <h3 className="text-3xl font-bold mb-6">Test Automation AI Agent</h3>
                            <p className="text-gray-300 mb-8">
                                This agent acts as a virtual QA manager—it understands requirements, generates test cases, writes automation scripts, executes them, and provides a comprehensive dashboard with insights.
                            </p>
                            <div className="space-y-4">
                                {[
                                    'Generates test cases from natural language prompts',
                                    'Writes modular, maintainable automation scripts',
                                    'Provides real‑time dashboard with pass/fail analytics',
                                    'Integrates with CI/CD pipelines',
                                    'Self‑learning from past test results',
                                ].map((feature, idx) => (
                                    <div key={feature} className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-4 mt-8">
                                <button className="btn-primary">Live Demo</button>
                                <button className="btn-secondary">Case Study</button>
                            </div>
                        </div>
                        <div className="relative min-h-[400px] bg-gradient-to-br from-accent/10 to-accent2/10 flex items-center justify-center p-8">
                            {/* Mock dashboard */}
                            <div className="absolute inset-8 rounded-2xl bg-primary/80 border border-white/10 backdrop-blur-sm"></div>
                            <div className="relative z-10 w-full max-w-md">
                                <div className="h-8 rounded-t-2xl bg-gradient-to-r from-accent to-accent2"></div>
                                <div className="bg-secondary/50 rounded-b-2xl p-6">
                                    <div className="flex justify-between mb-6">
                                        <div>
                                            <div className="text-sm text-gray-400">Tests Executed</div>
                                            <div className="text-2xl font-bold">1,248</div>
                                        </div>
                                        <div>
                                            <div className="text-sm text-gray-400">Success Rate</div>
                                            <div className="text-2xl font-bold text-green-400">98.7%</div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {['Login Flow', 'Checkout Process', 'API Endpoints', 'Performance'].map((test, idx) => (
                                            <div key={test} className="flex items-center justify-between">
                                                <span>{test}</span>
                                                <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-accent to-accent2 rounded-full"
                                                        style={{ width: `${85 + idx * 5}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Call to action */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center"
                >
                    <h3 className="text-3xl font-bold mb-6">Want to see more projects?</h3>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        I have numerous other projects involving AI‑driven testing, automation frameworks, and quality assurance solutions.
                    </p>
                    <button className="btn-primary px-10 py-4 text-lg">
                        View Full Portfolio
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
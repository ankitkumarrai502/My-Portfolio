import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Code, Rocket, Award, Users } from 'lucide-react';

const About = () => {
    const experience = [
        {
            company: 'LearnQuest',
            role: 'QA and Testing Analyst',
            period: 'Aug 2025 – Present',
            description: 'Leading AI‑driven testing initiatives and automation frameworks.',
            icon: <Briefcase className="w-6 h-6" />,
            color: 'from-accent to-accent2',
        },
        {
            company: 'SpurTree Technologies',
            role: 'Quality Assurance Engineer',
            period: 'Aug 2021 – Apr 2025',
            description: 'Built end‑to‑end automation pipelines for enterprise applications.',
            icon: <Code className="w-6 h-6" />,
            color: 'from-purple-500 to-pink-500',
        },
    ];

    const highlights = [
        {
            title: 'AI‑Driven Testing',
            description: 'Built AI agents that generate test cases and automation scripts from BRDs.',
            icon: <Rocket className="w-8 h-8" />,
        },
        {
            title: 'Full‑Stack QA',
            description: 'Experience in performance, security, and accessibility testing.',
            icon: <Award className="w-8 h-8" />,
        },
        {
            title: 'Freelance Leadership',
            description: 'Provide complete QA team support for startups and enterprises.',
            icon: <Users className="w-8 h-8" />,
        },
    ];

    return (
        <section id="about" className="section-padding relative">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-accent/5 to-transparent"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent2/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        I bridge the gap between quality assurance and artificial intelligence, creating self‑healing test ecosystems.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left column - Experience timeline */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <Briefcase className="w-6 h-6 text-accent" />
                            Professional Journey
                        </h3>
                        <div className="space-y-8">
                            {experience.map((exp, idx) => (
                                <motion.div
                                    key={exp.company}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                                    className="relative pl-10"
                                >
                                    {/* Timeline line */}
                                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent to-accent2"></div>
                                    {/* Timeline dot */}
                                    <div className={`absolute left-[-8px] top-6 w-4 h-4 rounded-full bg-gradient-to-r ${exp.color}`}></div>

                                    <div className="glass p-6 rounded-2xl card-hover">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h4 className="text-xl font-bold">{exp.company}</h4>
                                                <p className="text-accent font-semibold">{exp.role}</p>
                                            </div>
                                            <div className="text-sm text-gray-400 bg-secondary px-3 py-1 rounded-full">
                                                {exp.period}
                                            </div>
                                        </div>
                                        <p className="text-gray-300">{exp.description}</p>
                                        <div className="mt-4 flex items-center gap-2">
                                            {exp.icon}
                                            <span className="text-sm text-gray-400">Full‑time</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Personal note */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mt-12 p-6 rounded-2xl border border-accent/30 bg-gradient-to-r from-accent/5 to-transparent"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent to-accent2 flex items-center justify-center">
                                    <GraduationCap className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold">Beyond Testing</h4>
                                    <p className="text-gray-300">Built and sold multiple websites using AI agents</p>
                                </div>
                            </div>
                            <p className="text-gray-300">
                                I'm passionate about creating intelligent systems that not only find bugs but also prevent them. My work combines traditional QA expertise with cutting‑edge AI to deliver unprecedented quality.
                            </p>
                        </motion.div>
                    </div>

                    {/* Right column - Highlights */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8">What Makes My Approach Unique</h3>
                        <div className="space-y-6">
                            {highlights.map((item, idx) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                                    className="glass p-6 rounded-2xl card-hover"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-accent to-accent2 flex items-center justify-center flex-shrink-0">
                                            <div className="text-white">{item.icon}</div>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                                            <p className="text-gray-300">{item.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Skills preview */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-secondary to-primary border border-white/10"
                        >
                            <h4 className="text-2xl font-bold mb-6">Core Philosophy</h4>
                            <p className="text-gray-300 mb-6">
                                I believe quality assurance should be proactive, not reactive. By leveraging AI and automation, we can shift testing left and catch issues before they reach production.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {['AI‑First Testing', 'Automation‑as‑Code', 'Shift‑Left', 'Continuous Quality', 'DevOps Integration'].map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Stats bar */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
                >
                    {[
                        { value: '4+', label: 'Years in QA' },
                        { value: '50+', label: 'Automation Projects' },
                        { value: '100%', label: 'Client Satisfaction' },
                        { value: 'AI', label: 'Powered Solutions' },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="glass p-6 rounded-2xl text-center card-hover"
                        >
                            <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                            <div className="text-gray-400">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default About;
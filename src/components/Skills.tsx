import { motion } from 'framer-motion';
import { Code, Cpu, Database, Cloud, GitBranch, Shield, Zap, Brain } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Automation',
            icon: <Zap className="w-8 h-8" />,
            skills: [
                { name: 'Selenium', level: 95, color: 'from-green-500 to-emerald-500' },
                { name: 'PyTest', level: 90, color: 'from-blue-500 to-cyan-500' },
                { name: 'API Testing', level: 88, color: 'from-purple-500 to-pink-500' },
                { name: 'Postman', level: 85, color: 'from-orange-500 to-yellow-500' },
                { name: 'API Automation (Python)', level: 90, color: 'from-blue-400 to-indigo-500' },
                { name: 'Custom AI Testing Tool', level: 87, color: 'from-purple-400 to-pink-500' },
            ],
        },
        {
            title: 'Programming',
            icon: <Code className="w-8 h-8" />,
            skills: [
                { name: 'Python', level: 92, color: 'from-yellow-500 to-blue-500' },
                { name: 'JavaScript', level: 80, color: 'from-yellow-400 to-yellow-600' },
                { name: 'TypeScript', level: 75, color: 'from-blue-600 to-blue-800' },
                { name: 'Bash/Shell', level: 70, color: 'from-gray-600 to-gray-800' },
            ],
        },
        {
            title: 'DevOps',
            icon: <Cloud className="w-8 h-8" />,
            skills: [
                { name: 'Docker', level: 85, color: 'from-blue-400 to-blue-600' },
                { name: 'AWS', level: 80, color: 'from-orange-500 to-yellow-500' },
                { name: 'Kubernetes', level: 75, color: 'from-blue-500 to-blue-700' },
                { name: 'CI/CD', level: 90, color: 'from-green-500 to-teal-500' },
            ],
        },
        {
            title: 'AI & Tools',
            icon: <Brain className="w-8 h-8" />,
            skills: [
                { name: 'AI Agents', level: 88, color: 'from-purple-500 to-pink-500' },
                { name: 'Git', level: 95, color: 'from-orange-600 to-red-500' },
                { name: 'Performance Testing', level: 82, color: 'from-red-500 to-pink-500' },
                { name: 'Security Testing', level: 78, color: 'from-yellow-500 to-red-500' },
            ],
        },
    ];

    return (
        <section id="skills" className="section-padding relative">
            {/* Background effects */}
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent2/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Technical <span className="gradient-text">Expertise</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        A comprehensive skill set that combines traditional QA with modern AI‑driven automation.
                    </p>
                </motion.div>

                {/* Skill categories grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skillCategories.map((category, catIdx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                            className="glass p-8 rounded-3xl border border-white/10 card-hover"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-accent to-accent2 flex items-center justify-center">
                                    <div className="text-white">{category.icon}</div>
                                </div>
                                <h3 className="text-2xl font-bold">{category.title}</h3>
                            </div>

                            <div className="space-y-6">
                                {category.skills.map((skill, skillIdx) => (
                                    <div key={skill.name}>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-medium">{skill.name}</span>
                                            <span className="text-accent font-bold">{skill.level}%</span>
                                        </div>
                                        <div className="h-3 bg-secondary rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.2 + skillIdx * 0.1 }}
                                                className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* API Testing Pipeline Visualization */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20"
                >
                    <h3 className="text-3xl font-bold text-center mb-10">API Testing Pipeline</h3>
                    <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden glass border border-accent/30">
                        {/* Background grid */}
                        <div className="absolute inset-0 grid-bg opacity-20"></div>

                        {/* Pipeline stages */}
                        <div className="absolute inset-0 flex items-center justify-around px-8">
                            {[
                                {
                                    label: 'API Manual Testing',
                                    icon: '📡',
                                    color: 'bg-blue-500',
                                    tools: 'Postman, Swagger',
                                    description: 'Manual API validation'
                                },
                                {
                                    label: 'Automation',
                                    icon: '🤖',
                                    color: 'bg-green-500',
                                    tools: 'Python, Selenium',
                                    description: 'Automated test scripts'
                                },
                                {
                                    label: 'AI Analysis',
                                    icon: '🧠',
                                    color: 'bg-purple-500',
                                    tools: 'Custom AI Tool',
                                    description: 'AI-driven test generation'
                                },
                                {
                                    label: 'Results & Reports',
                                    icon: '📊',
                                    color: 'bg-accent2',
                                    tools: 'Dashboards, Alerts',
                                    description: 'Comprehensive reporting'
                                },
                            ].map((stage, idx) => (
                                <motion.div
                                    key={stage.label}
                                    className="relative flex flex-col items-center"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                                >
                                    {/* Stage circle */}
                                    <motion.div
                                        className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${stage.color} flex items-center justify-center text-2xl md:text-3xl shadow-xl`}
                                        animate={{
                                            scale: [1, 1.1, 1],
                                            boxShadow: [
                                                `0 0 15px ${stage.color === 'bg-blue-500' ? '#3b82f6' : stage.color === 'bg-green-500' ? '#10b981' : stage.color === 'bg-purple-500' ? '#8b5cf6' : '#9d00ff'}`,
                                                `0 0 25px ${stage.color === 'bg-blue-500' ? '#3b82f6' : stage.color === 'bg-green-500' ? '#10b981' : stage.color === 'bg-purple-500' ? '#8b5cf6' : '#9d00ff'}`,
                                                `0 0 15px ${stage.color === 'bg-blue-500' ? '#3b82f6' : stage.color === 'bg-green-500' ? '#10b981' : stage.color === 'bg-purple-500' ? '#8b5cf6' : '#9d00ff'}`,
                                            ],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            delay: idx * 0.5,
                                        }}
                                    >
                                        {stage.icon}
                                    </motion.div>

                                    {/* Label */}
                                    <div className="mt-4 text-center">
                                        <div className="font-bold text-white text-sm md:text-base">{stage.label}</div>
                                        <div className="text-xs text-gray-300 mt-1">{stage.tools}</div>
                                        <div className="text-xs text-accent mt-1">{stage.description}</div>
                                    </div>

                                    {/* Connecting arrow (except for last stage) */}
                                    {idx < 3 && (
                                        <motion.div
                                            className="absolute top-8 left-full w-16 md:w-24 h-0.5 bg-gradient-to-r from-accent to-accent2"
                                            initial={{ scaleX: 0 }}
                                            whileInView={{ scaleX: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.8, delay: idx * 0.3 + 0.5 }}
                                        >
                                            <div className="absolute right-0 top-1/2 w-3 h-3 border-r-2 border-t-2 border-accent transform -translate-y-1/2 rotate-45"></div>
                                        </motion.div>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {/* Animated data flow */}
                        <div className="absolute inset-0 overflow-hidden">
                            {[...Array(3)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute h-1 w-8 bg-accent rounded-full"
                                    initial={{ x: '-10%', y: '50%' }}
                                    animate={{ x: '110%' }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        delay: i * 0.7,
                                        ease: "linear"
                                    }}
                                    style={{ top: `${40 + i * 10}%` }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <p className="text-center text-gray-300 mt-6 max-w-3xl mx-auto">
                        This pipeline showcases my end‑to‑end API testing approach: from manual validation with Postman,
                        through automation with Python/Selenium, enhanced by AI‑driven analysis, culminating in detailed
                        reports and dashboards.
                    </p>
                </motion.div>

                {/* Skill highlights */}
                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        {
                            title: 'AI‑Driven Automation',
                            description: 'Build self‑healing test scripts that adapt to UI changes.',
                            icon: <Brain className="w-6 h-6" />,
                        },
                        {
                            title: 'Performance at Scale',
                            description: 'Load testing for millions of users with realistic scenarios.',
                            icon: <Cpu className="w-6 h-6" />,
                        },
                        {
                            title: 'Security First',
                            description: 'Proactive security testing integrated into CI/CD pipelines.',
                            icon: <Shield className="w-6 h-6" />,
                        },
                    ].map((highlight, idx) => (
                        <motion.div
                            key={highlight.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.2 }}
                            className="p-6 rounded-2xl bg-gradient-to-br from-secondary to-primary border border-white/10 card-hover"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                                    <div className="text-accent">{highlight.icon}</div>
                                </div>
                                <h4 className="text-xl font-bold">{highlight.title}</h4>
                            </div>
                            <p className="text-gray-300">{highlight.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
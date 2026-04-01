import { motion } from 'framer-motion';
import { Bot, Cpu, Zap, BarChart, Code, Sparkles, Play, Shield } from 'lucide-react';

const AIAgentShowcase = () => {
    const features = [
        {
            title: 'Natural Language Processing',
            description: 'Understands requirements in plain English and converts them into test cases.',
            icon: <Sparkles className="w-6 h-6" />,
        },
        {
            title: 'Automated Script Generation',
            description: 'Generates modular, maintainable automation scripts in Python/JavaScript.',
            icon: <Code className="w-6 h-6" />,
        },
        {
            title: 'Self‑Healing Capabilities',
            description: 'Adapts to UI changes and updates test scripts automatically.',
            icon: <Shield className="w-6 h-6" />,
        },
        {
            title: 'Real‑Time Analytics',
            description: 'Provides dashboards with pass/fail rates, coverage, and insights.',
            icon: <BarChart className="w-6 h-6" />,
        },
    ];

    const workflowSteps = [
        { step: 'Input', description: 'BRD / Prompt', color: 'from-accent to-cyan-500' },
        { step: 'Processing', description: 'AI Analysis', color: 'from-purple-500 to-pink-500' },
        { step: 'Generation', description: 'Test Cases', color: 'from-green-500 to-teal-500' },
        { step: 'Automation', description: 'Scripts', color: 'from-orange-500 to-yellow-500' },
        { step: 'Execution', description: 'Run Tests', color: 'from-red-500 to-pink-500' },
        { step: 'Output', description: 'Dashboard', color: 'from-blue-500 to-indigo-500' },
    ];

    return (
        <section id="ai-agent" className="section-padding relative">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent2/5"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-accent to-transparent"></div>

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/10 text-accent font-semibold mb-6">
                        <Bot className="w-5 h-5" />
                        <span>Flagship Innovation</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Test Automation <span className="gradient-text">AI Agent</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        An intelligent system that acts as your virtual QA manager—transforming how testing is done.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    {/* Left column - Description */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-3xl font-bold mb-6">Revolutionizing QA with AI</h3>
                        <p className="text-gray-300 mb-8">
                            This AI agent eliminates manual test case creation and script writing. It understands business requirements, generates comprehensive test scenarios, writes executable automation scripts, and provides real‑time analytics—all while learning from past executions to improve over time.
                        </p>

                        <div className="space-y-6">
                            {features.map((feature, idx) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="flex items-start gap-4"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-accent to-accent2 flex items-center justify-center flex-shrink-0">
                                        <div className="text-white">{feature.icon}</div>
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                                        <p className="text-gray-300">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-10 flex gap-4">
                            <button className="btn-primary flex items-center gap-2">
                                <Play className="w-5 h-5" />
                                Live Demo
                            </button>
                            <button className="btn-secondary">Technical White Paper</button>
                        </div>
                    </motion.div>

                    {/* Right column - Visualization */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        {/* Central orb */}
                        <div className="relative w-full h-96 flex items-center justify-center">
                            <div className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-accent to-accent2 animate-pulse-glow opacity-20"></div>
                            <div className="absolute w-48 h-48 rounded-full bg-gradient-to-r from-accent to-accent2 animate-pulse-glow opacity-30"></div>
                            <div className="relative z-10 w-32 h-32 rounded-full bg-gradient-to-r from-accent to-accent2 flex items-center justify-center">
                                <Bot className="w-16 h-16 text-white" />
                            </div>

                            {/* Orbiting elements */}
                            {workflowSteps.map((step, idx) => {
                                const angle = (idx * 60) * (Math.PI / 180);
                                const radius = 140;
                                const x = radius * Math.cos(angle);
                                const y = radius * Math.sin(angle);
                                return (
                                    <motion.div
                                        key={step.step}
                                        className={`absolute w-20 h-20 rounded-2xl bg-gradient-to-r ${step.color} flex flex-col items-center justify-center text-white font-bold`}
                                        style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
                                        animate={{
                                            y: [0, -10, 0],
                                            rotate: [0, 5, 0],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            delay: idx * 0.2,
                                        }}
                                    >
                                        <div className="text-xs">{step.step}</div>
                                        <div className="text-[10px] opacity-80">{step.description}</div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Workflow description */}
                        <div className="mt-12 text-center">
                            <h4 className="text-2xl font-bold mb-6">End‑to‑End Workflow</h4>
                            <div className="flex flex-wrap justify-center gap-4">
                                {workflowSteps.map((step) => (
                                    <div key={step.step} className="text-center">
                                        <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center mx-auto mb-2`}>
                                            <Zap className="w-5 h-5 text-white" />
                                        </div>
                                        <div className="font-semibold">{step.step}</div>
                                        <div className="text-sm text-gray-400">{step.description}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Dashboard preview */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-3xl overflow-hidden glass border border-accent/30"
                >
                    <div className="p-8 border-b border-white/10 flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold">AI Agent Dashboard</h3>
                            <p className="text-gray-400">Real‑time monitoring and analytics</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="px-4 py-2 rounded-full bg-green-500/20 text-green-400 font-semibold">
                                <span className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                                    System Active
                                </span>
                            </div>
                            <button className="px-4 py-2 rounded-lg bg-accent/10 text-accent font-semibold">
                                Refresh
                            </button>
                        </div>
                    </div>
                    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { label: 'Tests Executed', value: '12,847', change: '+12%', color: 'text-accent' },
                            { label: 'Success Rate', value: '98.7%', change: '+2.3%', color: 'text-green-400' },
                            { label: 'Bugs Detected', value: '142', change: '-8%', color: 'text-red-400' },
                        ].map((metric) => (
                            <div key={metric.label} className="text-center p-6 rounded-2xl bg-white/5">
                                <div className="text-3xl font-bold mb-2">{metric.value}</div>
                                <div className="text-gray-400 mb-2">{metric.label}</div>
                                <div className={`text-sm ${metric.color}`}>{metric.change} this week</div>
                            </div>
                        ))}
                    </div>
                    <div className="p-8 border-t border-white/10">
                        <div className="flex items-center justify-between mb-6">
                            <h4 className="text-xl font-bold">Recent Test Executions</h4>
                            <button className="text-accent font-semibold">View All</button>
                        </div>
                        <div className="space-y-4">
                            {[
                                { name: 'Login Flow', status: 'passed', time: '2m 34s', progress: 100 },
                                { name: 'Checkout Process', status: 'passed', time: '4m 12s', progress: 100 },
                                { name: 'API Endpoints', status: 'failed', time: '1m 45s', progress: 87 },
                                { name: 'Performance Test', status: 'running', time: '6m 23s', progress: 65 },
                            ].map((test) => (
                                <div key={test.name} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-3 h-3 rounded-full ${test.status === 'passed' ? 'bg-green-500' : test.status === 'failed' ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
                                        <span>{test.name}</span>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <span className="text-gray-400">{test.time}</span>
                                        <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${test.status === 'passed' ? 'bg-green-500' : test.status === 'failed' ? 'bg-red-500' : 'bg-yellow-500'}`}
                                                style={{ width: `${test.progress}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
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
                    <h3 className="text-3xl font-bold mb-6">Want to Integrate This AI Agent?</h3>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        I can customize the AI agent for your specific needs and integrate it into your existing workflow.
                    </p>
                    <button className="btn-primary px-12 py-4 text-lg">
                        Schedule a Technical Demo
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default AIAgentShowcase;
import { motion } from 'framer-motion';
import { Cpu, Bot, Globe, Users, Zap, Shield, BarChart, Code } from 'lucide-react';

const Services = () => {
    const services = [
        {
            title: 'QA Automation',
            description: 'End‑to‑end test automation frameworks using Selenium, PyTest, and custom AI‑driven solutions.',
            icon: <Zap className="w-8 h-8" />,
            features: ['Selenium WebDriver', 'API Testing', 'Mobile Testing', 'CI/CD Integration'],
            gradient: 'from-accent to-cyan-500',
        },
        {
            title: 'AI Bot Development',
            description: 'Intelligent AI agents for test generation, bug detection, and automated quality assurance.',
            icon: <Bot className="w-8 h-8" />,
            features: ['Test Case Generation', 'Self‑Healing Scripts', 'Natural Language Processing', 'Predictive Analytics'],
            gradient: 'from-purple-500 to-pink-500',
        },
        {
            title: 'Website Testing',
            description: 'Comprehensive testing of web applications including performance, security, and accessibility.',
            icon: <Globe className="w-8 h-8" />,
            features: ['Performance Testing', 'Security Audits', 'Cross‑Browser Testing', 'Accessibility Compliance'],
            gradient: 'from-green-500 to-teal-500',
        },
        {
            title: 'Freelance QA Team Support',
            description: 'Complete QA team services for startups and enterprises needing flexible, expert quality assurance.',
            icon: <Users className="w-8 h-8" />,
            features: ['Dedicated QA Engineers', 'Process Setup', 'Training & Mentoring', '24/7 Support'],
            gradient: 'from-orange-500 to-yellow-500',
        },
    ];

    const processSteps = [
        {
            step: '01',
            title: 'Discovery & Analysis',
            description: 'Understand your product, requirements, and quality goals.',
            icon: <Cpu className="w-6 h-6" />,
        },
        {
            step: '02',
            title: 'Strategy & Planning',
            description: 'Design a tailored QA strategy with clear milestones.',
            icon: <Code className="w-6 h-6" />,
        },
        {
            step: '03',
            title: 'Implementation',
            description: 'Build automation frameworks and execute testing.',
            icon: <Zap className="w-6 h-6" />,
        },
        {
            step: '04',
            title: 'Delivery & Support',
            description: 'Provide detailed reports and ongoing maintenance.',
            icon: <Shield className="w-6 h-6" />,
        },
    ];

    return (
        <section id="services" className="section-padding relative">
            {/* Background effects */}
            <div className="absolute top-1/3 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-accent2/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        My <span className="gradient-text">Services</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        From automated testing to AI‑driven quality assurance—I provide comprehensive solutions that ensure your product is flawless.
                    </p>
                </motion.div>

                {/* Services grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {services.map((service, idx) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl blur-xl"
                                style={{ background: `linear-gradient(to right, var(--tw-gradient-stops))` }}
                            ></div>
                            <div className="glass p-8 rounded-3xl border border-white/10 h-full card-hover relative">
                                {/* Icon with gradient */}
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6`}>
                                    <div className="text-white">{service.icon}</div>
                                </div>

                                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                                <p className="text-gray-300 mb-6">{service.description}</p>

                                <div className="space-y-3">
                                    {service.features.map((feature) => (
                                        <div key={feature} className="flex items-center gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                                            <span className="text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Hover effect line */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Process section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h3 className="text-3xl font-bold text-center mb-12">My Quality Assurance Process</h3>
                    <div className="relative">
                        {/* Process line */}
                        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gradient-to-r from-accent via-accent2 to-accent hidden lg:block"></div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {processSteps.map((step, idx) => (
                                <motion.div
                                    key={step.step}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="relative"
                                >
                                    <div className="glass p-8 rounded-3xl text-center card-hover">
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-accent to-accent2 flex items-center justify-center mx-auto mb-6">
                                            <span className="text-2xl font-bold">{step.step}</span>
                                        </div>
                                        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                                            {step.icon}
                                        </div>
                                        <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                                        <p className="text-gray-300">{step.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-3xl overflow-hidden glass border border-accent/30"
                >
                    <div className="p-12 text-center">
                        <h3 className="text-3xl font-bold mb-6">Ready to Elevate Your Product Quality?</h3>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Let's discuss how AI‑driven testing and automation can transform your quality assurance process.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <button className="btn-primary px-10 py-4 text-lg">
                                Schedule a Consultation
                            </button>
                            <button className="btn-secondary px-10 py-4 text-lg">
                                View Case Studies
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
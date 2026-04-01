import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setIsSubmitted(false), 5000);
        }, 1500);
    };

    const contactInfo = [
        {
            icon: <Mail className="w-6 h-6" />,
            title: 'Email',
            value: 'ankit.kumar.rai@example.com',
            action: 'mailto:ankit.kumar.rai@example.com',
        },
        {
            icon: <Phone className="w-6 h-6" />,
            title: 'Phone',
            value: '+91 98765 43210',
            action: 'tel:+919876543210',
        },
        {
            icon: <MapPin className="w-6 h-6" />,
            title: 'Location',
            value: 'Bengaluru, India',
            action: '#',
        },
        {
            icon: <Mail className="w-6 h-6" />,
            title: 'LinkedIn',
            value: 'linkedin.com/in/ankitkumarrai',
            action: 'https://linkedin.com/in/ankitkumarrai',
        },
    ];

    return (
        <section id="contact" className="section-padding relative">
            {/* Background effects */}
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
                        Let's <span className="gradient-text">Connect</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Have a project in mind? Need QA expertise? Let's discuss how we can build something amazing together.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left column - Contact info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl font-bold">Get in Touch</h3>
                        <p className="text-gray-300">
                            I'm always open to discussing new opportunities, AI‑driven testing projects, or quality assurance challenges.
                        </p>

                        <div className="space-y-6">
                            {contactInfo.map((info, idx) => (
                                <motion.a
                                    key={info.title}
                                    href={info.action}
                                    target={info.action.startsWith('http') ? '_blank' : '_self'}
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="flex items-start gap-4 p-4 rounded-2xl glass border border-white/10 card-hover"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-accent to-accent2 flex items-center justify-center flex-shrink-0">
                                        <div className="text-white">{info.icon}</div>
                                    </div>
                                    <div>
                                        <h4 className="font-bold mb-1">{info.title}</h4>
                                        <p className="text-gray-300">{info.value}</p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>

                        {/* Availability */}
                        <div className="p-6 rounded-2xl bg-gradient-to-r from-accent/5 to-transparent border border-accent/30">
                            <h4 className="font-bold mb-2">Current Availability</h4>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <span className="text-green-400 font-semibold">Available for new projects</span>
                            </div>
                            <p className="text-sm text-gray-400 mt-2">Response time: within 24 hours</p>
                        </div>
                    </motion.div>

                    {/* Right column - Contact form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2"
                    >
                        <div className="glass p-8 rounded-3xl border border-white/10">
                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <CheckCircle className="w-20 h-20 text-accent mx-auto mb-6" />
                                    <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                                    <p className="text-xl text-gray-300 mb-8">
                                        Thank you for reaching out. I'll get back to you within 24 hours.
                                    </p>
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="btn-secondary"
                                    >
                                        Send Another Message
                                    </button>
                                </motion.div>
                            ) : (
                                <>
                                    <h3 className="text-2xl font-bold mb-8">Send a Message</h3>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium mb-2">Your Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors"
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-2">Email Address</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors"
                                                    placeholder="john@example.com"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Subject</label>
                                            <input
                                                type="text"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors"
                                                placeholder="Project Inquiry"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Message</label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                rows={6}
                                                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors resize-none"
                                                placeholder="Tell me about your project..."
                                            />
                                        </div>
                                        <motion.button
                                            type="submit"
                                            disabled={isSubmitting}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-lg"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-5 h-5" />
                                                    Send Message
                                                </>
                                            )}
                                        </motion.button>
                                    </form>
                                </>
                            )}
                        </div>

                        {/* Additional info */}
                        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    title: 'Freelance Projects',
                                    description: 'Available for short‑term and long‑term QA engagements.',
                                },
                                {
                                    title: 'Consultation',
                                    description: 'One‑on‑one sessions to improve your QA processes.',
                                },
                                {
                                    title: 'Team Training',
                                    description: 'Train your team on AI‑driven testing and automation.',
                                },
                            ].map((item, idx) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="p-6 rounded-2xl bg-white/5 border border-white/10"
                                >
                                    <h4 className="font-bold mb-2">{item.title}</h4>
                                    <p className="text-sm text-gray-300">{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 pt-8 border-t border-white/10 text-center"
                >
                    <p className="text-gray-400">
                        © {new Date().getFullYear()} Ankit Kumar Rai. All rights reserved.
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                        Built with React, Three.js, and AI‑powered creativity.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
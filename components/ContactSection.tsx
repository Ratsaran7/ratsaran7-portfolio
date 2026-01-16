import React from 'react';
import Section from './Section';
import { FaLinkedin, FaGithub, FaEnvelope, FaFileDownload, FaPaperPlane, FaPhone } from 'react-icons/fa';

const ContactSection = () => {
    return (
        <Section id="contact" title="Contact" subtitle="Get In Touch" className="bg-background">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Details */}
                <div className="space-y-8">
                    <h3 className="text-2xl font-bold text-foreground">Contact Information</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi,
                        I'll try my best to get back to you!
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 group">
                            <div className="p-3 bg-accent/10 rounded-full text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                <FaEnvelope size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Email</p>
                                <a href="mailto:ratsaran.t@gmail.com" className="text-lg font-medium hover:text-accent transition-colors">ratsaran.t@gmail.com</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group">
                            <div className="p-3 bg-accent/10 rounded-full text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                <FaPhone size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Phone</p>
                                <a href="tel:0959855645" className="text-lg font-medium hover:text-accent transition-colors">+6695-985-5645</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group">
                            <div className="p-3 bg-accent/10 rounded-full text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                <FaLinkedin size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">LinkedIn</p>
                                <a href="https://www.linkedin.com/in/ratsaran-thanachatworakul" target="_blank" rel="noopener noreferrer" className="text-lg font-medium hover:text-accent transition-colors">Ratsaran Thanachatworakul</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group">
                            <div className="p-3 bg-accent/10 rounded-full text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                <FaGithub size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Github</p>
                                <a href="https://github.com/Ratsaran7" target="_blank" rel="noopener noreferrer" className="text-lg font-medium hover:text-accent transition-colors">Ratsaran7</a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col justify-center space-y-6">
                    <div className="bg-card-bg p-8 rounded-xl border border-border-color shadow-sm text-center">
                        <h3 className="text-xl font-bold mb-6">Let's Connect!</h3>
                        <div className="flex flex-col gap-4">
                            <a
                                href="mailto:ratsaran.t@gmail.com"
                                className="flex items-center justify-center gap-2 w-full bg-accent text-white dark:text-black font-bold py-3 px-6 rounded-lg hover:bg-accent/90 transition-all hover:-translate-y-1 shadow-md hover:shadow-lg"
                            >
                                <FaPaperPlane /> Send Message
                            </a>

                            <a
                                href="/Ratsaran resume.pdf"
                                download
                                className="flex items-center justify-center gap-2 w-full bg-white dark:bg-gray-800 text-gray-800 dark:text-white border-2 border-gray-200 dark:border-gray-700 font-bold py-3 px-6 rounded-lg hover:border-accent hover:text-accent dark:hover:text-accent transition-all hover:-translate-y-1"
                            >
                                <FaFileDownload /> Download Resume
                            </a>

                            <a
                                href="https://www.linkedin.com/in/ratsaran-thanachatworakul"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full bg-[#0077b5] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#006097] transition-all hover:-translate-y-1 shadow-md hover:shadow-lg"
                            >
                                <FaLinkedin /> LinkedIn Profile
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default ContactSection;

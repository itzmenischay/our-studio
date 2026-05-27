import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GradientText from '../components/GradientText';
import { InstagramIcon, TwitterXIcon, FacebookIcon, WhatsAppIcon } from '../components/Icons';
import { pageTransition } from '../utils/animations';

const Contact = () => {
    const services = [
        "Wedding",
        "Pre-Wedding",
        "Rice Ceremony",
        "Birthday",
        "Anniversary",
        "Corporate Events",
        "Acting/Modelling Portfolio",
        "Products Advertisements",
        "Business Advertisements",
        "Portrait Photography"
    ];

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        whatsapp: '',
        service: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSend = (e) => {
        e.preventDefault();

        // --- ADDED VALIDATION START ---
        // Manually trigger the browser's validation check based on 'required' attributes
        if (!e.target.reportValidity()) {
            // If the form is invalid, reportValidity() shows the browser's
            // native error messages. We then stop the function.
            return;
        }
        // --- ADDED VALIDATION END ---

        const { name, email, phone, whatsapp, service, message } = formData;

        // Structured WhatsApp message
        const text = `
*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone}
*WhatsApp:* ${whatsapp}
*Service:* ${service}
*Message:* ${message}
        `.trim();

        const phoneNumber = '918240899917'; // your WhatsApp number with country code
        const encodedMessage = encodeURIComponent(text);
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        window.open(whatsappURL, '_blank');
    };

    return (
        <motion.div {...pageTransition}>
            <div className="relative min-h-screen w-full flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden">
                
                {/* Background Image Layer */}
                <div 
                    className="absolute inset-0 bg-center bg-cover bg-no-repeat z-0"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1534536281715-e28d76689b4d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=100')",
                    }}
                ></div>

                {/* Black Overlay */}
                <div className="absolute inset-0 bg-black/70 z-10"></div>

                {/* Main Content */}
                <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 w-full z-20">
                    <div className="text-center mb-16 text-white">
                        <h1 className="text-5xl md:text-7xl font-serif font-bold">
                            Get In <GradientText>Touch</GradientText>
                        </h1>
                        <p className="mt-4 text-lg text-white/80">Have a project in mind? We'd love to hear from you.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        
                        {/* Left Box: Form */}
                        <motion.div 
                            className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                        >
                            <h2 className="text-3xl font-bold text-white mb-6">Send us a Message</h2>
                            <form className="space-y-4" onSubmit={handleSend} noValidate>
                                <input 
                                    type="text" 
                                    name="name"
                                    placeholder="Your Name" 
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-white/10 text-white placeholder-white/70 p-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-purple-500 focus:outline-none" 
                                />
                                <input 
                                    type="email" 
                                    name="email"
                                    placeholder="Your Email" 
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-white/10 text-white placeholder-white/70 p-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-purple-500 focus:outline-none" 
                                />
                                <input 
                                    type="tel" 
                                    name="phone"
                                    placeholder="Phone Number" 
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-white/10 text-white placeholder-white/70 p-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-purple-500 focus:outline-none" 
                                />
                                <input 
                                    type="tel" 
                                    name="whatsapp"
                                    placeholder="WhatsApp Number" 
                                    value={formData.whatsapp}
                                    onChange={handleChange}
                                    className="w-full bg-white/10 text-white placeholder-white/70 p-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-purple-500 focus:outline-none" 
                                />
                                
                                <select 
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    className="w-full bg-white/10 text-white placeholder-white/70 p-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-purple-500 focus:outline-none appearance-none" 
                                    required
                                >
                                    <option value="" disabled>Select a Service</option>
                                    {services.map(service => (
                                        <option key={service} value={service} className="bg-gray-800 text-white">
                                            {service}
                                        </option>
                                    ))}
                                </select>

                                <textarea 
                                    name="message"
                                    placeholder="Your Message" 
                                    rows="5" 
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-white/10 text-white placeholder-white/70 p-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                ></textarea>
                                
                                <motion.button 
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold p-3 rounded-lg cursor-pointer"
                                    whileHover={{ scale: 1.02, boxShadow: "0px 0px 8px #C084FC" }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Send Message
                                </motion.button>
                            </form>
                        </motion.div>
                        
                        {/* Right Box: Contact Info */}
                        <motion.div 
                            className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 text-white"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                        >
                            <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                            <div className="space-y-4 text-lg">
                                <p><strong>Email:</strong> contact@ourstudio.com</p>
                                <p><strong>Phone:</strong> +91 98765 43210</p>
                                <p><strong>Address:</strong> 123 Creative Lane, Art City, 10001</p>
                            </div>
                            <div className="mt-8 border-t border-white/20 pt-6">
                                <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                                <div className="flex space-x-4">
                                    <a href="#" className="hover:text-pink-500 transition-colors"><InstagramIcon /></a>
                                    <a href="#" className="hover:text-pink-500 transition-colors"><TwitterXIcon /></a>
                                    <a href="#" className="hover:text-pink-500 transition-colors"><FacebookIcon /></a>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* WhatsApp CTA Button wrapped in motion.div */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                        className="mt-16 flex justify-center"
                    >
                        <motion.a
                            href="https://wa.me/918240899917"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 bg-green-500 text-white font-bold px-8 py-4 rounded-full max-w-xs"
                            whileHover={{ scale: 1.05, boxShadow: "0px 0px 12px #22c55e" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <WhatsAppIcon />
                            Chat with us on WhatsApp
                        </motion.a>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}

export default Contact;
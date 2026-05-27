import React from 'react'
import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import GradientText from '../components/GradientText';
import { pageTransition } from '../utils/animations';


const Estimate = () => {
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
        serviceType: '', 
        eventDate: '',
        venue: '',
        transportAvailable: 'No', 
        droneRequired: 'No',     
        email: '',
        contact: '',
        details: '',
        // Separate day, month, year for dropdowns
        day: '',
        month: '',
        year: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleDateChange = (part, value) => {
        setFormData(prev => {
            const newState = { ...prev, [part]: value };
            const { day, month, year } = newState;
            if (day && month && year) {
                newState.eventDate = `${year}-${month}-${day}`;
                if (errors.eventDate) {
                    setErrors(e => ({ ...e, eventDate: null }));
                }
            } else {
                newState.eventDate = '';
            }
            return newState;
        });
    };
    
    const validateForm = () => {
        const newErrors = {};
        if (!formData.serviceType) newErrors.serviceType = 'Please select a service.';
        if (!formData.eventDate) newErrors.eventDate = 'A complete event date is required.';
        if (!formData.email) newErrors.email = 'Email is required.';
        if (!formData.contact) newErrors.contact = 'Contact number is required.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const handleSend = () => {
        if (!validateForm()) return;

        const companyNumber = '918240899917';
        const { serviceType, eventDate, venue, transportAvailable, droneRequired, email, contact, details } = formData;
        
        // --- MODIFICATION: Reformat the date from yyyy-mm-dd to dd-mm-yyyy ---
        const formattedDate = eventDate.split('-').reverse().join('-');

        const message = `
Hello Our Studio,

I would like to get an estimate for a service.
-----------------------------------
*Service Required:* ${serviceType}
*Event Date:* ${formattedDate}
*Place/Venue:* ${venue || 'Not specified'}
*Email:* ${email}
*Contact No:* ${contact}
*Ola/Uber Available:* ${transportAvailable}
*Drone Required:* ${droneRequired}
-----------------------------------
*Other Relevant Details:*
${details || 'None'}
        `.trim();

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${companyNumber}&text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    };
    
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });
    const bgY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);


    return (
        <motion.div {...pageTransition} ref={containerRef} className="relative min-h-screen overflow-hidden">
            <motion.div 
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{ 
                    backgroundImage: "url('https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')",
                    y: bgY
                }}
            />
            <div className="absolute inset-0 bg-black/70 z-0"></div>
            <div className="relative z-10 flex items-center justify-center min-h-screen py-20 md:py-24">
                <motion.div 
                    className="bg-white/10 backdrop-blur-lg p-8 md:p-12 rounded-2xl border border-white/20 max-w-2xl w-full mx-4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    <h1 className="text-3xl md:text-5xl font-serif font-bold text-white text-center">Estimate <GradientText>Your Event</GradientText></h1>
                    <p className="text-white/80 text-center mt-2 mb-6 md:mb-8">Fill out the details below to help us understand your needs.</p>
                    
                    <div className="space-y-6">
                        <div>
                            <label className="block text-white/80 mb-2">Select Service</label>
                            <div className="relative">
                                <select 
                                    name="serviceType" 
                                    value={formData.serviceType} 
                                    onChange={handleChange} 
                                    required
                                    className={`w-full appearance-none bg-white/10 text-white p-3 pr-12 rounded-lg border ${errors.serviceType ? 'border-red-500' : 'border-white/20'} focus:ring-2 focus:ring-purple-500 focus:outline-none`}
                                >
                                    <option value="" disabled>Select a Service...</option>
                                    {services.map(service => (
                                        <option key={service} value={service} className="bg-gray-800 text-white">{service}</option>
                                    ))}
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white">
                                    <svg className="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                                </div>
                            </div>
                            {errors.serviceType && <p className="text-red-400 text-sm mt-1">{errors.serviceType}</p>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-white/80 mb-2">Event Date</label>
                                <div className="grid grid-cols-3 gap-2">
                                    <select
                                    value={formData.day}
                                    onChange={(e) => handleDateChange('day', e.target.value)}
                                    className={`w-full appearance-none bg-white/10 text-white p-3 pr-10 rounded-lg border ${errors.eventDate ? 'border-red-500' : 'border-white/20'} focus:ring-2 focus:ring-purple-500 focus:outline-none`}
                                    >
                                    <option value="" disabled>Day</option>
                                    {[...Array(31)].map((_, i) => (
                                        <option key={i + 1} value={String(i + 1).padStart(2, '0')} className="bg-gray-800 overflow-y-auto">
                                        {i + 1}
                                        </option>
                                    ))}
                                    </select>

                                    <select
                                    value={formData.month}
                                    onChange={(e) => handleDateChange('month', e.target.value)}
                                    className={`w-full appearance-none bg-white/10 text-white p-3 pr-10 rounded-lg border ${errors.eventDate ? 'border-red-500' : 'border-white/20'} focus:ring-2 focus:ring-purple-500 focus:outline-none`}
                                    >
                                    <option value="" disabled>Month</option>
                                    {[
                                        { name: 'Jan', value: '01' }, { name: 'Feb', value: '02' },
                                        { name: 'Mar', value: '03' }, { name: 'Apr', value: '04' },
                                        { name: 'May', value: '05' }, { name: 'Jun', value: '06' },
                                        { name: 'Jul', value: '07' }, { name: 'Aug', value: '08' },
                                        { name: 'Sep', value: '09' }, { name: 'Oct', value: '10' },
                                        { name: 'Nov', value: '11' }, { name: 'Dec', value: '12' }
                                    ].map(m => (
                                        <option key={m.value} value={m.value} className="bg-gray-800 text-white">{m.name}</option>
                                    ))}
                                    </select>

                                    <select
                                    value={formData.year}
                                    onChange={(e) => handleDateChange('year', e.target.value)}
                                    className={`w-full appearance-none bg-white/10 text-white p-3 pr-10 rounded-lg border ${errors.eventDate ? 'border-red-500' : 'border-white/20'} focus:ring-2 focus:ring-purple-500 focus:outline-none`}
                                    >
                                    <option value="" disabled>Year</option>
                                    {Array.from({ length: 6 }, (_, i) => new Date().getFullYear() + i).map(year => (
                                        <option key={year} value={year} className="bg-gray-800 text-white">{year}</option>
                                    ))}
                                    </select>
                                </div>
                                {errors.eventDate && <p className="text-red-400 text-sm mt-1">{errors.eventDate}</p>}
                                </div>

                            <div>
                               <label className="block text-white/80 mb-2">Place / Venue</label>
                               <input type="text" name="venue" placeholder="e.g., City Hall, Park Plaza" value={formData.venue} onChange={handleChange} className="w-full bg-white/10 text-white p-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-purple-500 focus:outline-none" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-white/80 mb-2">Email ID</label>
                                <input type="email" name="email" required placeholder="you@example.com" value={formData.email} onChange={handleChange} className={`w-full bg-white/10 text-white p-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-white/20'} focus:ring-2 focus:ring-purple-500 focus:outline-none`} />
                                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                            </div>
                            <div>
                                <label className="block text-white/80 mb-2">Contact No.</label>
                                <input type="tel" name="contact" required placeholder="+91 12345 67890" value={formData.contact} onChange={handleChange} className={`w-full bg-white/10 text-white p-3 rounded-lg border ${errors.contact ? 'border-red-500' : 'border-white/20'} focus:ring-2 focus:ring-purple-500 focus:outline-none`} />
                                {errors.contact && <p className="text-red-400 text-sm mt-1">{errors.contact}</p>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white">
                             <div>
                                <label className="block text-white/80 mb-2">Ola/Uber Available?</label>
                                <div className="flex gap-x-6 mt-3">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="transportAvailable" value="Yes" checked={formData.transportAvailable === 'Yes'} onChange={handleChange} className="accent-purple-500" />
                                        <span>Yes</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="transportAvailable" value="No" checked={formData.transportAvailable === 'No'} onChange={handleChange} className="accent-purple-500" />
                                        <span>No</span>
                                    </label>
                                </div>
                            </div>
                             <div>
                                <label className="block text-white/80 mb-2">Drone Required?</label>
                                <div className="flex gap-x-6 mt-3">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="droneRequired" value="Yes" checked={formData.droneRequired === 'Yes'} onChange={handleChange} className="accent-purple-500" />
                                        <span>Yes</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="droneRequired" value="No" checked={formData.droneRequired === 'No'} onChange={handleChange} className="accent-purple-500" />
                                        <span>No</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                        
                         <div>
                            <label className="block text-white/80 mb-2">Other Relevant Details</label>
                            <textarea name="details" value={formData.details} onChange={handleChange} placeholder="Tell us more about your event, the schedule, number of guests, specific requirements, etc." rows="5" className="w-full bg-white/10 text-white p-3 rounded-lg border border-white/20 focus:ring-2 focus:ring-purple-500 focus:outline-none"></textarea>
                        </div>
                        
                        <motion.button 
                            onClick={handleSend}
                            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-base md:text-lg p-4 rounded-lg cursor-pointer"
                            whileHover={{ scale: 1.02, boxShadow: "0px 0px 8px #C084FC" }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Send via WhatsApp
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Estimate;
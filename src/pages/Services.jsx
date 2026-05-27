import React from 'react';
import { motion } from 'framer-motion';

// Component Imports
import GradientText from '../components/GradientText';

// Data and Animation Imports
import { servicesData } from '../data/database';
import { pageTransition, containerVariants, itemVariants } from '../utils/animations';

const Services = () => (
    <motion.div {...pageTransition} className="pt-24 md:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-32">
            <motion.div 
                className="text-center mb-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-5xl md:text-7xl font-serif font-bold text-white">Our <GradientText>Services</GradientText></h1>
                <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-white/70">
                    We offer a comprehensive suite of visual services designed to meet a wide range of creative and commercial needs.
                </p>
            </motion.div>

            <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 gap-12"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {servicesData.map((service, index) => (
                    <motion.div 
                        key={service.id}
                        className="flex flex-col md:flex-row items-center md:items-start gap-8"
                        variants={itemVariants}
                    >
                       <div className={`w-full md:w-1/2 overflow-hidden rounded-lg ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                            <img 
                                src={service.img} 
                                alt={service.title} 
                                className="w-full h-80 object-cover" 
                            />
                       </div>
                        <div className="w-full md:w-1/2">
                            <h2 className="text-3xl font-bold font-serif text-white md:pt-8">{service.title}</h2>
                            <p className="text-white/70 mt-4">{service.description} 
                            </p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    </motion.div>
);

export default Services;
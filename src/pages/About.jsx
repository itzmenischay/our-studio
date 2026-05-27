import React from 'react';
import { motion } from 'framer-motion';

// Components Imports
import GradientText from '../components/GradientText';

// Data Imports
import { aboutImages } from '../data/database';

// Utility Imports
import { containerVariants, itemVariants, pageTransition } from '../utils/animations';


const About = () => (
    <motion.div {...pageTransition} className="pt-24 md:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-5xl md:text-7xl font-serif font-bold text-white">We Believe in <GradientText>Visual Storytelling</GradientText></h1>
                <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-white/70">
                    Our Studio was born from a shared passion for capturing the fleeting, beautiful moments of life. We are a team of dedicated artists who see the world through a lens of creativity, emotion, and technical excellence.
                </p>
            </motion.div>
            
            <div className="my-16 md:my-24">
                 <motion.div 
                     className="grid grid-cols-12 gap-4 md:gap-6"
                     variants={containerVariants}
                     initial="hidden"
                     animate="visible"
                 >
                     {aboutImages.map((item) => (
                          <motion.div key={item.id} className={`${item.span} h-64 md:h-auto`} variants={itemVariants}>
                              <img 
                                src={item.img} 
                                alt={`About us image ${item.id}`} 
                                className="w-full h-full object-cover rounded-xl" // <-- Added rounded-xl here
                              />
                          </motion.div>
                     ))}
                 </motion.div>
            </div>
            
            <div className="max-w-4xl mx-auto text-center pb-20 md:pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">Our <GradientText>Philosophy</GradientText></h2>
                    <p className="mt-6 text-base md:text-lg text-white/70">
                        We don't just take pictures or record videos; we craft narratives. Our approach is collaborative and personal. We take the time to understand your story, your vision, and your style. This allows us to create authentic, moving visuals that are not just seen, but felt. We combine state-of-the-art equipment with an artist's eye to produce work that is both technically flawless and emotionally resonant.
                    </p>
                </motion.div>
            </div>
        </div>
    </motion.div>
);

export default About;
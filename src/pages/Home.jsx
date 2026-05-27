import React from 'react';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// Component Imports
import GradientText from '../components/GradientText';

// Image Imports
import heroBgImage from '../assets/retro-cam-blackbg2.jpg';

// Icon Imports
import { ArrowRight, ChevronLeft, ChevronRight, MouseScrollIcon } from '../components/Icons';

// Data Imports for other sections
import { ourWorksData, ourServicesData, testimonialsData } from '../data/database';

// Utility Imports
import { containerVariants, itemVariants, pageTransition } from '../utils/animations';


const Home = () => {
    const navigate = useNavigate();
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ['start start', 'end end']
    });

    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
    
    const testimonialsRef = useRef(null);
    const scrollTestimonials = (direction) => {
        if (testimonialsRef.current) {
            const scrollAmount = testimonialsRef.current.offsetWidth * 0.8;
            testimonialsRef.current.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <motion.div 
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            {/* Hero Section */}
            <div ref={containerRef} className="h-[200vh] relative">
                <div className="sticky top-0 h-screen overflow-hidden">
                    <motion.div
                    className="absolute inset-0 bg-cover bg-center md-h-[100vh]"
                    style={{
                        backgroundImage: `url(${heroBgImage})`,
                        scale
                    }}
                    />
                    <div className="absolute inset-0 bg-black/60"></div>
                    <div className="relative h-full flex items-center justify-center text-center text-white p-4">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
                        >
                            
                            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold font-serif leading-tight">
                                <span className="whitespace-nowrap">Capturing Moments,</span>
                                <br/>
                                <GradientText>Creating Memories.</GradientText>
                            </h1>
                            <p className="mt-6 text-base md:text-xl max-w-2xl mx-auto text-white/80">
                                We are a creative collective of photographers and videographers passionate about telling stories through stunning visuals.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1, y: [0, 10, 0] }} // Bounce animation
                            transition={{ 
                                opacity: { duration: 0.8, delay: 1.5 },
                                y: { 
                                    duration: 1.5, 
                                    repeat: Infinity, 
                                    repeatType: "loop", 
                                    ease: "easeInOut",
                                    delay: 1.5
                                } 
                            }}
                            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white"
                        >
                            <MouseScrollIcon />
                        </motion.div>
                    </div>
                </div>
            </div>
            
            {/* Our Works Section */}
            <section className="py-20 md:py-32 bg-black text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInVİew={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-center">Our <GradientText>Works</GradientText></h2>
                        <p className="text-center mt-4 max-w-2xl mx-auto text-white/70">A glimpse into the stories we've had the honor to tell. Each project is a unique journey.</p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 mt-16"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {ourWorksData.map((item) => (
                            <motion.div 
                                key={item.id} 
                                className="group relative overflow-hidden rounded-lg shadow-lg"
                                variants={itemVariants}
                            >
                                <img src={item.img} alt={item.title} className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-110"/>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-6">
                                    <h3 className="text-xl font-bold text-white font-serif">{item.title}</h3>
                                    <p className="text-white/80">{item.category}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div 
                        className="text-center mt-12"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                    >
                        <motion.button
                            onClick={() => navigate('/portfolio')}
                            className="bg-transparent border-2 border-purple-500 text-purple-400 font-semibold px-8 py-3 rounded-lg flex items-center gap-2 mx-auto cursor-pointer"
                            whileHover={{ scale: 1.05, backgroundColor: '#8B5CF6', color: '#FFFFFF', boxShadow: "0px 0px 8px #8B5CF6" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Explore More Works <ArrowRight />
                        </motion.button>
                    </motion.div>
                </div>
            </section>
            
            {/* Our Services Section */}
            <section className="py-20 md:py-32 bg-gray-900/50 text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-center">Our <GradientText>Services</GradientText></h2>
                        <p className="text-center mt-4 max-w-2xl mx-auto text-white/70">From intimate portraits to grand celebrations, we offer a range of services tailored to your vision.</p>
                    </motion.div>
                    <motion.div 
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {ourServicesData.map((service) => (
                            <motion.div key={service.id} className="group" variants={itemVariants}>
                                <div className="overflow-hidden rounded-lg">
                                    <img src={service.img} alt={service.title} className="w-full h-60 object-cover transform transition-transform duration-500 group-hover:scale-110"/>
                                </div>
                                <h3 className="text-xl font-bold mt-4 font-serif">{service.title}</h3>
                                <p className="text-white/70 mt-2">{service.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
            
            {/* Testimonials Section */}
            <section className="py-20 md:py-32 bg-black text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-center">Discover What Our <GradientText>Clients Say</GradientText></h2>
                    </motion.div>
                    <div className="relative mt-16">
                        {/* --- MODIFIED: Changed overflow-x-hidden to overflow-x-auto for swiping --- */}
                        <div ref={testimonialsRef} className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide space-x-8 pb-4">
                            {testimonialsData.map(t => (
                                <div key={t.id} className="flex-shrink-0 w-80 snap-center">
                                    <div className="bg-gray-900/60 p-8 rounded-lg h-full flex flex-col justify-between border border-white/10">
                                        <p className="text-white/80">"{t.feedback}"</p>
                                        <div className="flex items-center mt-6">
                                            <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-purple-400" />
                                            <div className="ml-4">
                                                <h4 className="font-bold">{t.name}</h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {/* --- MODIFIED: Hide buttons on mobile (hidden), show on medium screens and up (md:flex) --- */}
                        <div className="hidden md:flex justify-center gap-4 mt-8">
                            <motion.button
                                whileTap={{ scale: 0.85 }}
                                onClick={() => scrollTestimonials(-1)} 
                                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"><ChevronLeft />
                            </motion.button>
                            <motion.button
                                whileTap={{ scale: 0.85 }}
                                onClick={() => scrollTestimonials(1)} 
                                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"><ChevronRight />
                            </motion.button>
                        </div>
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

export default Home;
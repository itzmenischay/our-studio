import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Components Import
import GradientText from '../components/GradientText';

// Data Imports
import { portfolioData } from '../data/database';

// Utility Imports
import { pageTransition, containerVariants, itemVariants } from '../utils/animations';

// Icon Imports
import { ChevronLeft, ChevronRight, XIcon } from '../components/Icons';


const Portfolio = () => {
    const [selectedId, setSelectedId] = useState(null);

    const selectedItem = selectedId ? portfolioData.find(item => item.id === selectedId) : null;
    const currentIndex = selectedItem ? portfolioData.findIndex(item => item.id === selectedId) : -1;

    const handleNext = () => {
        if (currentIndex < portfolioData.length - 1) {
            setSelectedId(portfolioData[currentIndex + 1].id);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setSelectedId(portfolioData[currentIndex - 1].id);
        }
    };

    // Define a threshold for the swipe gesture
    const swipeThreshold = 50;

    const onDragEnd = (event, { offset, velocity }) => {
        const swipe = Math.abs(offset.x);

        if (swipe > swipeThreshold) {
            if (offset.x < 0) {
                // Swiped left
                handleNext();
            } else {
                // Swiped right
                handlePrev();
            }
        }
    };

    return (
        <>
            <motion.div 
                variants={pageTransition}
                initial="initial"
                animate="animate"
                exit="exit"
                className="pt-24 md:pt-32"
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-32">
                    <motion.div 
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white">Our <GradientText>Portfolio</GradientText></h1>
                        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-white/70">
                            Explore a curated collection of our favorite projects. Each one represents a unique collaboration and a story we were privileged to tell.
                        </p>
                    </motion.div>
                    
                    <motion.div 
                        className="grid grid-cols-12 gap-4 md:gap-6"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                    >
                        {portfolioData.map((item) => (
                            <motion.div 
                                key={item.id} 
                                className={`group relative overflow-hidden rounded-lg shadow-lg cursor-pointer ${item.span}`}
                                variants={itemVariants}
                                onClick={() => setSelectedId(item.id)}
                            >
                                {item.type === 'Video' ? (
                                    <video
                                        src={item.img}
                                        autoPlay loop muted playsInline
                                        className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                                    />
                                ) : (
                                    <img 
                                        src={item.img} 
                                        alt={item.title} 
                                        className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110" 
                                    />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute bottom-0 left-0 p-4 md:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="text-white bg-black/50 px-2 py-1 rounded-full text-xs mb-2 inline-block">{item.type}</span>
                                    <h3 className="text-lg font-bold text-white font-serif">{item.title}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </motion.div>

            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedId(null)}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        {/* Navigation: Previous */}
                        <motion.button
                            whileTap={{ scale: 0.85 }}
                            onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                            disabled={currentIndex === 0}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity z-10"
                        >
                            <ChevronLeft />
                        </motion.button>
                        
                        {/* --- MODIFIED: Added drag props for swipe functionality --- */}
                        <motion.div
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={onDragEnd}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative"
                        >
                            {selectedItem.type === 'Video' ? (
                                <video 
                                    src={selectedItem.img} 
                                    autoPlay loop muted playsInline 
                                    className="block max-h-[90vh] max-w-[90vw] h-auto w-auto rounded-lg pointer-events-none" 
                                />
                            ) : (
                                <img 
                                    src={selectedItem.img} 
                                    alt={selectedItem.title} 
                                    className="block max-h-[90vh] max-w-[90vw] h-auto w-auto rounded-lg pointer-events-none"
                                />
                            )}
                        </motion.div>

                        {/* Close Button */}
                        <motion.button
                            whileTap={{ scale: 0.85 }}
                            onClick={() => setSelectedId(null)}
                            className="absolute top-4 right-4 text-white p-2 rounded-full bg-white/10 hover:bg-white/20 z-10"
                        >
                            <XIcon />
                        </motion.button>

                        {/* Navigation: Next */}
                        <motion.button
                            whileTap={{ scale: 0.85 }}
                            onClick={(e) => { e.stopPropagation(); handleNext(); }}
                            disabled={currentIndex === portfolioData.length - 1}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity z-10"
                        >
                            <ChevronRight />
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Portfolio;
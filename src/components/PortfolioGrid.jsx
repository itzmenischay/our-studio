import React from 'react'
import { motion } from 'framer-motion'

// Data import
import { portfolioData } from '../data/database';

// Animation Imports
import { containerVariants, itemVariants } from '../utils/animations';

const PortfolioGrid = ({ data, limit }) => (
    <motion.div 
        className="grid grid-cols-12 gap-4 md:gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
    >
        {(limit ? data.slice(0, limit) : data).map((item) => (
            <motion.div key={item.id} className={`${item.span} h-64 md:h-auto`} variants={itemVariants}>
                <div className="group relative w-full h-full overflow-hidden rounded-lg shadow-lg">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-all duration-300"></div>
                    <div className="absolute bottom-0 left-0 p-4 md:p-6">
                        <span className="text-xs uppercase tracking-widest bg-white/10 backdrop-blur-sm text-white px-2 py-1 rounded">{item.type}</span>
                        <h3 className="text-lg md:text-xl font-bold text-white mt-2 font-serif">{item.title}</h3>
                    </div>
                </div>
            </motion.div>
        ))}
    </motion.div>
);

export default PortfolioGrid

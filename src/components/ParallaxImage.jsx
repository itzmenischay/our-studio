import React from 'react'
import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion'
import { useParallax } from '../utils/animations';

const ParallaxImage = ({ src, alt, className }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y = useParallax(scrollYProgress, 100);

    return (
        <div ref={ref} className={`overflow-hidden rounded-lg ${className}`}>
            <motion.img
                src={src}
                alt={alt}
                className="w-full h-full object-cover"
                style={{ y }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
            />
        </div>
    );
};

export default ParallaxImage

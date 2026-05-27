import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import GradientText from './GradientText';
import { MenuIcon, XIcon } from './Icons';


const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About Us' },
        { path: '/portfolio', label: 'Portfolio' },
        { path: '/services', label: 'Our Services' },
        { path: '/contact', label: 'Contact Us' },
    ];

    const handleMobileLinkClick = (path) => {
        setIsOpen(false);
        navigate(path);
    };

    // --- Freshly Recreated NavLinks Component ---
    const NavLinks = ({ className }) => (
        <ul className={className}>
            {links.map(link => (
                <li key={link.path}>
                    <NavLink
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        // Step 1: Make the link a relative container for the underline.
                        className="relative group py-2"
                    >
                        {({ isActive }) => (
                            <>
                                <span className={`font-medium transition-colors ${isActive ? 'text-white' : 'text-white/70 hover:text-white'}`}>
                                    {link.label}
                                </span>
                                {
                                // Step 2: Conditionally render the underline only for the active link.
                                isActive && (
                                    <motion.div
                                        // Step 3: Position the underline at the bottom of the relative container.
                                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500"
                                        // Step 4: Use a consistent layoutId so Framer Motion can track and animate it.
                                        layoutId="underline"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </>
                        )}
                    </NavLink>
                </li>
            ))}
        </ul>
    );

    return (
        <motion.nav 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-black/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
            <div className="container mx-auto px-4 sm:px-6 lg-px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-2xl font-bold font-serif text-white">Our <GradientText>Studio</GradientText></Link>
                    </div>
                    <div className="hidden md:block">
                        <NavLinks className="flex items-center space-x-8" />
                    </div>
                    <div className="hidden md:block">
                        <motion.button 
                            onClick={() => navigate('/estimate')}
                            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-5 py-2 rounded-lg cursor-pointer"
                            whileHover={{ scale: 1.05, boxShadow: "0px 0px 8px rgb(255,255,255)" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Estimate Your Event
                        </motion.button>
                    </div>
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
                            {isOpen ? <XIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        className="md:hidden"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            <NavLinks className="flex flex-col items-center space-y-4 py-4" />
                            <div className="flex justify-center pt-4 pb-2">
                                <motion.button 
                                    onClick={() => handleMobileLinkClick('/estimate')}
                                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-5 py-2 rounded-lg w-full"
                                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                                >
                                    Estimate Your Event
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
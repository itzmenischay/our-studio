import React from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';

// Component imports
import GradientText from './GradientText';

// Icon imports
import { InstagramIcon, TwitterXIcon, FacebookIcon } from './Icons';


const Footer = ({ navigate }) => (
    <footer className="bg-gray-900/50 border-t border-white/10 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-1">
                    <h3 className="text-xl font-bold font-serif">Our <GradientText>Studio</GradientText></h3>
                    <p className="text-white/60 mt-2">Capturing life's moments.</p>
                </div>
                 <div className="md:col-span-1">
                    <h4 className="font-semibold tracking-wider uppercase">Links</h4>
                    <ul className="mt-4 space-y-2">
                        <li><Link to="/" className="text-white/60 hover:text-white transition-colors">Home</Link></li>
                        <li><Link to="/about" className="text-white/60 hover:text-white transition-colors">About Us</Link></li>
                        <li><Link to="/portfolio" className="text-white/60 hover:text-white transition-colors">Portfolio</Link></li>
                        <li><Link to="/contact" className="text-white/60 hover:text-white transition-colors">Contact</Link></li>
                    </ul>
                </div>
                 <div className="md:col-span-1">
                    <h4 className="font-semibold tracking-wider uppercase">Contact</h4>
                    <ul className="mt-4 space-y-2 text-white/60">
                        <li>contact@ourstudio.com</li>
                        <li>+1 (234) 567-890</li>
                        <li>123 Creative Lane, Art City</li>
                    </ul>
                </div>
                <div className="md:col-span-1">
                     <h4 className="font-semibold tracking-wider uppercase mb-4">Follow Us</h4>
                     <div className="flex space-x-4">
                       <Link href="#" className="text-white/60 hover:text-white transition-colors"><InstagramIcon /></Link>
                       <Link href="#" className="text-white/60 hover:text-white transition-colors"><TwitterXIcon /></Link>
                       <Link href="#" className="text-white/60 hover:text-white transition-colors"><FacebookIcon /></Link>
                    </div>
                </div>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 text-center text-white/50 text-sm">
                <p>&copy; {new Date().getFullYear()} Our Studio. All Rights Reserved.</p>
            </div>
        </div>
    </footer>
);

export default Footer

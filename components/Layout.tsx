import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Facebook, Twitter, Linkedin, Instagram, Phone, Mail, Moon, Sun } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Logo = () => {
  const { siteConfig } = useAppContext();
  
  if (siteConfig.logoType === 'image' && siteConfig.logoImageUrl) {
    return (
      <img src={siteConfig.logoImageUrl} alt="Logo" className="h-14 w-auto object-contain" />
    );
  }

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Icon: Candlesticks (4 bars: Green, Red, Red, Green - Descending) */}
      <div className="relative h-14 w-14 mt-1 flex-shrink-0">
        
        {/* Candle 1: Green, Tall, Top Left */}
        <div className="absolute left-0 top-0 flex flex-col items-center">
          <div className="w-0.5 h-1.5 bg-ndica-green"></div>
          <div className="w-2.5 h-7 bg-ndica-green"></div>
          <div className="w-0.5 h-1.5 bg-ndica-green"></div>
        </div>

        {/* Candle 2: Red, Short, Step Down */}
        <div className="absolute left-3.5 top-3 flex flex-col items-center">
          <div className="w-0.5 h-1.5 bg-ndica-red"></div>
          <div className="w-2.5 h-4 bg-ndica-red"></div>
          <div className="w-0.5 h-1.5 bg-ndica-red"></div>
        </div>

        {/* Candle 3: Red, Short, Step Down */}
        <div className="absolute left-7 top-6 flex flex-col items-center">
          <div className="w-0.5 h-1.5 bg-ndica-red"></div>
          <div className="w-2.5 h-4 bg-ndica-red"></div>
          <div className="w-0.5 h-1.5 bg-ndica-red"></div>
        </div>

        {/* Candle 4: Green, Tall, Step Down/Right */}
        <div className="absolute left-10.5 top-5 flex flex-col items-center">
          <div className="w-0.5 h-1.5 bg-ndica-green"></div>
          <div className="w-2.5 h-8 bg-ndica-green"></div>
          <div className="w-0.5 h-1.5 bg-ndica-green"></div>
        </div>

      </div>
      
      {/* Text: Stacked Name */}
      <div className="flex flex-col font-bold text-[10px] leading-[12px] text-gray-900 dark:text-white uppercase tracking-tighter">
        {siteConfig.logoText.map((line, index) => (
          <span key={index}>{line}</span>
        ))}
      </div>
    </div>
  );
};

const NavLink = ({ to, label, mobile = false, onClick }: { to: string, label: string, mobile?: boolean, onClick?: () => void }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  const baseClasses = mobile
    ? "block px-3 py-2 rounded-md text-base font-medium transition-colors"
    : "px-3 py-2 rounded-md text-sm font-medium transition-colors";
    
  const activeClasses = isActive
    ? "text-ndica-green bg-ndica-lightGreen/20 font-bold"
    : "text-gray-700 dark:text-gray-300 hover:text-ndica-green hover:bg-gray-50 dark:hover:bg-gray-800";

  return (
    <Link to={to} className={`${baseClasses} ${activeClasses}`} onClick={onClick}>
      {label}
    </Link>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, isDarkMode, toggleDarkMode, siteConfig } = useAppContext();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Top Bar */}
      <div className="bg-ndica-green text-white py-2 px-4 text-xs md:text-sm transition-colors">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><Mail size={14} /> {siteConfig.contact.email}</span>
            {siteConfig.contact.phone.length > 0 && (
              <span className="hidden md:flex items-center gap-1"><Phone size={14} /> {siteConfig.contact.phone[0]}</span>
            )}
          </div>
          <div className="flex gap-3">
             {siteConfig.social.facebook && <a href={siteConfig.social.facebook} className="hover:text-ndica-lightGreen transition-colors"><Facebook size={14} /></a>}
             {siteConfig.social.twitter && <a href={siteConfig.social.twitter} className="hover:text-ndica-lightGreen transition-colors"><Twitter size={14} /></a>}
             {siteConfig.social.linkedin && <a href={siteConfig.social.linkedin} className="hover:text-ndica-lightGreen transition-colors"><Linkedin size={14} /></a>}
             {siteConfig.social.instagram && <a href={siteConfig.social.instagram} className="hover:text-ndica-lightGreen transition-colors"><Instagram size={14} /></a>}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-sm border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <Logo />
            </Link>
            
            <div className="hidden md:flex items-center space-x-4">
              <NavLink to="/" label="Home" />
              <NavLink to="/about" label="About Us" />
              <NavLink to="/events" label="Events" />
              <NavLink to="/blog" label="Blog" />
              <NavLink to="/contact" label="Contact" />
              
              <button 
                onClick={toggleDarkMode}
                className="p-2 rounded-full text-gray-500 hover:text-ndica-green hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {isAuthenticated && (
                 <Link to="/admin" className="ml-4 px-4 py-2 text-sm font-medium text-white bg-gray-800 dark:bg-gray-700 rounded-full hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors">
                   Dashboard
                 </Link>
              )}
            </div>

            <div className="flex items-center gap-4 md:hidden">
              <button 
                onClick={toggleDarkMode}
                className="p-2 rounded-full text-gray-500 hover:text-ndica-green"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 dark:text-gray-300 hover:text-ndica-green focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <NavLink to="/" label="Home" mobile onClick={() => setIsMenuOpen(false)} />
              <NavLink to="/about" label="About Us" mobile onClick={() => setIsMenuOpen(false)} />
              <NavLink to="/events" label="Events" mobile onClick={() => setIsMenuOpen(false)} />
              <NavLink to="/blog" label="Blog" mobile onClick={() => setIsMenuOpen(false)} />
              <NavLink to="/contact" label="Contact" mobile onClick={() => setIsMenuOpen(false)} />
              {isAuthenticated && (
                <NavLink to="/admin" label="Dashboard" mobile onClick={() => setIsMenuOpen(false)} />
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-ndica-green text-white pt-12 pb-8 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="bg-white/10 p-4 inline-block rounded-lg">
                <Logo />
              </div>
              <p className="text-sm text-gray-300">
                Empowering Global Connections, Revitalizing Nigeria's Future.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-serif font-semibold mb-4 text-ndica-lightGreen">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link to="/about" className="hover:text-white transition-colors">Who We Are</Link></li>
                <li><Link to="/events" className="hover:text-white transition-colors">Upcoming Events</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">Latest News</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Get in Touch</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-serif font-semibold mb-4 text-ndica-lightGreen">Contact Us</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2"><Mail size={16} /> {siteConfig.contact.email}</li>
                {siteConfig.contact.phone.map((phone, i) => (
                  <li key={i} className="flex items-center gap-2"><Phone size={16} /> {phone}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-serif font-semibold mb-4 text-ndica-lightGreen">Newsletter</h3>
              <p className="text-sm text-gray-300 mb-4">Subscribe to our newsletter for updates.</p>
              <form className="flex flex-col gap-2">
                <input type="email" placeholder="Your email" className="px-3 py-2 rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-ndica-lightGreen" />
                <button className="bg-ndica-red text-white py-2 rounded hover:bg-red-700 transition-colors font-medium">Subscribe</button>
              </form>
            </div>
          </div>
          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} NDICA. All rights reserved.</p>
            <Link to="/login" className="mt-2 md:mt-0 hover:text-white transition-colors text-xs opacity-50 hover:opacity-100">
              Admin Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

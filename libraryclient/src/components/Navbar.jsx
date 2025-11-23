import React, { useState } from 'react';
import { Link } from "react-router-dom"; // Mocked in this single file for functionality
import { Menu, X, Hotel, User, LogIn, LogOut, Home, KeyRound, Crown, BookOpen } from 'lucide-react'; 
import { useAuth } from "../services/auth.jsx";



// Component for a single navigation link (handles both desktop links and buttons)
const NavItem = ({ to, name, icon: Icon, onClick, isButton = false, primaryStyle = false, closeMenu }) => {
    // Base classes for all items
    const baseClasses = "flex items-center text-center font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform active:scale-95 whitespace-nowrap";
    
    if (isButton) {
        // Primary Button (Login/Logout - Highlighted)
        if (primaryStyle) {
            return (
                <Link 
                    to={to} 
                    onClick={onClick ? (e) => { onClick(e); closeMenu(); } : closeMenu}
                    // Bolder Amber button style with shadow and ring on focus
                    className={`${baseClasses} bg-amber-500 text-gray-900 
                                hover:bg-amber-400 shadow-lg shadow-amber-500/30 
                                focus:ring-4 focus:ring-amber-300 focus:ring-opacity-50 justify-center 
                                md:px-5 md:py-2.5`}
                >
                    <Icon className="h-5 w-5 mr-2" />
                    {name}
                </Link>
            );
        }
        // Secondary Button (Register/Profile - Outline)
        return (
            <Link 
                to={to} 
                onClick={closeMenu}
                // Outline style with elegant dark hover
                className={`${baseClasses} border-2 border-amber-500 text-amber-500 
                            hover:bg-amber-500 hover:text-gray-900 justify-center 
                            md:px-5 md:py-2.5`}
            >
                <Icon className="h-5 w-5 mr-2" />
                {name}
            </Link>
        );
    }

    // Standard Navigation Link
    return (
        <Link 
            to={to} 
            onClick={closeMenu}
            // Subtle gray-on-dark link with amber accent on hover/focus
            className={`${baseClasses} text-gray-300 hover:text-amber-400 
                        hover:bg-gray-700/50 focus:bg-gray-700/50
                        md:inline-flex md:py-2 md:px-3 md:hover:bg-transparent md:hover:text-amber-400`}
        >
            <Icon className="h-5 w-5 mr-2 md:hidden" /> {/* Show icon only on mobile for clarity */}
            <span className="md:border-b-2 md:border-transparent md:hover:border-amber-400 transition-colors duration-150">
                {name}
            </span>
        </Link>
    );
};


// --- Main Navbar Component ---

export default function Navbar() {
    // const mockLogout = () => console.log('Simulated Logout'); 
      
      const { accessToken, logOutUser } = useAuth(); 
    const isLoggedIn = !!accessToken;
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => { setIsMenuOpen(!isMenuOpen); };
    const closeMenu = () => { setIsMenuOpen(false); };
    
    // Handler for Logout
    const handleLogout = (e) => {
        e.preventDefault();
        logOutUser(); 
        closeMenu();
    };

    // Define the core links (always visible)
    const coreLinks = [
        { name: "Home", to: "/", icon: Home },
        { name: "Library", to: "/library", icon: Hotel },
        { name: "Booking", to: "/booking", icon: KeyRound },
        { name: "Chat", to: "/chat", icon: KeyRound },
    ];

    // Define the dynamic authentication links
    const authLinks = isLoggedIn
        ? [
            { name: "Profile", to: "/profile", icon: User, isButton: true },
            { name: "Logout", to: "/logout", icon: LogOut, isButton: true, primaryStyle: true, onClick: handleLogout },
          ]
        : [
            { name: "Register", to: "/signup", icon: User, isButton: true },
            { name: "Login", to: "/login", icon: LogIn, isButton: true, primaryStyle: true },
          ];

    return (
        // The main nav container with a dark gradient and strong sticky shadow
        <nav className="bg-gradient-to-r from-gray-900 to-gray-800 shadow-2xl sticky top-0 z-50 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    
                    {/* Left Side: Logo and Brand Name */}
                    <div className="flex-shrink-0">
                        <Link to="/" className="flex items-center group">
                            
                            {/* UPDATED LOGO: BookOpen is now the main, prominent logo */}
                            <BookOpen 
                                className="h-10 w-10 text-amber-400 
                                           transform transition-all duration-500 
                                           group-hover:rotate-6 drop-shadow-lg" 
                            />

                            <span className="ml-3 text-3xl font-extrabold text-white tracking-wide">
                                LIBRARY <span className="text-amber-500">HUB</span>
                            </span>
                            
                            {/* REMOVED: The second BookOpen icon is removed for cleanliness */}
                        </Link>
                    </div>

                    {/* Center/Right: Desktop Navigation Links (Hidden on mobile) */}
                    <div className="hidden md:flex items-center space-x-6">
                        
                        {/* Core Links */}
                        <div className="flex space-x-2">
                            {coreLinks.map((link) => (
                                <NavItem key={link.name} {...link} closeMenu={closeMenu} />
                            ))}
                        </div>

                        {/* Dynamic Auth Buttons */}
                        <div className="flex space-x-3 ml-4">
                            {authLinks.map((link) => (
                                <NavItem key={link.name} {...link} closeMenu={closeMenu} />
                            ))}
                        </div>
                        
                    </div>

                    {/* Mobile Menu Button (Visible on mobile) */}
                    <div className="flex md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="inline-flex items-center justify-center p-2 rounded-md text-amber-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-500 transition-all duration-200"
                            aria-expanded={isMenuOpen}
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? (
                                <X className="h-7 w-7 transform rotate-90 transition-transform duration-300" />
                            ) : (
                                <Menu className="h-7 w-7 transform rotate-0 transition-transform duration-300" />
                            )}
                        </button>
                    </div>

                </div>
            </div>

            {/* Mobile Menu Panel (Animated Dropdown) */}
            <div 
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'max-h-96 opacity-100 py-2 bg-gray-800 shadow-inner' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="px-4 pt-2 pb-4 space-y-1">
                    {/* Core Links */}
                    {coreLinks.map((link) => (
                        <NavItem 
                            key={link.name} 
                            {...link} 
                            closeMenu={closeMenu}
                            // Force mobile links to use the standard link style for a clean list
                            isButton={false} 
                        />
                    ))}

                    {/* Authentication Actions as separate block */}
                    <div className="pt-3 border-t border-gray-700 space-y-2">
                        {authLinks.map((link) => (
                            <NavItem 
                                key={link.name} 
                                {...link} 
                                closeMenu={closeMenu}
                                // Mobile buttons should use full button styles here
                            />
                        ))}
                    </div>

                    <div className="text-center pt-4 text-xs font-semibold text-gray-500 border-t border-gray-800">
                        Status: {isLoggedIn ? 'Authenticated User' : 'Guest Access'}
                    </div>
                </div>
            </div>
        </nav>
    );
}

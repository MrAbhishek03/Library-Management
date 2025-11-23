import React, { useState } from 'react';
import { Link } from "react-router-dom"; 
import { useAuth } from "../services/auth.jsx";
// --- MOCK DEPENDENCIES FOR RUNNABILITY ---
// 1. Mocking react-router-dom Link 


// 2. Mocking useAuth (as external files cannot be resolved in a single-file environment)
// const mockUseAuth = () => {
//     // We use useState here to simulate a changing authentication state
//     // and make the component dynamic/interactive.
//     const [isLoggedIn, setIsLoggedIn] = useState(true);

//     // Simulate an accessToken presence
//     const accessToken = isLoggedIn ? 'MOCK_TOKEN' : null;

//     // Simulate the logOutUser function
//     const logOutUser = () => {
//         setIsLoggedIn(false);
//         console.log('User logged out (Mock)');
//     };

//     return { 
//         accessToken: accessToken, 
//         logOutUser: logOutUser 
//     };
// };
// Use the mock hook in the component
// const useAuth = mockUseAuth;
// --- END MOCK DEPENDENCIES ---


// Lucide React Icons
import { Menu, X, Hotel, User, LogIn, LogOut, Home, KeyRound, BookOpen } from 'lucide-react'; 


// --- NavItem Component (Helper component used by Navbar) ---

const NavItem = ({ to, name, icon: Icon, onClick, isButton = false, primaryStyle = false, closeMenu }) => {
    const baseClasses = "flex items-center text-center font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform active:scale-95 whitespace-nowrap";
    
    if (isButton) {
        if (primaryStyle) {
            return (
                <Link 
                    to={to} 
                    onClick={onClick ? (e) => { onClick(e); closeMenu(); } : closeMenu}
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
        return (
            <Link 
                to={to} 
                onClick={closeMenu}
                className={`${baseClasses} border-2 border-amber-500 text-amber-500 
                            hover:bg-amber-500 hover:text-gray-900 justify-center 
                            md:px-5 md:py-2.5`}
            >
                <Icon className="h-5 w-5 mr-2" />
                {name}
            </Link>
        );
    }

    return (
        <Link 
            to={to} 
            onClick={closeMenu}
            className={`${baseClasses} text-gray-300 hover:text-amber-400 
                        hover:bg-gray-700/50 focus:bg-gray-700/50
                        md:inline-flex md:py-2 md:px-3 md:hover:bg-transparent md:hover:text-amber-400`}
        >
            <Icon className="h-5 w-5 mr-2 md:hidden" />
            <span className="md:border-b-2 md:border-transparent md:hover:border-amber-400 transition-colors duration-150">
                {name}
            </span>
        </Link>
    );
};


// --- Main Navbar Component ---

function NavbarContent() {
    // Uses the mockUseAuth hook defined above for self-containment
    const { accessToken, logOutUser } = useAuth(); 
    const isLoggedIn = !!accessToken;
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => { setIsMenuOpen(!isMenuOpen); };
    const closeMenu = () => { setIsMenuOpen(false); };
    
    // Handler for Logout
    const handleLogout = (e) => {
        e.preventDefault();
        // Calls the logOutUser function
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
        // The main nav container. 'w-full' ensures it spans the entire width 
        <nav className="w-full bg-gradient-to-r from-gray-900 to-gray-800 shadow-2xl sticky top-0 z-50 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    
                    {/* Left Side: Logo and Brand Name */}
                    <div className="flex-shrink-0">
                        <Link to="/" className="flex items-center group">
                            <BookOpen 
                                className="h-10 w-10 text-amber-400 
                                            transform transition-all duration-500 
                                            group-hover:rotate-6 drop-shadow-lg" 
                            />

                            <span className="ml-3 text-3xl font-extrabold text-white tracking-wide">
                                LIBRARY <span className="text-amber-500">HUB</span>
                            </span>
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

// --- Wrapper App Component to Fix Spacing Issue ---

export default function Navbar() {
    // A style block is added to the root element to explicitly reset margin/padding 
    // and ensure the container takes up the full viewport height.
    return (
        <div style={{ margin: 0, padding: 0, minHeight: '100vh', backgroundColor: '#111827' }} className="font-sans">
            <NavbarContent />
            {/* Minimal Content Placeholder */}
            {/* <main className="text-white text-center py-20">
                <h1 className="text-xl text-amber-500">
                    Spacing Issue Fixed
                </h1>
                <p className="text-gray-400 mt-2">
                    The yellow space you saw below the navbar should now be gone because the root container (this dark gray background) has zero margin.
                </p>
                <p className="text-sm text-gray-600 mt-4">
                    Remember to wrap your main application in a container that handles global reset styles like this.
                </p>
            </main> */}
        </div>
    );
}
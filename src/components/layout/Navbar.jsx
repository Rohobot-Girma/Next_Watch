import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaSearch, FaBell, FaUser, FaBars, FaTimes } from 'react-icons/fa';
//import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Movies', path: '/movies' },
        { name: 'Trending', path: '/trending' },
        { name: 'My List', path: '/favorites' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    }

    return (
        <nav
            className={clsx(
                'fixed top-0 w-full z-50 transition-all duration-300 px-4 md:px-12 py-4',
                isScrolled ? 'bg-movie-black/95 backdrop-blur-sm shadow-lg' : 'bg-gradient-to-b from-black/80 to-transparent'
            )}
        >
            <div className="flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="text-2xl md:text-3xl font-bold text-accent tracking-tighter uppercase">
                    Next<span className="text-white">_Watch</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={clsx(
                                "text-sm font-medium transition-colors hover:text-accent",
                                location.pathname === link.path ? "text-white" : "text-gray-300"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center space-x-6">
                    {/* Search & Bell (Desktop Only) */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/search" className="text-white hover:text-accent transition-colors">
                            <FaSearch size={20} />
                        </Link>
                        <button className="text-white hover:text-accent transition-colors">
                            <FaBell size={20} />
                        </button>
                    </div>

                    {/* Profile Dropdown */}
                    <div className="relative group z-50">
                        <button className="flex items-center focus:outline-none">
                            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold border-2 border-white shadow-lg hover:bg-accent-hover transition-colors">
                                {user?.username ? user.username.charAt(0).toUpperCase() : <FaUser />}
                            </div>
                        </button>

                        {/* Dropdown Menu */}
                        <div className="absolute right-0 mt-2 w-56 bg-secondary border border-slate-700 rounded-lg shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right z-50">
                            <div className="py-2">
                                <div className="px-4 py-3 border-b border-slate-700">
                                    <p className="text-sm text-white font-bold truncate">{user?.username || 'Guest'}</p>
                                    <p className="text-xs text-gray-400 truncate">{user?.email || 'Sign in to sync'}</p>
                                </div>
                                <Link to="/profile" className="block px-4 py-2 text-sm text-gray-300 hover:bg-slate-700 hover:text-white transition-colors">Profile</Link>
                                <Link to="/preferences" className="block px-4 py-2 text-sm text-gray-300 hover:bg-slate-700 hover:text-white transition-colors">Preferences</Link>
                                <div className="border-t border-slate-700 my-1"></div>
                                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-slate-700 transition-colors">Sign out</button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white focus:outline-none"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-secondary mt-4 rounded-xl overflow-hidden"
                    >
                        <div className="flex flex-col p-4 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-gray-300 hover:text-white"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="border-t border-slate-700 pt-4 flex flex-col space-y-3">
                                <Link to="/profile" className="text-gray-300" onClick={() => setIsMobileMenuOpen(false)}>Profile</Link>
                                <button onClick={handleLogout} className="text-left text-red-400">Sign out</button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;

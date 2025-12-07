import { NavLink, useNavigate } from 'react-router-dom';
import {
    FaHome, FaFire, FaChartLine, FaFilm, FaLayerGroup,
    FaHeart, FaStar, FaMagic, FaCog, FaUserEdit, FaSignOutAlt
} from 'react-icons/fa';
import { clsx } from 'clsx';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const navItems = [
        { name: 'Home', path: '/', icon: FaHome },
        { name: 'Trending', path: '/trending', icon: FaFire },
        { name: 'Popular', path: '/popular', icon: FaChartLine },
        { name: 'All Movies', path: '/movies', icon: FaFilm },
        { name: 'Genres', path: '/genres', icon: FaLayerGroup },
        { name: 'Favorites', path: '/favorites', icon: FaHeart },
        { name: 'Ratings', path: '/ratings', icon: FaStar },
        { name: 'For You', path: '/recommendations', icon: FaMagic },
        { name: 'Preferences', path: '/preferences', icon: FaCog },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 bg-black/90 border-r border-white/10 pt-24 pb-10 z-40 overflow-y-auto">
            <div className="px-6 mb-8">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Menu</h3>
                <nav className="space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) => clsx(
                                "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200",
                                isActive
                                    ? "bg-accent text-white shadow-lg shadow-accent/20"
                                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <item.icon className="text-lg" />
                            <span className="font-medium">{item.name}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="px-6 mb-8">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Account</h3>
                <nav className="space-y-2">
                    <NavLink
                        to="/profile"
                        className={({ isActive }) => clsx(
                            "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200",
                            isActive
                                ? "bg-accent text-white shadow-lg shadow-accent/20"
                                : "text-gray-400 hover:bg-white/5 hover:text-white"
                        )}
                    >
                        <FaUserEdit className="text-lg" />
                        <span className="font-medium">Edit Profile</span>
                    </NavLink>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 text-red-400 hover:bg-red-500/10 hover:text-red-500"
                    >
                        <FaSignOutAlt className="text-lg" />
                        <span className="font-medium">Log Out</span>
                    </button>
                </nav>
            </div>

            <div className="mt-auto px-6">
                <div className="p-4 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700">
                    <h4 className="text-white font-bold mb-1">Go Premium</h4>
                    <p className="text-xs text-gray-400 mb-3">Get access to 4K streaming and exclusive content.</p>
                    <button className="w-full py-2 bg-accent hover:bg-accent-hover text-white text-xs font-bold rounded-lg transition-colors">
                        Upgrade Now
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;

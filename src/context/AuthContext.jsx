import { createContext, useState, useEffect, useContext } from 'react';
import { loginUser, registerUser, fetchUserProfile, logoutUser } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem('access_token');
            if (token) {
                try {
                    const userData = await fetchUserProfile();
                    setUser(userData);
                    setIsAuthenticated(true);
                } catch (error) {
                    console.error("Failed to fetch user profile:", error);
                    logout(); // Clear invalid tokens
                }
            }
            setLoading(false);
        };

        initAuth();
    }, []);

    const login = async (credentials) => {
        try {
            const data = await loginUser(credentials);
            localStorage.setItem('access_token', data.access);
            localStorage.setItem('refresh_token', data.refresh);

            const userData = await fetchUserProfile();
            setUser(userData);
            setIsAuthenticated(true);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.detail || 'Login failed' };
        }
    };

    const register = async (userData) => {
        try {
            await registerUser(userData);
            // Automatically login after register or redirect? 
            // Usually better to let them login, but for UX we can auto-login if the API returns tokens.
            // The prompt says /users/register/ -> register. Let's assume it just creates user.
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data || 'Registration failed' };
        }
    };

    const logout = async () => {
        try {
            // Attempt server-side logout, but always clear client side
            await logoutUser();
        } catch (e) {
            console.error("Logout error", e);
        } finally {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            setUser(null);
            setIsAuthenticated(false);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, isAuthenticated, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

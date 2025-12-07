import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { motion } from 'framer-motion';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        password_confirm: '',
        first_name: '',
        last_name: '',
        date_of_birth: '',
        bio: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.password_confirm) {
            setError("Passwords do not match");
            return;
        }

        setIsLoading(true);
        const result = await register(formData);
        setIsLoading(false);

        if (result.success) {
            navigate('/login');
        } else {
            // Handle object errors from DRF
            if (typeof result.error === 'object') {
                const firstError = Object.values(result.error)[0];
                setError(Array.isArray(firstError) ? firstError[0] : 'Registration failed');
            } else {
                setError(result.error);
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark px-4 py-12">
            <div className="absolute inset-0 bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center opacity-20 pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent pointer-events-none"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-black/70 backdrop-blur-md p-8 rounded-xl border border-white/10 shadow-2xl relative z-10"
            >
                <h2 className="text-3xl font-bold text-white mb-6 text-center">Sign Up</h2>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            id="first_name"
                            name="first_name"
                            type="text"
                            label="First Name"
                            value={formData.first_name}
                            onChange={handleChange}
                            placeholder="John"
                            className="bg-secondary/50"
                        />
                        <Input
                            id="last_name"
                            name="last_name"
                            type="text"
                            label="Last Name"
                            value={formData.last_name}
                            onChange={handleChange}
                            placeholder="Doe"
                            className="bg-secondary/50"
                        />
                    </div>

                    <Input
                        id="username"
                        name="username"
                        type="text"
                        label="Username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        placeholder="Choose a username"
                        className="bg-secondary/50"
                    />

                    <Input
                        id="email"
                        name="email"
                        type="email"
                        label="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="bg-secondary/50"
                    />

                    <Input
                        id="password"
                        name="password"
                        type="password"
                        label="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        placeholder="Create a password"
                        className="bg-secondary/50"
                    />

                    <Input
                        id="password_confirm"
                        name="password_confirm"
                        type="password"
                        label="Confirm Password"
                        value={formData.password_confirm}
                        onChange={handleChange}
                        required
                        placeholder="Confirm your password"
                        className="bg-secondary/50"
                    />

                    <Input
                        id="date_of_birth"
                        name="date_of_birth"
                        type="date"
                        label="Date of Birth"
                        value={formData.date_of_birth}
                        onChange={handleChange}
                        className="bg-secondary/50"
                    />

                    <div className="flex flex-col space-y-1">
                        <label htmlFor="bio" className="text-sm font-medium text-gray-300">Bio</label>
                        <textarea
                            id="bio"
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            placeholder="Tell us about your movie taste..."
                            className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 min-h-[100px]"
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full mt-4"
                        size="lg"
                        isLoading={isLoading}
                    >
                        Create Account
                    </Button>
                </form>

                <div className="mt-6 text-center text-gray-400 text-sm">
                    Already have an account?{' '}
                    <Link to="/login" className="text-white hover:underline font-medium">
                        Sign in
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;

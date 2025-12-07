import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import api from '../api/axios';

const Profile = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: ''
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/users/profile/');
                setProfile(response.data);
                setFormData({
                    first_name: response.data.first_name || '',
                    last_name: response.data.last_name || '',
                    email: response.data.email || ''
                });
            } catch (error) {
                console.error("Error fetching profile:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.patch('/users/profile/', formData);
            setProfile(response.data);
            setIsEditing(false);
        } catch (error) {
            console.error("Error updating profile", error);
        }
    }

    if (loading) return <div className="min-h-screen bg-movie-black text-white flex items-center justify-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-movie-black text-white pb-20">
            <Navbar />
            <div className="container mx-auto px-4 pt-24 max-w-2xl">
                <h1 className="text-3xl font-bold mb-8">My Profile</h1>

                <div className="bg-secondary p-8 rounded-xl border border-slate-700">
                    <div className="flex items-center space-x-4 mb-8">
                        <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center text-3xl font-bold">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">{user?.username}</h2>
                            <p className="text-gray-400">{profile?.email}</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="First Name"
                                value={formData.first_name}
                                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                                disabled={!isEditing}
                                className={!isEditing ? "bg-slate-800 border-transparent" : ""}
                            />
                            <Input
                                label="Last Name"
                                value={formData.last_name}
                                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                                disabled={!isEditing}
                                className={!isEditing ? "bg-slate-800 border-transparent" : ""}
                            />
                        </div>
                        <Input
                            label="Email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            disabled={!isEditing} // Usually email is not editable or requires verification
                            className={!isEditing ? "bg-slate-800 border-transparent" : ""}
                        />

                        <div className="flex justify-end space-x-4 pt-4">
                            {isEditing ? (
                                <>
                                    <Button type="button" variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                                    <Button type="submit">Save Changes</Button>
                                </>
                            ) : (
                                <Button type="button" onClick={() => setIsEditing(true)}>Edit Profile</Button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;

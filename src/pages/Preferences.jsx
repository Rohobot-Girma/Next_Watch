import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Button from '../components/common/Button';
import api from '../api/axios';
import { clsx } from 'clsx';

const Preferences = () => {
    const [preferences, setPreferences] = useState(null);
    const [loading, setLoading] = useState(true);
    const [genres, setGenres] = useState([]);
    const [selectedGenres, setSelectedGenres] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [prefRes, genreRes] = await Promise.all([
                    api.get('/users/preferences/'),
                    api.get('/movies/genres/')
                ]);
                setPreferences(prefRes.data);
                setGenres(genreRes.data);
                // Assuming preferences has a list of genre IDs or names
                // If the backend structure is different, we might need to adapt.
                // For now assuming 'favorite_genres' is an array of IDs.
                setSelectedGenres(prefRes.data.favorite_genres || []);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const toggleGenre = (genreId) => {
        setSelectedGenres(prev =>
            prev.includes(genreId)
                ? prev.filter(id => id !== genreId)
                : [...prev, genreId]
        );
    };

    const handleSave = async () => {
        try {
            await api.patch('/users/preferences/', {
                favorite_genres: selectedGenres
            });
            // Show toast success
            alert("Preferences saved!");
        } catch (error) {
            console.error("Error saving preferences:", error);
        }
    };

    if (loading) return <div className="min-h-screen bg-movie-black text-white flex items-center justify-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-movie-black text-white pb-20">
            <Navbar />
            <div className="container mx-auto px-4 pt-24 max-w-4xl">
                <h1 className="text-3xl font-bold mb-2">Your Preferences</h1>
                <p className="text-gray-400 mb-8">Customize your recommendations by selecting what you love.</p>

                <div className="bg-secondary p-8 rounded-xl border border-slate-700 mb-8">
                    <h2 className="text-xl font-bold mb-6">Favorite Genres</h2>
                    <div className="flex flex-wrap gap-3">
                        {genres.map(genre => (
                            <button
                                key={genre.id}
                                onClick={() => toggleGenre(genre.id)}
                                className={clsx(
                                    "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                                    selectedGenres.includes(genre.id)
                                        ? "bg-accent border-accent text-white"
                                        : "bg-slate-800 border-slate-600 text-gray-300 hover:border-gray-400"
                                )}
                            >
                                {genre.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex justify-end">
                    <Button size="lg" onClick={handleSave}>Save Preferences</Button>
                </div>
            </div>
        </div>
    );
};

export default Preferences;

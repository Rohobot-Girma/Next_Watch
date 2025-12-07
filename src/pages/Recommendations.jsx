import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import MovieCard from '../components/movies/MovieCard';
import { getPersonalizedRecommendations } from '../services/movieService';
import { FaMagic } from 'react-icons/fa';

const Recommendations = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecs = async () => {
            try {
                const data = await getPersonalizedRecommendations(20);
                // The API returns a list of recommendation objects: { movie: {...}, score: ... }
                // We need to extract the movie object from each recommendation
                const extractedMovies = data.map(rec => rec.movie);
                setMovies(extractedMovies);
            } catch (error) {
                console.error("Error fetching recommendations:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchRecs();
    }, []);

    return (
        <div className="min-h-screen bg-movie-black text-white pb-20">
            <Navbar />
            <Sidebar />

            <div className="md:pl-64 transition-all duration-300">
                <div className="container mx-auto px-4 pt-24">
                    <div className="flex items-center space-x-3 mb-8">
                        <div className="p-3 bg-accent/20 rounded-full text-accent">
                            <FaMagic size={24} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">Just For You</h1>
                            <p className="text-gray-400">AI-powered picks based on your viewing history</p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="text-center text-gray-400">Loading...</div>
                    ) : movies.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                            {movies.map(movie => (
                                <div key={movie.id} className="flex justify-center">
                                    <MovieCard movie={movie} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center text-gray-400 py-20 bg-secondary/30 rounded-xl border border-white/5">
                            <p className="text-xl mb-2">Not enough data yet!</p>
                            <p className="text-sm">Rate some movies or add them to your favorites to get personalized picks.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Recommendations;

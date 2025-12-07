import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import MovieCard from '../components/movies/MovieCard';
import api from '../api/axios';
import { useLocation } from 'react-router-dom';

const MovieList = ({ title, endpoint, type = 'list' }) => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);
            try {
                const response = await api.get(endpoint);
                // Handle different response structures
                // Favorites might return a list directly or inside 'results'
                // Trending/Popular usually return { results: [...] }
                const data = response.data.results || response.data;
                setMovies(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Error fetching movies:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMovies();
    }, [endpoint]);

    return (
        <div className="min-h-screen bg-movie-black text-white pb-20">
            <Navbar />
            <div className="container mx-auto px-4 pt-24">
                <h1 className="text-3xl font-bold mb-8">{title}</h1>

                {loading ? (
                    <div className="text-center text-gray-400">Loading...</div>
                ) : movies.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {movies.map(movie => (
                            <div key={movie.id} className="flex justify-center">
                                <MovieCard movie={movie} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-400 py-20">
                        <p className="text-xl">No movies found.</p>
                        {type === 'favorites' && <p className="mt-2 text-sm">Start adding movies to your list!</p>}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MovieList;

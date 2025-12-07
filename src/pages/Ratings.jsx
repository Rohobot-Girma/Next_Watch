import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import MovieCard from '../components/movies/MovieCard';
import { getUserRatings } from '../services/movieService';
import { FaStar } from 'react-icons/fa';

const Ratings = () => {
    const [ratings, setRatings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRatings = async () => {
            try {
                const data = await getUserRatings();
                // Assuming data is a list of rating objects { movie: {...}, rating: 4.5, ... }
                // If it's just a list of movies, we adapt. 
                // Based on typical patterns, it might be [{ id, movie, rating, review }]
                setRatings(Array.isArray(data) ? data : data.results || []);
            } catch (error) {
                console.error("Error fetching ratings:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchRatings();
    }, []);

    return (
        <div className="min-h-screen bg-movie-black text-white pb-20">
            <Navbar />
            <div className="container mx-auto px-4 pt-24">
                <h1 className="text-3xl font-bold mb-8">My Ratings</h1>

                {loading ? (
                    <div className="text-center text-gray-400">Loading...</div>
                ) : ratings.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ratings.map(item => (
                            <div key={item.id} className="bg-secondary p-4 rounded-xl flex gap-4 border border-slate-700">
                                <div className="flex-shrink-0 w-24">
                                    {/* Handle case where item.movie is the movie object */}
                                    <img
                                        src={`https://image.tmdb.org/t/p/w200${item.movie?.poster_path}`}
                                        alt={item.movie?.title}
                                        className="w-full rounded-lg"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg mb-1">{item.movie?.title}</h3>
                                    <div className="flex items-center text-yellow-400 mb-2">
                                        <FaStar className="mr-1" />
                                        <span className="font-bold">{item.rating}</span>
                                        <span className="text-gray-500 text-sm ml-1">/ 10</span>
                                    </div>
                                    {item.review && (
                                        <p className="text-gray-400 text-sm italic">"{item.review}"</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-400 py-20">
                        <p className="text-xl">You haven't rated any movies yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Ratings;

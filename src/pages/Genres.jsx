import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import { getGenres } from '../services/movieService';
import { Link } from 'react-router-dom';

const Genres = () => {
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const data = await getGenres();
                setGenres(data);
            } catch (error) {
                console.error("Error fetching genres:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchGenres();
    }, []);

    return (
        <div className="min-h-screen bg-movie-black text-white pb-20">
            <Navbar />
            <div className="container mx-auto px-4 pt-24">
                <h1 className="text-3xl font-bold mb-8">Browse by Genre</h1>

                {loading ? (
                    <div className="text-center text-gray-400">Loading...</div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {genres.map(genre => (
                            <Link
                                key={genre.id}
                                to={`/movies?genre=${genre.id}`}
                                className="bg-secondary hover:bg-slate-700 border border-slate-700 p-6 rounded-xl transition-all hover:scale-105 flex items-center justify-center text-center"
                            >
                                <span className="text-xl font-semibold">{genre.name}</span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Genres;

import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MovieCard from '../components/movies/MovieCard';
import Input from '../components/common/Input';
import api from '../api/axios';
import { FaSearch } from 'react-icons/fa';

const Search = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('query') || '';
    const [searchTerm, setSearchTerm] = useState(query);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const searchMovies = async () => {
            if (!query) {
                setResults([]);
                return;
            }

            setLoading(true);
            try {
                const response = await api.get(`/movies/search/?query=${query}`);
                setResults(response.data.results || []);
            } catch (error) {
                console.error("Search error:", error);
            } finally {
                setLoading(false);
            }
        };

        const timeoutId = setTimeout(() => {
            if (query) searchMovies();
        }, 500); // Debounce

        return () => clearTimeout(timeoutId);
    }, [query]);

    const handleSearch = (e) => {
        e.preventDefault();
        setSearchParams({ query: searchTerm });
    };

    return (
        <div className="min-h-screen bg-movie-black text-white pb-20">
            <Navbar />

            <div className="container mx-auto px-4 pt-24">
                <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12 relative">
                    <Input
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search for movies, genres, people..."
                        className="pl-12 py-4 text-lg bg-secondary/80 border-slate-600 focus:border-accent"
                    />
                    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                </form>

                {loading ? (
                    <div className="text-center text-gray-400">Searching...</div>
                ) : (
                    <>
                        {query && (
                            <h2 className="text-2xl font-bold mb-6">
                                {results.length > 0 ? `Results for "${query}"` : `No results found for "${query}"`}
                            </h2>
                        )}

                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {results.map(movie => (
                                <div key={movie.id} className="flex justify-center">
                                    <MovieCard movie={movie} />
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Search;

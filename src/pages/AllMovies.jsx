import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MovieCard from '../components/movies/MovieCard';
import Button from '../components/common/Button';
import { getMoviesList, getGenres } from '../services/movieService';

const AllMovies = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [genres, setGenres] = useState([]);
    const [totalPages, setTotalPages] = useState(1);

    const page = parseInt(searchParams.get('page') || '1');
    const genreId = searchParams.get('genre') || '';

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [movieData, genreData] = await Promise.all([
                    getMoviesList(page, { genre_ids: genreId }),
                    getGenres()
                ]);

                setMovies(movieData.results || []);
                // Calculate total pages (API might return count, assuming 20 per page)
                const total = Math.ceil((movieData.count || 0) / 20);
                setTotalPages(total > 500 ? 500 : total); // TMDb limit usually 500

                if (genres.length === 0) setGenres(genreData);
            } catch (error) {
                console.error("Error fetching movies:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [page, genreId]);

    const handlePageChange = (newPage) => {
        setSearchParams({ page: newPage, genre: genreId });
        window.scrollTo(0, 0);
    };

    const handleGenreChange = (newGenreId) => {
        setSearchParams({ page: 1, genre: newGenreId });
    };

    return (
        <div className="min-h-screen bg-movie-black text-white pb-20">
            <Navbar />
            <div className="container mx-auto px-4 pt-24">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <h1 className="text-3xl font-bold">All Movies</h1>

                    {/* Genre Filter */}
                    <select
                        value={genreId}
                        onChange={(e) => handleGenreChange(e.target.value)}
                        className="bg-secondary border border-slate-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-accent"
                    >
                        <option value="">All Genres</option>
                        {genres.map(g => (
                            <option key={g.id} value={g.id}>{g.name}</option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <div className="text-center text-gray-400">Loading...</div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-12">
                            {movies.map(movie => (
                                <div key={movie.id} className="flex justify-center">
                                    <MovieCard movie={movie} />
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="flex justify-center items-center space-x-4">
                            <Button
                                disabled={page === 1}
                                onClick={() => handlePageChange(page - 1)}
                                variant="secondary"
                            >
                                Previous
                            </Button>
                            <span className="text-gray-400">Page {page} of {totalPages}</span>
                            <Button
                                disabled={page === totalPages}
                                onClick={() => handlePageChange(page + 1)}
                                variant="secondary"
                            >
                                Next
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AllMovies;

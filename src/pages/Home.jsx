import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import MovieCard from '../components/movies/MovieCard';
import { getTrendingMovies, getPopularMovies, getPersonalizedRecommendations } from '../services/movieService';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';
import Button from '../components/common/Button';

const Home = () => {
    const [trending, setTrending] = useState([]);
    const [popular, setPopular] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [heroMovie, setHeroMovie] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [trendingData, popularData, recData] = await Promise.all([
                    getTrendingMovies(),
                    getPopularMovies(),
                    getPersonalizedRecommendations()
                ]);

                setTrending(trendingData.results || []);
                setPopular(popularData.results || []);
                setRecommendations(recData.results || []);

                if (trendingData.results?.length > 0) {
                    setHeroMovie(trendingData.results[0]);
                }
            } catch (error) {
                console.error("Error fetching movies:", error);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="min-h-screen bg-movie-black text-white pb-20">
            <Navbar />

            {/* Hero Section */}
            {heroMovie && (
                <div className="relative h-[80vh] w-full">
                    <div className="absolute inset-0">
                        <img
                            src={`https://image.tmdb.org/t/p/original${heroMovie.backdrop_path}`}
                            alt={heroMovie.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-movie-black via-movie-black/50 to-transparent"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-movie-black via-transparent to-transparent"></div>
                    </div>

                    <div className="absolute bottom-[20%] left-4 md:left-12 max-w-2xl">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                            {heroMovie.title}
                        </h1>
                        <p className="text-lg text-gray-200 mb-6 line-clamp-3 drop-shadow-md">
                            {heroMovie.overview}
                        </p>
                        <div className="flex space-x-4">
                            <Button className="bg-white text-black hover:bg-gray-200 flex items-center">
                                <FaPlay className="mr-2" /> Play
                            </Button>
                            <Button variant="secondary" className="bg-gray-500/70 text-white hover:bg-gray-500/50 flex items-center">
                                <FaInfoCircle className="mr-2" /> More Info
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Movie Rows */}
            <div className="px-4 md:px-12 -mt-20 relative z-10 space-y-12">
                <MovieRow title="Trending Now" movies={trending} />
                <MovieRow title="Top Picks for You" movies={recommendations} />
                <MovieRow title="Popular on Next_Watch" movies={popular} />
            </div>
        </div>
    );
};

const MovieRow = ({ title, movies }) => {
    if (!movies || movies.length === 0) return null;

    return (
        <div>
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-100 hover:text-accent cursor-pointer transition-colors inline-block">
                {title}
            </h2>
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
};

export default Home;

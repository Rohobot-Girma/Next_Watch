import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails, rateMovie, addFavorite, removeFavorite, trackInteraction } from '../services/movieService';
import Navbar from '../components/layout/Navbar';
import Button from '../components/common/Button';
import { FaPlay, FaPlus, FaCheck, FaStar, FaCalendar, FaClock, FaHeart, FaRegHeart } from 'react-icons/fa';
import MovieCard from '../components/movies/MovieCard';
import { motion } from 'framer-motion';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isFavorite, setIsFavorite] = useState(false);
    const [userRating, setUserRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [showRatingModal, setShowRatingModal] = useState(false);

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const data = await getMovieDetails(id);
                setMovie(data);
                setIsFavorite(data.is_favorite);
                setUserRating(data.user_rating || 0);

                // Track view
                trackInteraction(id, 'view');
            } catch (error) {
                console.error("Error fetching movie details:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMovie();
    }, [id]);

    const handleToggleFavorite = async () => {
        try {
            if (isFavorite) {
                await removeFavorite(movie.id);
                setIsFavorite(false);
            } else {
                await addFavorite(movie.id);
                setIsFavorite(true);
            }
            // Track favorite interaction
            trackInteraction(movie.id, isFavorite ? 'unfavorite' : 'favorite');
        } catch (error) {
            console.error("Error toggling favorite:", error);
        }
    };

    const handleRate = async (rating) => {
        try {
            await rateMovie(movie.id, rating);
            setUserRating(rating);
            setShowRatingModal(false);
            // Track rate interaction
            trackInteraction(movie.id, 'rate');
        } catch (error) {
            console.error("Error rating movie:", error);
        }
    };

    if (loading) return <div className="min-h-screen bg-movie-black flex items-center justify-center text-white">Loading...</div>;
    if (!movie) return <div className="min-h-screen bg-movie-black flex items-center justify-center text-white">Movie not found</div>;

    return (
        <div className="min-h-screen bg-movie-black text-white pb-20">
            <Navbar />

            {/* Backdrop Hero */}
            <div className="relative h-[60vh] w-full">
                <div className="absolute inset-0">
                    <img
                        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-movie-black via-movie-black/60 to-transparent"></div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-32 relative z-10">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Poster */}
                    <div className="flex-shrink-0 mx-auto md:mx-0">
                        <img
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie.title}
                            className="w-64 md:w-80 rounded-lg shadow-2xl border border-white/10"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex-1 pt-8 md:pt-0">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">{movie.title}</h1>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 mb-6">
                            <span className="flex items-center"><FaStar className="text-yellow-400 mr-1" /> {movie.vote_average?.toFixed(1)}</span>
                            <span className="flex items-center"><FaCalendar className="mr-1" /> {movie.release_date?.split('-')[0]}</span>
                            <span className="flex items-center"><FaClock className="mr-1" /> {movie.runtime || 'N/A'} min</span>
                            <div className="flex gap-2">
                                {movie.genres?.map(g => (
                                    <span key={g.id} className="px-2 py-1 bg-secondary rounded-full text-xs border border-slate-600">
                                        {g.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-4 mb-8">
                            <Button className="flex items-center px-8 py-3 text-lg">
                                <FaPlay className="mr-2" /> Play Trailer
                            </Button>

                            <Button
                                variant={isFavorite ? "primary" : "secondary"}
                                className="flex items-center px-8 py-3 text-lg"
                                onClick={handleToggleFavorite}
                            >
                                {isFavorite ? <FaCheck className="mr-2" /> : <FaPlus className="mr-2" />}
                                {isFavorite ? 'In My List' : 'Add to List'}
                            </Button>

                            <Button
                                variant="outline"
                                className="flex items-center px-4 py-3 text-lg"
                                onClick={() => setShowRatingModal(!showRatingModal)}
                            >
                                <FaStar className={userRating > 0 ? "text-yellow-400 mr-2" : "text-gray-400 mr-2"} />
                                {userRating > 0 ? `Rated ${userRating}` : 'Rate'}
                            </Button>
                        </div>

                        {/* Rating Modal/Popover */}
                        {showRatingModal && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-secondary p-4 rounded-lg border border-slate-700 mb-6 inline-block"
                            >
                                <p className="mb-2 text-sm text-gray-300">Rate this movie:</p>
                                <div className="flex space-x-2">
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                                        <button
                                            key={star}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            onClick={() => handleRate(star)}
                                            className="focus:outline-none transition-transform hover:scale-125"
                                        >
                                            <FaStar
                                                size={20}
                                                className={star <= (hoverRating || userRating) ? "text-yellow-400" : "text-gray-600"}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        <h3 className="text-xl font-bold mb-2 text-gray-200">Overview</h3>
                        <p className="text-gray-400 leading-relaxed max-w-3xl mb-8">
                            {movie.overview}
                        </p>

                        {/* Cast & Crew */}
                        {movie.credits?.cast?.length > 0 && (
                            <div className="mb-8">
                                <h3 className="text-xl font-bold mb-4 text-gray-200">Top Cast</h3>
                                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                                    {movie.credits.cast.slice(0, 10).map(person => (
                                        <div key={person.id} className="flex-shrink-0 w-24 text-center">
                                            <div className="w-24 h-24 mb-2 rounded-full overflow-hidden border-2 border-slate-700">
                                                {person.profile_path ? (
                                                    <img
                                                        src={`https://image.tmdb.org/t/p/w200${person.profile_path}`}
                                                        alt={person.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-slate-800 flex items-center justify-center text-xs text-gray-500">No Image</div>
                                                )}
                                            </div>
                                            <p className="text-xs font-bold text-white truncate">{person.name}</p>
                                            <p className="text-[10px] text-gray-400 truncate">{person.character}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Trailer */}
                        {movie.videos?.results?.length > 0 && (
                            <div className="mb-12">
                                <h3 className="text-xl font-bold mb-4 text-gray-200">Trailer</h3>
                                <div className="aspect-video max-w-3xl bg-black rounded-xl overflow-hidden shadow-2xl border border-slate-800">
                                    {(() => {
                                        const trailer = movie.videos.results.find(v => v.type === 'Trailer' && v.site === 'YouTube') || movie.videos.results[0];
                                        return trailer ? (
                                            <iframe
                                                width="100%"
                                                height="100%"
                                                src={`https://www.youtube.com/embed/${trailer.key}`}
                                                title={trailer.name}
                                                frameBorder="0"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            ></iframe>
                                        ) : (
                                            <div className="flex items-center justify-center h-full text-gray-500">No trailer available</div>
                                        );
                                    })()}
                                </div>
                            </div>
                        )}

                        {/* Recommendations */}
                        {movie.recommendations?.results?.length > 0 && (
                            <div className="mt-12">
                                <h3 className="text-2xl font-bold mb-6">You might also like</h3>
                                <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
                                    {movie.recommendations.results.map(rec => (
                                        <MovieCard key={rec.id} movie={rec} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;

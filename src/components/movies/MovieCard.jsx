import { motion } from 'framer-motion';
import { FaStar, FaPlay, FaPlus, FaCheck } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie, isLarge = false }) => {
    const imageUrl = `https://image.tmdb.org/t/p/${isLarge ? 'w500' : 'w342'}${movie.poster_path}`;

    return (
        <Link to={`/movie/${movie.tmdb_id}`}>
            <motion.div
                className={`relative group cursor-pointer ${isLarge ? 'w-[200px] md:w-[240px]' : 'w-[160px] md:w-[200px]'} flex-shrink-0`}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                transition={{ duration: 0.3 }}
            >
                <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-lg bg-secondary">
                    <img
                        src={imageUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <div className="flex items-center space-x-2 mb-3">
                            <button
                                className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                                onClick={(e) => {
                                    e.preventDefault();
                                    // Play logic or navigate to watch
                                }}
                            >
                                <FaPlay size={12} />
                            </button>
                            <button
                                className="w-8 h-8 rounded-full border-2 border-gray-400 text-white flex items-center justify-center hover:border-white transition-colors"
                                onClick={(e) => {
                                    e.preventDefault();
                                    // Add to favorites logic (would need to pass handler from parent or use context)
                                }}
                            >
                                <FaPlus size={12} />
                            </button>
                        </div>

                        <h3 className="text-white font-bold text-sm mb-1 line-clamp-2">{movie.title}</h3>

                        <div className="flex items-center text-xs text-green-400 font-semibold space-x-2">
                            <span className="flex items-center">
                                <FaStar className="mr-1 text-yellow-400" />
                                {movie.vote_average?.toFixed(1)}
                            </span>
                            <span className="text-gray-400">•</span>
                            <span className="text-gray-300">{movie.release_date?.split('-')[0]}</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

export default MovieCard;

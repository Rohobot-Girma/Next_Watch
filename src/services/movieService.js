import api from '../api/axios';

// Movies
export const getTrendingMovies = async (timeWindow = 'week', page = 1) => {
    const response = await api.get(`/movies/trending/?time_window=${timeWindow}&page=${page}`);
    return response.data;
};

export const getPopularMovies = async (page = 1) => {
    const response = await api.get(`/movies/popular/?page=${page}`);
    return response.data;
};

export const getMoviesList = async (page = 1, filters = {}) => {
    // Construct query string from filters
    const params = new URLSearchParams({ page, ...filters });
    const response = await api.get(`/movies/list/?${params.toString()}`);
    return response.data;
};

export const getMovieDetails = async (id) => {
    // Append recommendations and similar movies to the response if supported, 
    // otherwise we might need separate calls. The docs say "append_to_response" is supported.
    const response = await api.get(`/movies/${id}/?append_to_response=recommendations,similar,credits,videos`);
    return response.data;
};

export const searchMovies = async (query, page = 1) => {
    const response = await api.get(`/movies/search/?query=${query}&page=${page}`);
    return response.data;
};

export const getGenres = async () => {
    const response = await api.get('/movies/genres/');
    return response.data;
};

// Favorites
export const getFavorites = async () => {
    const response = await api.get('/movies/favorites/');
    return response.data;
};

export const addFavorite = async (movieId) => {
    const response = await api.post('/movies/favorites/', { movie_id: movieId });
    return response.data;
};

export const removeFavorite = async (movieId) => {
    const response = await api.delete(`/movies/favorites/${movieId}/remove/`);
    return response.data;
};

// Ratings
export const getUserRatings = async () => {
    const response = await api.get('/movies/ratings/');
    return response.data;
};

export const rateMovie = async (movieId, rating, review = '') => {
    const response = await api.post('/movies/rate/', {
        movie_id: movieId,
        rating,
        review
    });
    return response.data;
};

// Recommendations & Tracking
export const getPersonalizedRecommendations = async (limit = 20) => {
    const response = await api.get(`/recommendations/personalized/?limit=${limit}`);
    return response.data;
};

export const getTrendingRecommendations = async (limit = 20) => {
    const response = await api.get(`/recommendations/trending/?limit=${limit}`);
    return response.data;
};

export const trackInteraction = async (movieId, interactionType = 'view') => {
    // The docs say POST /recommendations/track-interaction/ but don't specify the body payload clearly in the "Try it out" section 
    // other than "No parameters" for query, but usually a POST needs body. 
    // Assuming standard tracking payload: { movie_id, interaction_type } based on context.
    // If the API is strict and takes no body, we'll adjust. But "Track user interaction with a movie" implies we need to send the movie ID.
    // Let's try sending the movie_id.
    try {
        await api.post('/recommendations/track-interaction/', {
            movie_id: movieId,
            interaction_type: interactionType
        });
    } catch (e) {
        console.warn("Tracking failed", e);
    }
};

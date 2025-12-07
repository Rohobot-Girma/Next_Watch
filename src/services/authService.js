import api from '../api/axios';

export const loginUser = async (credentials) => {
    const response = await api.post('/auth/token/', credentials);
    return response.data;
};

export const registerUser = async (userData) => {
    const response = await api.post('/users/register/', userData);
    return response.data;
};

export const logoutUser = async () => {
    const response = await api.post('/users/logout/');
    return response.data;
};

export const fetchUserProfile = async () => {
    const response = await api.get('/users/profile/');
    return response.data;
};

export const changePassword = async (passwordData) => {
    const response = await api.post('/users/change-password/', passwordData);
    return response.data;
};

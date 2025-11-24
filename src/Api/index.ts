import axios from 'axios';

// Tạo instance Axios
const api = axios.create({
    baseURL: 'https://api.themoviedb.org',
});

// Thêm interceptor cho request (tự động thêm Authorization header)
api.interceptors.request.use(
    (config) => {
        const token = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMGNlMjllOGM4Nzg3ZjU5ZDYyMmI4NTJjYzI4YTA5MSIsIm5iZiI6MTc2Mzk1NjAxOS40OTIsInN1YiI6IjY5MjNkNTMzYjY4ZDRjNjM2ZTBiYWM4ZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.RhJ3epom8UbV5a2fIHJsrGIdTAMg4ZWP538Vt6o0zl4'; // thay bằng token thực tế
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;

// // Example apiClient.js
// import axios from 'axios';

// const apiClient = axios.create({
//   baseURL: 'http://localhost:8080', // Your Spring Boot API URL
// });

// // Interceptor to add the token to every request
// export const setupInterceptors = (authContext) => {
//   apiClient.interceptors.request.use(
//     (config) => {
//       const token = authContext.accessToken;
//       if (token) {
//         config.headers['Authorization'] = `Bearer ${token}`;
//       }
//       return config;
//     },
//     (error) => {
//       return Promise.reject(error);
//     }
//   );
// };

// export default apiClient;


// Add this to your apiClient.js
// apiClient.interceptors.response.use(
//   (response) => response, // On successful response, do nothing
//   async (error) => {
//     const originalRequest = error.config;
//     // If the error is 401 and we haven't already tried to refresh
//     if (error.response.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true; // Mark that we've tried to refresh
//       try {
//         // The refresh endpoint uses the HttpOnly cookie, so no data is needed
//         const { data } = await apiClient.post('/auth/refresh');
//         const newAccessToken = data.accessToken;
        
//         // Update the token in your auth context
//         // This part depends on how you manage state (e.g., calling authContext.login)
        
//         // Update the header for the original request and retry it
//         originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
//         return apiClient(originalRequest);
//       } catch (refreshError) {
//         // If refresh fails, log the user out
//         // (e.g., call authContext.logout)
//         return Promise.reject(refreshError);
//       }
//     }
//     return Promise.reject(error);
//   }
// );
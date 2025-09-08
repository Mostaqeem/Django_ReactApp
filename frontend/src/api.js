// First we will write some interceptors to handle the tokens
// it will intercept any request we will be sending to the backend
// and it will automatically add the token to the request headers so that we don't have to do it repeatedly
// axios is a clean way to make HTTP requests in JavaScript
// axios interceptors will check if the user is authenticated

import axios from 'axios';
import { ACCESS_TOKEN } from './constants';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL // This import anything that is specified in the .env file
});


api.interceptors.request.use(  // Takes an arrow function that receives the config object
    (config) => {              // This will look for the access token in localStorage
        const token = localStorage.getItem(ACCESS_TOKEN); // Get the access token from localStorage
        if (token){ // If the token exists, add it to the headers
            config.headers.Authorization = `Bearer ${token}`; // Bearer takes the token and adds it to the Authorization header
        }
        return config; // Return the config object so that the request can be sent

    },
    (error) => { // If there is an error in the request, reject the promised access/authentication token
        return Promise.reject(error);
    }
)

export default api; // Export the api instance so that it can be used in other files

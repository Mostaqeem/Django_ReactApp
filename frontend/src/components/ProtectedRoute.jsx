//opens a wrapper component that checks if the user is authenticated
// a wrapper component is a component that wraps around another component
// if we wrap something in a protected route, it will be checked if the user is authenticated
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import api from '../api';
import { REFRESH_TOKEN, ACCESS_TOKEN } from '../constants';
import { useState, useEffect, use } from 'react';

function ProtectedRoute({ children }) { // Here children refers to the components that are wrapped by this ProtectedRoute component
    // for example children could be <Home />, <Dashboard />, etc.
    // and these components will be wrapper like this:
    // <ProtectedRoute><Home /></ProtectedRoute>
    const [isAuthorized, setIsAuthorized] = useState(null);

    useEffect(() => {
        auth().catch(() => setIsAuthorized(false)) //call auth function to catch any errors
    }, []); //empty dependency array means this effect runs once when the component mounts

    // refresh token function
    const refreshToken = async () => {
        const refreshToken = localStorage.getItem(REFRESH_TOKEN); //get refresh token from local storage
        try {
            const response = await api.post("/api/token/refresh/", {
                refresh: refreshToken
            }); //send refresh token to the server
            if (response.status === 200) {
                localStorage.setItem(ACCESS_TOKEN, response.data.access); //set new access token in local storage
                setIsAuthorized(true); //if the refresh token is valid, the user is authenticated
            } else {
                setIsAuthorized(false); //if not valid, the user is not authenticated
            }

        } catch (error) {
            console.error("Error refreshing token:", error);
            setIsAuthorized(false); //if there is an error, the user is not authenticated
        }
    }

    // for access token
    const auth = async () => {
        const accessToken = localStorage.getItem(ACCESS_TOKEN); //get access token from local storage
        if (!accessToken) {   //if there is no access token, the user is not authenticated
            setIsAuthorized(false);
            return;
        }

        const decoded = jwtDecode(accessToken); //decode the access token
        const tokenExpiration = decoded.exp; //in seconds
        const now = Date.now() / 1000; //current time in seconds
        if (tokenExpiration < now) {//token expiration time should be greater than current time
            //if the access token is expired, we need to refresh it
            await refreshToken();
        } else {
            setIsAuthorized(true); //if the access token is valid, the user is authenticated
        }
    }

    if (isAuthorized === null) {
        return <div><h2>Loading...</h2></div>; //if the authorization status is still being determined, show a loading state
    
        // return <Navigate to="/login" />; //if the authorization status is still being determined, redirect to login}
    }
    return isAuthorized ? children : <Navigate to="/login" />;
}

export default ProtectedRoute;


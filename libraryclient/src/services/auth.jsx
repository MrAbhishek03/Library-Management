import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

// Create AuthContext
const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
    const [accessToken, setAccessToken] = useState(localStorage.getItem("access_token"));
    const [refreshToken, setRefreshToken] = useState(localStorage.getItem("refresh_token"));
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        setLoading(false);
    }, []);


    const storeTokens = (newAccessToken, newRefreshToken) => {
        localStorage.setItem("access_token", newAccessToken);
        localStorage.setItem("refresh_token", newRefreshToken);
        setAccessToken(newAccessToken);
        setRefreshToken(newRefreshToken);
    };

    const logOutUser = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        setAccessToken(null);
        setRefreshToken(null);
        setUserData(null);
    };

    const refreshAccessToken = async () => {
        try {
            const response = await axios.post("http://127.0.0.1:8000/api/token/refresh/ ", {
                refresh: refreshToken,
            });

            if (response.status === 200) {
                storeTokens(response.data.access, refreshToken);
                return response.data.access;
            }
        } catch (error) {
            console.error("Token refresh failed:", error);
            logOutUser();
            return null;
        }
    };


    axios.interceptors.request.use(
        (config) => {
            if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
            return config;
        },
        (error) => Promise.reject(error)
    );


    axios.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;

            if (error.response?.status === 401 && refreshToken && !originalRequest._retry) {
                originalRequest._retry = true;
                const newAccessToken = await refreshAccessToken();

                if (newAccessToken) {
                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    return axios(originalRequest);
                }
            }

            return Promise.reject(error);
        }
    );

    const contextData = {
    accessToken,
    refreshToken,
    userData,
    loading,
    storeTokens,
    logOutUser,
    refreshAccessToken,
    // bookingData,
    // setBookingData,
  };

  return <AuthContext.Provider value={contextData}>{children}</AuthContext.Provider>;



}



export const useAuth = () => useContext(AuthContext);

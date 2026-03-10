import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import useAuth from "./UseAuth";
import { auth } from "../firebase/firebase.config";

const axiosSecure = axios.create({
  baseURL: "https://zap-shift-server-mauve.vercel.app",
});

const useAxiosSecure = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // request interceptor that adds firebase id token when available
    const reqInterceptor = axiosSecure.interceptors.request.use(
      async (config) => {
        try {
          if (auth.currentUser) {
            const idToken = await auth.currentUser.getIdToken();
            if (idToken) {
              config.headers = config.headers || {};
              config.headers.Authorization = `Bearer ${idToken}`;
            }
          }
        } catch (e) {
          // do not block the request if token retrieval fails
          console.error("Failed to get id token:", e.message);
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseInterceptor = axiosSecure.interceptors.response.use(
      (response) => response,
      (error) => {
        const statusCode = error?.response?.status;
        if (statusCode === 401 || statusCode === 403) {
          // if unauthorized, sign out and redirect to login
          if (logOut) {
            logOut().then(() => navigate("/login"));
          } else {
            navigate("/login");
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axiosSecure.interceptors.request.eject(reqInterceptor);
      axiosSecure.interceptors.response.eject(responseInterceptor);
    };
  }, [user, logOut, navigate]);

  return axiosSecure;
};

export default useAxiosSecure;

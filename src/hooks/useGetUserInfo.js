import { useState, useEffect } from "react";

export const useGetUserInfo = () => {
    // 1. Initialize state directly from localStorage
    const [userInfo, setUserInfo] = useState(() => {
        return JSON.parse(localStorage.getItem("auth")) || { name: "", profilePhoto: "", userID: null, isAuth: false };
    });

    useEffect(() => {
        // 2. Check for fresh credentials when the hook mounts
        const currentAuthData = JSON.parse(localStorage.getItem("auth"));
        if (currentAuthData) {
            setUserInfo(currentAuthData);
        }
    }, []); // Clean, safe, and ESLint is completely happy now!

    return { 
        name: userInfo.name, 
        profilePhoto: userInfo.profilePhoto, 
        userID: userInfo.userID, 
        isAuth: userInfo.isAuth 
    };
};
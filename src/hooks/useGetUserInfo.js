import { useState, useEffect } from "react";

export const useGetUserInfo = () => {
    // 1. Initialize state directly from localStorage
    const [userInfo, setUserInfo] = useState(() => {
        return JSON.parse(localStorage.getItem("auth")) || { name: "", profilePhoto: "", userID: null, isAuth: false };
    });

    useEffect(() => {
        // 2. Check for fresh credentials when the hook mounts
        const currentAuthData = JSON.parse(localStorage.getItem("auth"));
        if (currentAuthData && currentAuthData.userID !== userInfo.userID) {
            setUserInfo(currentAuthData);
        }
    }, []); // Runs on mount to catch the transition from the login redirect

    return { 
        name: userInfo.name, 
        profilePhoto: userInfo.profilePhoto, 
        userID: userInfo.userID, 
        isAuth: userInfo.isAuth 
    };
};
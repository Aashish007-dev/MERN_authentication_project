import { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";


export const AppContext = createContext();

export const AppContextProvider = (props) => {

    axios.defaults.withCredentials = true;
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState(null);

    const getAuthSate = async () => {
        try {
            const {data} = await axios.get(`${backendUrl}/api/auth/is-auth`, {
                withCredentials: true
            });
            if(data.success){
                setIsLoggedIn(true);
                getUserData();
            }else{
                setIsLoggedIn(false);
            }
            
        } catch (error) {
            toast.error(error.response.data.message);
        }
    }

    const getUserData = async () => {
        try {
            const {data} = await axios.get(`${backendUrl}/api/user/get-user-data`, {
                withCredentials: true
            });
            data.success ? setUserData(data.user) : toast.error(data.message);
            
        } catch (error) {
            toast.error(error.response.data.message);
        }
    }

    useEffect(() => {
        getAuthSate();  
    }, []);
    
    const value = {
        backendUrl,
        isLoggedIn,
        setIsLoggedIn,
        userData,
        setUserData,
        getUserData 
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

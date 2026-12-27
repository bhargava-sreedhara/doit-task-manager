
import { createContext, useContext, useEffect, useState } from "react";

const AuthProvider = createContext();

function AuthContext({children}) {

    const [currentUser, setCurrentUser] = useState(null);
    const [ authLoading,setAuthLoading ] = useState(true);

    const login = async(user) =>
    {
        setCurrentUser(user);
        localStorage.setItem("tasksUser",JSON.stringify(user));
    }

    const logout = async() => {
        setCurrentUser(null);
        localStorage.removeItem("tasksUser");
        localStorage.removeItem("taskFilters");
    };

    useEffect(()=>{
        const userInStorage = localStorage.getItem("tasksUser");
        if( userInStorage )
        {
            setCurrentUser(JSON.parse(userInStorage));
        }
        setAuthLoading(false);
    },[])

    return (

        <AuthProvider.Provider
                value={{
                    currentUser,
                    authLoading,
                    login,
                    logout
                }}
            >
                {children}
        </AuthProvider.Provider>

    )
}

export default AuthContext;

export const useAuth = () => useContext(AuthProvider);

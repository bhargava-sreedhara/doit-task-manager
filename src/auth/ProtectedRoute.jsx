import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useCommunications } from "../context/MessagesContext";
import { useEffect } from "react";

function ProtectedRoute( {children} ) {

    const { currentUser,authLoading } = useAuth();
    const { setMessage1,setRedirectToTasks } = useCommunications();

    useEffect(() => {
        if (!authLoading && !currentUser) {
            setMessage1("Please login to view tasks.");
            setRedirectToTasks(true);
        }
    }, [authLoading, currentUser, setMessage1, setRedirectToTasks]);    

    if( authLoading )
    {
        return <div className="mt-5">Loading...</div>
    }
    if( ! currentUser )
    {
        return <Navigate to="/login" replace />
    }

    return children;
}

export default ProtectedRoute;

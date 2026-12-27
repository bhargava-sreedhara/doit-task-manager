
import { createContext, useContext, useState } from "react"

export const communicationsContext = createContext();

function MessagesContext({children}) {
    const [ message1,setMessage1 ] = useState("");
    const [ redirectToTasks,setRedirectToTasks ] = useState(false);

    return (
        <communicationsContext.Provider
            value={
                {message1,setMessage1,redirectToTasks,setRedirectToTasks}
            }>
            {children}
        </communicationsContext.Provider>
    )
}

export default MessagesContext;

export const useCommunications = () => useContext(communicationsContext);
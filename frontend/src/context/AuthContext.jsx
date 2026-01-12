import { createContext, useContext, useState } from "react";


export const AuthContext = createContext()


export const AuthContextProvider = ({ children }) => {

    const [authUser, setAuthUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("chat-user"));
        } catch (error) {
            return null;
        }
    });

    return <AuthContext.Provider value={{ authUser, setAuthUser }}>
        {children}
    </AuthContext.Provider>
}


export const useAuthContext = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error("useAuthContext must be used inside AuthContextProvider");
  }
  return context;
};
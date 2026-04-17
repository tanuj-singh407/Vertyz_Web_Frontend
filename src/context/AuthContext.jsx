import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// export default const 
export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [openLoginModel, setOpenLoginModel] = useState(false)
    const [tokenPresent, setTokenPresent] = useState(null)
    const [isAuthReady, setIsAuthReady] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search)
        const urlToken = params.get("token")

        if (urlToken) {
            // ✅ Save token from Google redirect
            localStorage.setItem("token", urlToken)
            setTokenPresent(urlToken)

            // ✅ Clean URL (remove token from address bar)
            // window.history.replaceState({}, document.title, window.location.pathname);
        }
        else {
            const token = localStorage.getItem("token")
            if (token) {
                setTokenPresent(token)
            }
        }

        setIsAuthReady(true)

    }, [])

    const login = (loginToken) => {
        localStorage.setItem("token", loginToken)
        setTokenPresent(loginToken)
    }

    const logout = () => {
        localStorage.removeItem("token")
        setTokenPresent(null)

    }


    return (
        <AuthContext.Provider value={{ openLoginModel, setOpenLoginModel, login, logout, tokenPresent, isAuthReady }}>
            {children}
        </AuthContext.Provider>
    )
}
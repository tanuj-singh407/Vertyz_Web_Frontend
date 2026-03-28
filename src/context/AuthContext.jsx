import { createContext, useState } from "react";

// export default const 
export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [openLoginModel, setOpenLoginModel] = useState(false)

    return (
        <AuthContext.Provider value={{ openLoginModel, setOpenLoginModel }}>
            {children}
        </AuthContext.Provider>
    )
}
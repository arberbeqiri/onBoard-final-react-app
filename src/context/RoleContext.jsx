import { createContext, useState } from 'react'

export const RoleContext = createContext()

const loadUser = () => {
    const saved = localStorage.getItem('currentUser')
    if (saved) {
        return JSON.parse(saved)
    }
    return null
}

function RoleProvider({ children }) {
    const [user, setUser] = useState(loadUser)
    const role = user ? user.role : ''

    const login = (email, userRole) => {
        const newUser = { email: email, role: userRole }
        localStorage.setItem('currentUser', JSON.stringify(newUser))
        setUser(newUser)
    }

    const logout = () => {
        localStorage.removeItem('currentUser')
        setUser(null)
    }

    return (
        <RoleContext.Provider value={{ user, role, login, logout }}>
            {children}
        </RoleContext.Provider>
    )
}

export default RoleProvider
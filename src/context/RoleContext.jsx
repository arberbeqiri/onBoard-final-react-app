import { createContext, useState } from 'react'

export const RoleContext = createContext()

function RoleProvider({ children }) {
    const [role, setRole] = useState('Company')

    return (
        <RoleContext.Provider value={{ role, setRole }}>
            {children}
        </RoleContext.Provider>
    )
}

export default RoleProvider
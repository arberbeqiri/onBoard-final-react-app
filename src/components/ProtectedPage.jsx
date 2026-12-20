import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'

function ProtectedPage({ children }) {
    const { user } = useContext(RoleContext)

    if (!user) {
        return <Navigate to="/login" />
    }

    return children
}

export default ProtectedPage
import { useContext } from 'react'
import { RoleContext } from '../context/RoleContext'

function Header() {
    const { user, logout } = useContext(RoleContext)

    return (
        <div className="header">
            <div>
                <p className="small-title">OnBoard</p>
                <h1>Hiring Tracker</h1>
                <p className="subtitle">find the right people for your company</p>
            </div>
            <div className="p-4 bg-white rounded-xl text-sm">
                <p className="font-bold">{user.email}</p>
                <p className="mb-2 text-gray-500">{user.role}</p>
                <button
                    onClick={logout}
                    className="font-bold text-indigo-600 cursor-pointer hover:underline"
                >
                    Log out
                </button>
            </div>
        </div>
    )
}

export default Header
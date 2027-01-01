import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'

function Header() {
    const { user, logout } = useContext(RoleContext)

    return (
        <header className="bg-emerald-950 text-white">
            <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
                <Link to="/" className="font-display text-2xl font-bold">
                    On<span className="text-amber-300">Board</span>
                </Link>

                <div className="flex items-center gap-4 text-sm">
                    <Link to="/board" className="font-semibold hover:underline">Board</Link>
                    <Link to="/jobs" className="font-semibold hover:underline">Jobs</Link>
                    <div className="hidden text-right sm:block">
                        <p className="font-medium">{user.email}</p>
                        <p className="text-emerald-200">{user.role}</p>
                    </div>
                    <button
                        onClick={logout}
                        className="px-4 py-2 border border-emerald-700 rounded-full font-medium cursor-pointer hover:bg-emerald-900"
                    >
                        Log out
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Header
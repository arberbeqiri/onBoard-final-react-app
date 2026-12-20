import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'

function Header() {
    const { user, logout } = useContext(RoleContext)

    return (
        <header className="bg-white border-b border-slate-200">
            <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
                <Link to="/" className="text-xl font-bold text-slate-900">
                    On<span className="text-emerald-700">Board</span>
                </Link>

                <div className="flex items-center gap-4 text-sm">
                    <div className="hidden text-right sm:block">
                        <p className="font-medium text-slate-900">{user.email}</p>
                        <p className="text-slate-500">{user.role}</p>
                    </div>
                    <button
                        onClick={logout}
                        className="px-3 py-2 border border-slate-300 rounded-md font-medium text-slate-700 cursor-pointer hover:bg-slate-100"
                    >
                        Log out
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Header
import { useContext, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'
import SidePanel from '../components/SidePanel'

const loadUsers = () => {
    const saved = localStorage.getItem('users')
    if (saved) {
        return JSON.parse(saved)
    }
    return []
}

function Login() {
    const { login } = useContext(RoleContext)
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        const users = loadUsers()
        const account = users.find(u =>
            u.email === email.trim().toLowerCase() && u.password === password
        )

        if (!account) {
            setError('Wrong email or password.')
            return
        }

        login(account.email, account.role)
        navigate('/board')
    }

    return (
        <div className="min-h-screen grid bg-white lg:grid-cols-2">
            <SidePanel />

            <div className="flex flex-col items-center justify-center p-5">
                <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
                    <Link
                        to="/"
                        className="self-start mb-4 px-4 py-2 border border-slate-300 rounded-full text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                        ← Go back
                    </Link>

                    <h1 className="mb-2 font-display text-4xl font-bold text-slate-900">Log in</h1>

                    <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
                        Email
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            className="px-4 py-3 border border-slate-300 rounded-xl font-normal text-slate-900"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
                        Password
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Your password"
                            className="px-4 py-3 border border-slate-300 rounded-xl font-normal text-slate-900"
                        />
                    </label>

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <button
                        type="submit"
                        className="px-4 py-3 bg-emerald-700 text-white font-semibold rounded-full cursor-pointer hover:bg-emerald-800"
                    >
                        Log in
                    </button>

                    <p className="text-sm text-slate-500">
                        No account yet?{' '}
                        <Link to="/register" className="font-medium text-emerald-700 hover:underline">
                            Register
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default Login
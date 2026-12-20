import { useContext, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'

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
        <div className="min-h-screen flex items-center justify-center p-5 bg-linear-to-br from-blue-100 to-violet-100">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm flex flex-col gap-4 p-8 bg-white rounded-2xl shadow-md"
            >
                <h1 className="text-2xl font-bold">Log in</h1>

                <label className="flex flex-col gap-1 text-sm font-bold">
                    Email
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="p-3 border border-gray-200 rounded-lg font-normal"
                    />
                </label>

                <label className="flex flex-col gap-1 text-sm font-bold">
                    Password
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Your password"
                        className="p-3 border border-gray-200 rounded-lg font-normal"
                    />
                </label>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                    type="submit"
                    className="p-3 bg-indigo-600 text-white font-bold rounded-lg cursor-pointer hover:bg-indigo-700"
                >
                    Log in
                </button>

                <p className="text-sm text-gray-500">
                    No account yet?{' '}
                    <Link to="/register" className="font-bold text-indigo-600 hover:underline">
                        Register
                    </Link>
                </p>
            </form>
        </div>
    )
}

export default Login
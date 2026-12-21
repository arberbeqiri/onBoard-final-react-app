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

function Register() {
    const { login } = useContext(RoleContext)
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [userRole, setUserRole] = useState('Job seeker')
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        const users = loadUsers()
        const newEmail = email.trim().toLowerCase()

        if (newEmail === '' || password === '') {
            setError('Please write your email and password.')
            return
        }

        if (password.length < 6) {
            setError('The password needs at least 6 characters.')
            return
        }

        if (users.find(u => u.email === newEmail)) {
            setError('This email already has an account.')
            return
        }

        const newUser = { email: newEmail, password: password, role: userRole }
        localStorage.setItem('users', JSON.stringify([...users, newUser]))

        login(newEmail, userRole)
        navigate('/board')
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-5 bg-slate-50">
            <div className="w-full max-w-sm">
                <Link
                    to="/"
                    className="inline-block px-3 py-2 bg-white border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                    ← Go back
                </Link>
            </div>

            <Link to="/" className="text-2xl font-bold text-slate-900">
                On<span className="text-emerald-700">Board</span>
            </Link>

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm flex flex-col gap-4 p-8 bg-white border border-slate-200 rounded-lg shadow-sm"
            >
                <h1 className="text-xl font-bold text-slate-900">Make an account</h1>

                <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
                    Email
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="px-3 py-2 border border-slate-300 rounded-md font-normal text-slate-900"
                    />
                </label>

                <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
                    Password
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="px-3 py-2 border border-slate-300 rounded-md font-normal text-slate-900"
                    />
                </label>

                <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
                    I am a
                    <select
                        value={userRole}
                        onChange={(e) => setUserRole(e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-md font-normal text-slate-900"
                    >
                        <option value="Job seeker">Job seeker</option>
                        <option value="Company">Company</option>
                    </select>
                </label>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-700 text-white text-sm font-medium rounded-md cursor-pointer hover:bg-emerald-800"
                >
                    Register
                </button>

                <p className="text-sm text-slate-500">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-emerald-700 hover:underline">
                        Log in
                    </Link>
                </p>

                <p className="text-xs text-slate-500">
                    This is a school project. Please don't use a real password.
                </p>
            </form>
        </div>
    )
}

export default Register
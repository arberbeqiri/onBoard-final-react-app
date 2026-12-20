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
        <div className="min-h-screen flex items-center justify-center p-5 bg-linear-to-br from-blue-100 to-violet-100">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm flex flex-col gap-4 p-8 bg-white rounded-2xl shadow-md"
            >
                <h1 className="text-2xl font-bold">Make an account</h1>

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
                        placeholder="At least 6 characters"
                        className="p-3 border border-gray-200 rounded-lg font-normal"
                    />
                </label>

                <label className="flex flex-col gap-1 text-sm font-bold">
                    I am a
                    <select
                        value={userRole}
                        onChange={(e) => setUserRole(e.target.value)}
                        className="p-3 border border-gray-200 rounded-lg font-normal"
                    >
                        <option value="Job seeker">Job seeker</option>
                        <option value="Company">Company</option>
                    </select>
                </label>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                    type="submit"
                    className="p-3 bg-indigo-600 text-white font-bold rounded-lg cursor-pointer hover:bg-indigo-700"
                >
                    Register
                </button>

                <p className="text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link to="/login" className="font-bold text-indigo-600 hover:underline">
                        Log in
                    </Link>
                </p>

                <p className="text-xs text-gray-500">
                    This is a school project. Please don't use a real password.
                </p>
            </form>
        </div>
    )
}

export default Register
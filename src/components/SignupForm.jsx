import { useState } from 'react'

const inputStyle = 'px-3 py-2 border border-slate-300 rounded-md font-normal text-slate-900'
const labelStyle = 'flex flex-col gap-1 text-sm font-medium text-slate-700'

function SignupForm({ onAdd }) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [school, setSchool] = useState('High school')
    const [skills, setSkills] = useState('')
    const [about, setAbout] = useState('')
    const [diploma, setDiploma] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        if (name.trim() === '' || skills.trim() === '') {
            setError('Please write your name and what you know.')
            return
        }

        onAdd({
            id: Date.now(),
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            about: about.trim(),
            school: school,
            skills: skills.trim(),
            diploma: diploma,
            column: 'Applied'
        })

        setName('')
        setEmail('')
        setPhone('')
        setSchool('High school')
        setSkills('')
        setAbout('')
        setDiploma(false)
        setError('')
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mb-8 p-6 bg-white border border-slate-200 rounded-lg"
        >
            <h2 className="text-lg font-semibold text-slate-900">Make your profile</h2>
            <p className="mb-5 text-sm text-slate-500">
                Companies will see you in the Applied column.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
                <label className={labelStyle}>
                    Name
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className={inputStyle}
                    />
                </label>

                <label className={labelStyle}>
                    Email
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className={inputStyle}
                    />
                </label>

                <label className={labelStyle}>
                    Phone
                    <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="044 123 456"
                        className={inputStyle}
                    />
                </label>

                <label className={labelStyle}>
                    School you finished
                    <select
                        value={school}
                        onChange={(e) => setSchool(e.target.value)}
                        className={inputStyle}
                    >
                        <option value="Primary school">Primary school</option>
                        <option value="High school">High school</option>
                        <option value="Vocational school">Vocational school</option>
                        <option value="University">University</option>
                    </select>
                </label>

                <label className={labelStyle}>
                    What do you know?
                    <textarea
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        placeholder="For example: Excel, driving, HTML"
                        rows="3"
                        className={inputStyle}
                    />
                </label>

                <label className={labelStyle}>
                    About me
                    <textarea
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
                        placeholder="A few words about you"
                        rows="3"
                        className={inputStyle}
                    />
                </label>
            </div>

            <label className="flex items-center gap-2 my-5 text-sm text-slate-700">
                <input
                    type="checkbox"
                    checked={diploma}
                    onChange={(e) => setDiploma(e.target.checked)}
                    className="w-4 h-4 accent-emerald-700"
                />
                I have a diploma
            </label>

            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

            <button
                type="submit"
                className="px-4 py-2 bg-emerald-700 text-white text-sm font-medium rounded-md cursor-pointer hover:bg-emerald-800"
            >
                Add me to the board
            </button>
        </form>
    )
}

export default SignupForm
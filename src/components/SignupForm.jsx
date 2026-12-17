import { useState } from 'react'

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
        <form className="signup-form" onSubmit={handleSubmit}>
            <h2>Make your profile</h2>
            <p className="subtitle">Companies will see you in the Applied column.</p>

            <label>
                Name
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                />
            </label>

            <label>
                Email
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                />
            </label>

            <label>
                Phone
                <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="044 123 456"
                />
            </label>

            <label>
                School you finished
                <select value={school} onChange={(e) => setSchool(e.target.value)}>
                    <option value="Primary school">Primary school</option>
                    <option value="High school">High school</option>
                    <option value="Vocational school">Vocational school</option>
                    <option value="University">University</option>
                </select>
            </label>

            <label>
                What do you know?
                <input
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="For example: Excel, driving, HTML"
                />
            </label>

            <label>
                About me
                <textarea
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                    placeholder="A few words about you"
                    rows="3"
                    className="p-2.5 border border-gray-200 rounded-lg text-sm font-normal"
                />
            </label>

            <label className="checkbox">
                <input
                    type="checkbox"
                    checked={diploma}
                    onChange={(e) => setDiploma(e.target.checked)}
                />
                I have a diploma
            </label>

            {error && <p className="error">{error}</p>}

            <button type="submit">Add me to the board</button>
        </form>
    )
}

export default SignupForm
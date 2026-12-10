import { useState } from 'react'

function SignupForm({ onAdd }) {
    const [name, setName] = useState('')
    const [school, setSchool] = useState('High school')
    const [skills, setSkills] = useState('')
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
            school: school,
            skills: skills.trim(),
            diploma: diploma,
            column: 'Applied'
        })

        setName('')
        setSchool('High school')
        setSkills('')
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
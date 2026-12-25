import { useState } from 'react'

const inputStyle = 'px-3 py-2 border border-slate-300 rounded-md font-normal text-slate-900'
const labelStyle = 'flex flex-col gap-1 text-sm font-medium text-slate-700'

function EditForm({ candidate, onSave, onCancel }) {
    const [name, setName] = useState(candidate.name)
    const [email, setEmail] = useState(candidate.email || '')
    const [phone, setPhone] = useState(candidate.phone || '')
    const [school, setSchool] = useState(candidate.school)
    const [skills, setSkills] = useState(candidate.skills)
    const [about, setAbout] = useState(candidate.about || '')
    const [diploma, setDiploma] = useState(candidate.diploma)
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        if (name.trim() === '' || skills.trim() === '') {
            setError('Please write the name and the skills.')
            return
        }

        onSave({
            ...candidate,
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            school: school,
            skills: skills.trim(),
            about: about.trim(),
            diploma: diploma
        })
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="p-6 bg-white border border-slate-200 rounded-lg shadow-sm"
        >
            <h1 className="mb-5 text-xl font-bold text-slate-900">Edit candidate</h1>

            <div className="grid gap-4 sm:grid-cols-2">
                <label className={labelStyle}>
                    Name
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputStyle}
                    />
                </label>

                <label className={labelStyle}>
                    Email
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputStyle}
                    />
                </label>

                <label className={labelStyle}>
                    Phone
                    <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={inputStyle}
                    />
                </label>

                <label className={labelStyle}>
                    School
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
                    Skills
                    <textarea
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        rows="3"
                        className={inputStyle}
                    />
                </label>

                <label className={labelStyle}>
                    About
                    <textarea
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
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
                Has a diploma
            </label>

            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

            <div className="flex gap-3">
                <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-700 text-white text-sm font-medium rounded-md cursor-pointer hover:bg-emerald-800"
                >
                    Save
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-medium rounded-md cursor-pointer hover:bg-slate-100"
                >
                    Cancel
                </button>
            </div>
        </form>
    )
}

export default EditForm
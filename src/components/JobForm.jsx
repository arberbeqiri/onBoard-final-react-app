import { useState } from 'react'

const inputStyle = 'px-4 py-3 border border-slate-300 rounded-xl font-normal text-slate-900'
const labelStyle = 'flex flex-col gap-1 text-sm font-medium text-slate-700'

function JobForm({ onAdd }) {
    const [title, setTitle] = useState('')
    const [company, setCompany] = useState('')
    const [place, setPlace] = useState('')
    const [text, setText] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        if (title.trim() === '' || company.trim() === '' || place.trim() === '' || text.trim() === '') {
            setError('Please fill in everything.')
            return
        }

        onAdd({
            title: title.trim(),
            company: company.trim(),
            place: place.trim(),
            text: text.trim()
        })

        setTitle('')
        setCompany('')
        setPlace('')
        setText('')
        setError('')
    }

    return (
        <form onSubmit={handleSubmit} className="mb-8 p-6 bg-white rounded-2xl shadow-sm">
            <h2 className="mb-5 font-display text-2xl font-bold text-slate-900">Post a job</h2>

            <div className="grid gap-4 sm:grid-cols-3">
                <label className={labelStyle}>
                    Job
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="For example: Driver"
                        className={inputStyle}
                    />
                </label>

                <label className={labelStyle}>
                    Company
                    <input
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your company"
                        className={inputStyle}
                    />
                </label>

                <label className={labelStyle}>
                    Place
                    <input
                        value={place}
                        onChange={(e) => setPlace(e.target.value)}
                        placeholder="For example: Vushtrri"
                        className={inputStyle}
                    />
                </label>
            </div>

            <label className={labelStyle + ' my-4'}>
                About the job
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="What will the person do?"
                    rows="3"
                    className={inputStyle}
                />
            </label>

            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

            <button
                type="submit"
                className="px-6 py-3 bg-emerald-700 text-white font-semibold rounded-full cursor-pointer hover:bg-emerald-800"
            >
                Post job
            </button>
        </form>
    )
}

export default JobForm

import { useState } from 'react'

function InterviewForm({ startDate, onSave }) {
    const [date, setDate] = useState(startDate)

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave(date)
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 mt-3">
            <input
                type="date"
                aria-label="Interview date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-md text-slate-900"
            />
            <button
                type="submit"
                className="px-4 py-2 bg-emerald-700 text-white text-sm font-medium rounded-md cursor-pointer hover:bg-emerald-800"
            >
                Save date
            </button>
        </form>
    )
}

export default InterviewForm
import { useState } from 'react'
import CandidateCard from './CandidateCard'

const boxColors = {
    Applied: 'bg-sky-100 ring-sky-500',
    Interview: 'bg-amber-100 ring-amber-500',
    Hired: 'bg-emerald-100 ring-emerald-500'
}

const dotColors = {
    Applied: 'bg-sky-500',
    Interview: 'bg-amber-500',
    Hired: 'bg-emerald-500'
}

function Column({ title, candidates, onMove }) {
    const [isOver, setIsOver] = useState(false)

    const handleDragOver = (e) => {
        e.preventDefault()
        setIsOver(true)
    }

    const handleDragLeave = (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsOver(false)
        }
    }

    const handleDrop = (e) => {
        const id = Number(e.dataTransfer.getData('text'))
        setIsOver(false)
        onMove(id, title)
    }

    return (
        <div
            className={'p-3 rounded-2xl md:min-h-96 ' + boxColors[title] + (isOver ? ' ring-4' : '')}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <div className="flex items-center gap-2 px-2 pt-1 mb-3">
                <span className={'w-2.5 h-2.5 rounded-full ' + dotColors[title]}></span>
                <h2 className="font-display text-lg font-bold text-slate-900">{title}</h2>
                <span className="ml-auto px-2.5 py-0.5 bg-white rounded-full text-sm font-semibold text-slate-700">
                    {candidates.length}
                </span>
            </div>

            <div className="flex flex-col gap-3">
                {candidates.map(candidate => (
                    <CandidateCard key={candidate.id} candidate={candidate} onMove={onMove} />
                ))}
            </div>

            {candidates.length === 0 && (
                <p className="px-2 py-6 text-center text-sm text-slate-600">No one here yet.</p>
            )}
        </div>
    )
}

export default Column
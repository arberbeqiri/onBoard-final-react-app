import CandidateCard from './CandidateCard'

const dotColors = {
    Applied: 'bg-sky-500',
    Interview: 'bg-amber-500',
    Hired: 'bg-emerald-500'
}

function Column({ title, candidates, onMove }) {
    const handleDrop = (e) => {
        const id = Number(e.dataTransfer.getData('text'))
        onMove(id, title)
    }

    return (
        <div
            className="p-3 bg-slate-200/60 rounded-lg md:min-h-96"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
        >
            <div className="flex items-center gap-2 px-1 mb-3">
                <span className={'w-2 h-2 rounded-full ' + dotColors[title]}></span>
                <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
                <span className="ml-auto text-sm text-slate-500">{candidates.length}</span>
            </div>

            <div className="flex flex-col gap-2">
                {candidates.map(candidate => (
                    <CandidateCard key={candidate.id} candidate={candidate} onMove={onMove} />
                ))}
            </div>
        </div>
    )
}

export default Column
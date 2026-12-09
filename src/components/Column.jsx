import CandidateCard from './CandidateCard'

function Column({ title, candidates, onMove }) {
    const handleDrop = (e) => {
        const id = Number(e.dataTransfer.getData('text'))
        onMove(id, title)
    }

    return (
        <div
            className="column"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
        >
            <h2>{title} ({candidates.length})</h2>
            {candidates.map(candidate => (
                <CandidateCard key={candidate.id} candidate={candidate} />
            ))}
        </div>
    )
}

export default Column
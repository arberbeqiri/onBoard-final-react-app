import React from 'react'


function CandidateCard({ candidate }) {
    return (
        <div
            className="candidate-card"
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text', candidate.id)}
        >
            <div className="candidate-header">
                <div className="avatar">{candidate.name.charAt(0)}</div>
                <div>
                    <h3>{candidate.name}</h3>
                    <p>{candidate.school}</p>
                </div>
            </div>
            <p className={candidate.diploma ? 'diploma-yes' : 'diploma-no'}>
                {candidate.diploma ? 'Has diploma' : 'No diploma'}
            </p>
            <p className="skills">Skills: {candidate.skills}</p>
        </div>
    )
}

export default CandidateCard
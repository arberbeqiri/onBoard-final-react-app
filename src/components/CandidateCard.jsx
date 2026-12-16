import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'

function CandidateCard({ candidate }) {
    const { role } = useContext(RoleContext)
    const navigate = useNavigate()
    const canDrag = role === 'Company'

    return (
        <div
            className={canDrag ? 'candidate-card' : 'candidate-card locked'}
            draggable={canDrag}
            onDragStart={(e) => e.dataTransfer.setData('text', candidate.id)}
            onClick={() => navigate('/candidate/' + candidate.id)}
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
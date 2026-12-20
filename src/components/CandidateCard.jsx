import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'

function CandidateCard({ candidate }) {
    const { role } = useContext(RoleContext)
    const navigate = useNavigate()
    const canDrag = role === 'Company'

    return (
        <div
            className={
                'p-4 bg-white border border-slate-200 rounded-md hover:border-slate-400 hover:shadow-sm ' +
                (canDrag ? 'cursor-grab' : 'cursor-pointer')
            }
            draggable={canDrag}
            onDragStart={(e) => e.dataTransfer.setData('text', candidate.id)}
            onClick={() => navigate('/candidate/' + candidate.id)}
        >
            <h3 className="font-semibold text-slate-900">{candidate.name}</h3>
            <p className="mb-3 text-sm text-slate-500">
                {candidate.school}{candidate.diploma ? ', with diploma' : ', no diploma'}
            </p>
            <p className="text-sm text-slate-700">{candidate.skills}</p>
        </div>
    )
}

export default CandidateCard
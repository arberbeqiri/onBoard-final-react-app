import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'

function CandidateCard({ candidate, onMove }) {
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

            {canDrag && (
                <label
                    onClick={(e) => e.stopPropagation()}
                    className="hidden pointer-coarse:flex items-center gap-2 mt-3 text-sm font-medium text-slate-700"
                >
                    Stage
                    <select
                        value={candidate.column}
                        onChange={(e) => onMove(candidate.id, e.target.value)}
                        className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-md font-normal text-slate-900"
                    >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Hired">Hired</option>
                    </select>
                </label>
            )}
        </div>
    )
}

export default CandidateCard
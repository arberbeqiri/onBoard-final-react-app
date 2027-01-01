import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'
import Avatar from './Avatar'
import { showDate } from '../data/api'

function CandidateCard({ candidate, onMove }) {
    const { role } = useContext(RoleContext)
    const navigate = useNavigate()
    const canDrag = role === 'Company'

    return (
        <div
            className={
                'p-4 bg-white rounded-xl shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ' +
                (canDrag ? 'cursor-grab' : 'cursor-pointer')
            }
            draggable={canDrag}
            onDragStart={(e) => e.dataTransfer.setData('text', candidate.id)}
            onClick={() => navigate('/candidate/' + candidate.id)}
        >
            <div className="flex items-center gap-3 mb-3">
                <Avatar name={candidate.name} column={candidate.column} />
                <div>
                    <h3 className="font-semibold text-slate-900">{candidate.name}</h3>
                    <p className="text-sm text-slate-500">
                        {candidate.school}{candidate.diploma ? ', with diploma' : ', no diploma'}
                    </p>
                </div>
            </div>

            {candidate.job && (
                <p className="mb-3 text-sm text-slate-700">Applied for: {candidate.job}</p>
            )}

            {candidate.column === 'Interview' && candidate.interviewDate && (
                <p className="mb-3 px-3 py-1.5 bg-amber-100 text-amber-900 text-sm font-semibold rounded-md">
                    Interview: {showDate(candidate.interviewDate)}
                </p>
            )}

            <div className="flex flex-wrap gap-1.5">
                {candidate.skills.split(',').map(skill => (
                    <span key={skill} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-sm rounded-md">
                        {skill.trim()}
                    </span>
                ))}
            </div>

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
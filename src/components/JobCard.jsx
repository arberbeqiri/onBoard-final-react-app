import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'

function JobCard({ job, count, onDelete }) {
    const { user, role } = useContext(RoleContext)

    return (
        <div className="flex flex-col p-6 bg-white rounded-2xl shadow-sm">
            <h2 className="font-display text-2xl font-bold text-slate-900">{job.title}</h2>
            <p className="mb-4 text-slate-600">{job.company}, {job.place}</p>
            <p className="mb-6 text-slate-800">{job.text}</p>

            <div className="mt-auto flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-600">
                    {count === 1 ? '1 person applied' : count + ' people applied'}
                </p>

                {role === 'Job seeker' && (
                    <Link
                        to={'/apply/' + job.id}
                        className="px-5 py-2 bg-emerald-700 text-white font-semibold rounded-full hover:bg-emerald-800"
                    >
                        Apply
                    </Link>
                )}

                {job.owner === user.email && role === 'Company' && (
                    <button
                        onClick={() => onDelete(job)}
                        className="px-5 py-2 border border-red-300 text-red-700 font-medium rounded-full cursor-pointer hover:bg-red-50"
                    >
                        Delete job
                    </button>
                )}
            </div>
        </div>
    )
}

export default JobCard
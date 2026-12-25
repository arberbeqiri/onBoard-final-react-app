import { useContext, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'
import Header from '../components/Header'
import EditForm from '../components/EditForm'
import startCandidates from '../data/Candidates'

const sectionStyle = 'grid gap-2 py-6 border-t border-slate-200 sm:grid-cols-4'
const titleStyle = 'text-sm font-semibold text-slate-500'

function Profile() {
    const { id } = useParams()
    const { role } = useContext(RoleContext)
    const navigate = useNavigate()
    const [editing, setEditing] = useState(false)

    let candidates = startCandidates
    const saved = localStorage.getItem('candidates')
    if (saved) {
        candidates = JSON.parse(saved)
    }

    const candidate = candidates.find(c => c.id === Number(id))

    const deleteCandidate = () => {
        if (!window.confirm('Delete ' + candidate.name + '? This cannot be undone.')) {
            return
        }

        const newList = candidates.filter(c => c.id !== candidate.id)
        localStorage.setItem('candidates', JSON.stringify(newList))
        navigate('/board')
    }

    const saveCandidate = (changed) => {
        const newList = candidates.map(c => c.id === changed.id ? changed : c)
        localStorage.setItem('candidates', JSON.stringify(newList))
        setEditing(false)
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />
            <main className="max-w-3xl mx-auto px-5 py-8">
                <Link to="/board" className="inline-block mb-5 text-sm font-medium text-emerald-700 hover:underline">
                    ← Back to the board
                </Link>

                {!candidate && (
                    <p className="p-6 text-center text-slate-500 bg-white border border-slate-200 rounded-lg">
                        This candidate does not exist.
                    </p>
                )}

                {candidate && editing && (
                    <EditForm
                        candidate={candidate}
                        onSave={saveCandidate}
                        onCancel={() => setEditing(false)}
                    />
                )}

                {candidate && !editing && (
                    <div className="px-6 py-8 bg-white border border-slate-200 rounded-lg shadow-sm sm:px-10">
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-8">
                            <div>
                                <h1 className="text-3xl font-bold text-slate-900">{candidate.name}</h1>
                                <p className="mt-2 text-sm text-slate-600">{candidate.email || 'No email added'}</p>
                                <p className="text-sm text-slate-600">{candidate.phone || 'No phone added'}</p>
                            </div>
                            <span className="px-3 py-1 bg-slate-100 text-slate-800 text-sm font-medium rounded-full">
                                Stage: {candidate.column}
                            </span>
                        </div>

                        <div className={sectionStyle}>
                            <h2 className={titleStyle}>About me</h2>
                            <p className="text-slate-800 sm:col-span-3">{candidate.about || 'Nothing added yet.'}</p>
                        </div>

                        <div className={sectionStyle}>
                            <h2 className={titleStyle}>Education</h2>
                            <div className="sm:col-span-3">
                                <p className="font-semibold text-slate-900">{candidate.school}</p>
                                <p className="text-sm text-slate-600">
                                    {candidate.diploma ? 'Finished with a diploma' : 'No diploma'}
                                </p>
                            </div>
                        </div>

                        <div className={sectionStyle}>
                            <h2 className={titleStyle}>Skills</h2>
                            <ul className="flex flex-wrap gap-2 sm:col-span-3">
                                {candidate.skills.split(',').map(skill => (
                                    <li key={skill} className="px-3 py-1 bg-slate-100 text-slate-800 text-sm rounded-md">
                                        {skill.trim()}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {role === 'Company' && (
                            <div className="flex flex-wrap gap-3 pt-6 border-t border-slate-200">
                                <button
                                    onClick={() => setEditing(true)}
                                    className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-medium rounded-md cursor-pointer hover:bg-slate-100"
                                >
                                    Edit candidate
                                </button>
                                <button
                                    onClick={deleteCandidate}
                                    className="px-4 py-2 border border-red-300 text-red-700 text-sm font-medium rounded-md cursor-pointer hover:bg-red-50"
                                >
                                    Delete candidate
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    )
}

export default Profile
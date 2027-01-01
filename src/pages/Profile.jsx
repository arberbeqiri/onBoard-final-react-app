import { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'
import Header from '../components/Header'
import EditForm from '../components/EditForm'
import Avatar from '../components/Avatar'
import InterviewForm from '../components/InterviewForm'
import { url, readAnswer, showDate } from '../data/api'

const sectionStyle = 'grid gap-2 py-6 border-t border-slate-200 sm:grid-cols-4'
const titleStyle = 'text-sm font-semibold text-slate-500'

const topColors = {
    Applied: 'bg-sky-100',
    Interview: 'bg-amber-100',
    Hired: 'bg-emerald-100'
}

function Profile() {
    const { id } = useParams()
    const { role } = useContext(RoleContext)
    const navigate = useNavigate()
    const [editing, setEditing] = useState(false)
    const [candidate, setCandidate] = useState(null)
    const [message, setMessage] = useState('Loading...')

    useEffect(() => {
        fetch(url + '/' + id)
            .then(readAnswer)
            .then(data => setCandidate(data))
            .catch(() => setMessage('This candidate does not exist, or the server is off.'))
    }, [id])

    const deleteCandidate = () => {
        if (!window.confirm('Delete ' + candidate.name + '? This cannot be undone.')) {
            return
        }

        fetch(url + '/' + candidate.id, { method: 'DELETE' })
            .then(readAnswer)
            .then(() => navigate('/board'))
            .catch(() => window.alert('Not deleted. Is the server on?'))
    }

    const saveCandidate = (changed) => {
        fetch(url + '/' + changed.id, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(changed)
        })
            .then(readAnswer)
            .then(data => {
                setCandidate(data)
                setEditing(false)
            })
            .catch(() => window.alert('Not saved. Is the server on?'))
    }

    const saveDate = (date) => {
        fetch(url + '/' + candidate.id, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ interviewDate: date })
        })
            .then(readAnswer)
            .then(data => setCandidate(data))
            .catch(() => window.alert('Not saved. Is the server on?'))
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
                        {message}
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
                    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                        <div className={'px-6 py-8 flex flex-wrap items-center gap-5 sm:px-10 ' + topColors[candidate.column]}>
                            <Avatar name={candidate.name} column={candidate.column} size="big" />
                            <div>
                                <h1 className="font-display text-4xl font-bold text-slate-900">{candidate.name}</h1>
                                <p className="mt-1 text-slate-700">{candidate.email || 'No email added'}</p>
                                <p className="text-slate-700">{candidate.phone || 'No phone added'}</p>
                            </div>
                            <span className="px-4 py-1.5 bg-white text-slate-900 text-sm font-semibold rounded-full sm:ml-auto">
                                Stage: {candidate.column}
                            </span>
                        </div>

                        <div className="px-6 pt-2 pb-8 sm:px-10">
                            <div className="grid gap-2 py-6 sm:grid-cols-4">
                                <h2 className={titleStyle}>About me</h2>
                                <p className="text-slate-800 sm:col-span-3">{candidate.about || 'Nothing added yet.'}</p>
                            </div>

                            {candidate.job && (
                                <div className={sectionStyle}>
                                    <h2 className={titleStyle}>Applied for</h2>
                                    <p className="font-semibold text-slate-900 sm:col-span-3">{candidate.job}</p>
                                </div>
                            )}

                            {candidate.column === 'Interview' && (
                                <div className={sectionStyle}>
                                    <h2 className={titleStyle}>Interview</h2>
                                    <div className="sm:col-span-3">
                                        <p className="font-semibold text-slate-900">
                                            {candidate.interviewDate ? showDate(candidate.interviewDate) : 'No date yet'}
                                        </p>
                                        {role === 'Company' && (
                                            <InterviewForm
                                                startDate={candidate.interviewDate || ''}
                                                onSave={saveDate}
                                            />
                                        )}
                                    </div>
                                </div>
                            )}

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
                    </div>
                )}
            </main>
        </div>
    )
}

export default Profile
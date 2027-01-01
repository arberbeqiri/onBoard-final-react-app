import { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { RoleContext } from '../context/RoleContext'
import Header from '../components/Header'
import SignupForm from '../components/SignupForm'
import { url, jobsUrl, readAnswer } from '../data/api'

function Apply() {
    const { id } = useParams()
    const { role } = useContext(RoleContext)
    const navigate = useNavigate()
    const [job, setJob] = useState(null)
    const [message, setMessage] = useState('Loading...')

    useEffect(() => {
        fetch(jobsUrl + '/' + id)
            .then(readAnswer)
            .then(data => setJob(data))
            .catch(() => setMessage('This job does not exist, or the server is off.'))
    }, [id])

    const apply = (candidate) => {
        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...candidate, appliedTo: job.id, job: job.title })
        })
            .then(readAnswer)
            .then(() => navigate('/board'))
            .catch(() => window.alert('Not sent. Is the server on?'))
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />
            <main className="max-w-3xl mx-auto px-5 py-8">
                <Link to="/jobs" className="inline-block mb-5 text-sm font-medium text-emerald-700 hover:underline">
                    ← Back to the jobs
                </Link>

                {!job && (
                    <p className="p-6 text-center text-slate-500 bg-white border border-slate-200 rounded-lg">
                        {message}
                    </p>
                )}

                {job && (
                    <div className="mb-5 p-6 bg-sky-100 rounded-2xl">
                        <h1 className="font-display text-4xl font-bold text-slate-900">{job.title}</h1>
                        <p className="mb-3 text-slate-700">{job.company}, {job.place}</p>
                        <p className="text-slate-800">{job.text}</p>
                    </div>
                )}

                {job && role === 'Job seeker' && <SignupForm onAdd={apply} />}

                {job && role === 'Company' && (
                    <p className="text-slate-600">Only job seekers can apply.</p>
                )}
            </main>
        </div>
    )
}

export default Apply
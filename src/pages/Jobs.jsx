import { useContext, useEffect, useState } from 'react'
import { RoleContext } from '../context/RoleContext'
import Header from '../components/Header'
import JobForm from '../components/JobForm'
import JobCard from '../components/JobCard'
import { url, jobsUrl, readAnswer } from '../data/api'

function Jobs() {
    const { user, role } = useContext(RoleContext)
    const [jobs, setJobs] = useState([])
    const [candidates, setCandidates] = useState([])
    const [error, setError] = useState(false)

    useEffect(() => {
        fetch(jobsUrl)
            .then(readAnswer)
            .then(data => setJobs(data))
            .catch(() => setError(true))

        fetch(url)
            .then(readAnswer)
            .then(data => setCandidates(data))
            .catch(() => setError(true))
    }, [])

    const addJob = (job) => {
        fetch(jobsUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...job, owner: user.email })
        })
            .then(readAnswer)
            .then(data => setJobs([...jobs, data]))
            .catch(() => setError(true))
    }

    const deleteJob = (job) => {
        if (!window.confirm('Delete the job ' + job.title + '? This cannot be undone.')) {
            return
        }

        fetch(jobsUrl + '/' + job.id, { method: 'DELETE' })
            .then(readAnswer)
            .then(() => setJobs(jobs.filter(j => j.id !== job.id)))
            .catch(() => setError(true))
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />
            <div className="bg-emerald-950 text-white">
                <div className="max-w-6xl mx-auto px-5 pt-6 pb-10">
                    <h1 className="mb-2 font-display text-4xl font-bold sm:text-5xl">Jobs</h1>
                    <p className="max-w-md text-emerald-100">
                        {role === 'Company'
                            ? 'Post a job and see how many people applied.'
                            : 'Find a job you like and apply with your profile.'}
                    </p>
                </div>
            </div>

            <main className="max-w-6xl mx-auto px-5 py-8">
                {error && (
                    <p className="mb-5 p-4 bg-red-50 border border-red-300 text-red-800 rounded-lg">
                        Something went wrong with the server. Open a second terminal,
                        run npm run server, and refresh the page.
                    </p>
                )}

                {role === 'Company' && <JobForm onAdd={addJob} />}

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {jobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            count={candidates.filter(c => c.appliedTo === job.id).length}
                            onDelete={deleteJob}
                        />
                    ))}
                </div>
            </main>
        </div>
    )
}

export default Jobs
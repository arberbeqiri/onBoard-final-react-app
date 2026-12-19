import { useParams, Link } from 'react-router-dom'
import Header from '../components/Header'
import startCandidates from '../data/Candidates'

function Profile() {
    const { id } = useParams()

    let candidates = startCandidates
    const saved = localStorage.getItem('candidates')
    if (saved) {
        candidates = JSON.parse(saved)
    }

    const candidate = candidates.find(c => c.id === Number(id))

    if (!candidate) {
        return (
            <div className="app">
                <Header />
                <Link to="/board" className="inline-block mb-5 text-sm font-bold text-indigo-600 hover:underline">
                    ← Back to the board
                </Link>
                <p className="p-4 text-center text-gray-500 bg-white border border-gray-200 rounded-lg">
                    This candidate does not exist.
                </p>
            </div>
        )
    }

    const initials = candidate.name.split(' ').map(word => word.charAt(0)).join('')
    const skills = candidate.skills.split(',')

    return (
        <div className="app">
            <Header />
            <Link to="/board" className="inline-block mb-5 text-sm font-bold text-indigo-600 hover:underline">
                ← Back to the board
            </Link>

            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="flex items-center gap-6 p-8 bg-indigo-600 text-white">
                    <div className="w-20 h-20 flex items-center justify-center bg-white text-indigo-600 text-3xl font-bold rounded-full">
                        {initials}
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold">{candidate.name}</h2>
                        <p className="text-indigo-100">Job seeker</p>
                        <p className="mt-2 text-sm text-indigo-100">
                            {candidate.email || 'No email added'} · {candidate.phone || 'No phone added'}
                        </p>
                    </div>
                </div>

                <div className="p-8">
                    <h3 className="mb-3 pb-2 border-b border-gray-200 text-sm font-bold text-indigo-600 uppercase">
                        About me
                    </h3>
                    <p className="mb-6 text-gray-700">
                        {candidate.about || 'Nothing added yet.'}
                    </p>

                    <h3 className="mb-3 pb-2 border-b border-gray-200 text-sm font-bold text-indigo-600 uppercase">
                        Education
                    </h3>
                    <p className="font-bold">{candidate.school}</p>
                    <p className={candidate.diploma ? 'mb-6 text-sm text-green-600' : 'mb-6 text-sm text-red-600'}>
                        {candidate.diploma ? 'Finished with a diploma' : 'No diploma'}
                    </p>

                    <h3 className="mb-3 pb-2 border-b border-gray-200 text-sm font-bold text-indigo-600 uppercase">
                        Skills
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                        {skills.map(skill => (
                            <span key={skill} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-sm rounded-full">
                                {skill.trim()}
                            </span>
                        ))}
                    </div>

                    <h3 className="mb-3 pb-2 border-b border-gray-200 text-sm font-bold text-indigo-600 uppercase">
                        Application
                    </h3>
                    <p>
                        Stage: <span className="font-bold">{candidate.column}</span>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Profile
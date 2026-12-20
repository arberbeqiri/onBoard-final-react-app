import { Link } from 'react-router-dom'

const features = [
    {
        title: 'For job seekers',
        text: 'Make a profile like a CV with your school, your diploma and what you know.'
    },
    {
        title: 'For companies',
        text: 'See every candidate and move them from Applied to Interview to Hired.'
    },
    {
        title: 'Always saved',
        text: 'Everything stays saved in your browser, even after you close the page.'
    }
]

function Landing() {
    return (
        <div className="min-h-screen bg-linear-to-br from-blue-100 to-violet-100">
            <div className="max-w-5xl mx-auto px-5 py-10">
                <nav className="flex items-center justify-between mb-16">
                    <p className="text-xl font-bold text-indigo-600">OnBoard</p>
                    <Link
                        to="/board"
                        className="px-4 py-2 bg-white text-indigo-600 text-sm font-bold rounded-lg hover:bg-indigo-50"
                    >
                        Open the board
                    </Link>
                </nav>

                <div className="max-w-2xl mb-16">
                    <h1 className="mb-4 text-5xl font-bold text-gray-900">
                        Find the right people for your company
                    </h1>
                    <p className="mb-8 text-lg text-gray-600">
                        OnBoard is a simple hiring tracker for small companies. People looking
                        for a job make a profile with their school, diploma and skills.
                        Companies follow them from Applied to Interview to Hired.
                    </p>
                    <Link
                        to="/register"
                        className="inline-block px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700"
                    >
                        Get started
                    </Link>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                    {features.map(feature => (
                        <div key={feature.title} className="p-6 bg-white rounded-2xl shadow-sm">
                            <h2 className="mb-2 text-lg font-bold">{feature.title}</h2>
                            <p className="text-gray-600">{feature.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Landing

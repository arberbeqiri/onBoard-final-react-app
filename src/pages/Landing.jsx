import { Link } from 'react-router-dom'

const steps = [
    {
        title: 'Make a profile',
        text: 'Job seekers write what school they finished, if they have a diploma, and what they know.'
    },
    {
        title: 'Read the CV',
        text: 'Companies search by name, skill or school and open the CV of anyone they like.'
    },
    {
        title: 'Move them forward',
        text: 'Drag a candidate from Applied to Interview to Hired. Everyone sees where they are.'
    }
]

const example = [
    { column: 'Applied', color: 'bg-sky-500', name: 'Arta Krasniqi', skills: 'HTML, CSS' },
    { column: 'Interview', color: 'bg-amber-500', name: 'Elira Berisha', skills: 'Excel' },
    { column: 'Hired', color: 'bg-emerald-500', name: 'Blerim Hoxha', skills: 'Driving' }
]

function Landing() {
    return (
        <div className="min-h-screen bg-white text-slate-900">
            <header className="border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
                    <p className="text-xl font-bold">
                        On<span className="text-emerald-700">Board</span>
                    </p>
                    <div className="flex items-center gap-2 text-sm font-medium">
                        <Link to="/login" className="px-3 py-2 text-slate-700 hover:underline">
                            Log in
                        </Link>
                        <Link to="/register" className="px-4 py-2 bg-emerald-700 text-white rounded-md hover:bg-emerald-800">
                            Register
                        </Link>
                    </div>
                </div>
            </header>

            <main>
                <section className="max-w-6xl mx-auto px-5 py-16 grid items-center gap-12 lg:grid-cols-2 lg:py-24">
                    <div>
                        <h1 className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl">
                            Hiring for small companies, on one simple board
                        </h1>
                        <p className="mb-8 text-lg text-slate-600">
                            People looking for a job make a profile. Companies read it and
                            move them from Applied to Interview to Hired.
                        </p>
                        <div className="flex flex-wrap gap-3 font-medium">
                            <Link to="/register" className="px-5 py-3 bg-emerald-700 text-white rounded-md hover:bg-emerald-800">
                                Make an account
                            </Link>
                            <Link to="/board" className="px-5 py-3 border border-slate-300 rounded-md hover:bg-slate-50">
                                Open the board
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl">
                        {example.map(item => (
                            <div key={item.column} className="min-h-56 p-2 bg-slate-200/60 rounded-lg">
                                <div className="flex items-center gap-2 p-1 mb-2 text-xs font-semibold">
                                    <span className={'w-2 h-2 rounded-full ' + item.color}></span>
                                    {item.column}
                                </div>
                                <div className="p-2 bg-white border border-slate-200 rounded-md sm:p-3">
                                    <p className="text-sm font-semibold">{item.name}</p>
                                    <p className="text-xs text-slate-500">{item.skills}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-slate-50 border-t border-slate-200">
                    <div className="max-w-6xl mx-auto px-5 py-16">
                        <h2 className="mb-8 text-2xl font-bold">How it works</h2>
                        <div className="grid gap-8 md:grid-cols-3">
                            {steps.map(step => (
                                <div key={step.title}>
                                    <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                                    <p className="text-slate-600">{step.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-slate-200">
                <p className="max-w-6xl mx-auto px-5 py-6 text-sm text-slate-500">
                    OnBoard, a school project.
                </p>
            </footer>
        </div>
    )
}

export default Landing
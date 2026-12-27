import { Link } from 'react-router-dom'
import Avatar from '../components/Avatar'

const example = [
    { column: 'Applied', color: 'bg-sky-100', people: ['Arta Krasniqi', 'Driton Gashi', 'Besa Morina'] },
    { column: 'Interview', color: 'bg-amber-100', people: ['Elira Berisha', 'Luan Shala'] },
    { column: 'Hired', color: 'bg-emerald-100', people: ['Blerim Hoxha'] }
]

const seekerSteps = [
    'Make an account and write your profile once.',
    'Add your school, your diploma and what you know.',
    'Open the board and see which step you are on.'
]

const companySteps = [
    'Search people by name, skill, school or diploma.',
    'Open the CV of anyone you like.',
    'Drag them from Applied to Interview to Hired.'
]

function Landing() {
    return (
        <div className="min-h-screen bg-white text-slate-900">
            <div className="bg-emerald-950 text-white">
                <header className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
                    <p className="font-display text-2xl font-bold">
                        On<span className="text-amber-300">Board</span>
                    </p>
                    <div className="flex items-center gap-2 text-sm font-semibold">
                        <Link to="/login" className="px-3 py-2 hover:underline">
                            Log in
                        </Link>
                        <Link to="/register" className="px-4 py-2 border border-emerald-700 rounded-full hover:bg-emerald-900">
                            Register
                        </Link>
                    </div>
                </header>

                <section className="max-w-6xl mx-auto px-5 pt-14 pb-20 grid items-center gap-14 lg:grid-cols-2 lg:pt-20 lg:pb-28">
                    <div>
                        <h1 className="mb-6 font-display text-5xl leading-none font-extrabold tracking-tight sm:text-6xl">
                            Hiring for small companies, on one simple board
                        </h1>
                        <p className="mb-8 max-w-md text-lg text-emerald-100">
                            People looking for a job make a profile. Companies read it and
                            move them from Applied to Interview to Hired.
                        </p>
                        <div className="flex flex-wrap gap-3 font-semibold">
                            <Link to="/register" className="px-6 py-3 bg-amber-300 text-emerald-950 rounded-full hover:bg-amber-200">
                                Make an account
                            </Link>
                            <Link to="/board" className="px-6 py-3 border border-emerald-700 rounded-full hover:bg-emerald-900">
                                Open the board
                            </Link>
                        </div>
                    </div>

                    <div aria-hidden="true" className="grid grid-cols-3 gap-2 text-slate-900 sm:gap-3">
                        {example.map(item => (
                            <div key={item.column} className={'min-h-72 p-2 rounded-2xl sm:p-3 ' + item.color}>
                                <p className="mb-3 px-1 font-display text-sm font-bold sm:text-base">{item.column}</p>
                                <div className="flex flex-col gap-2">
                                    {item.people.map(person => (
                                        <div
                                            key={person}
                                            className={
                                                'flex flex-col gap-2 p-2 bg-white rounded-xl sm:p-3 ' +
                                                (person === 'Luan Shala' ? 'rotate-6 translate-x-3 shadow-xl' : 'shadow-sm')
                                            }
                                        >
                                            <Avatar name={person} column={item.column} />
                                            <p className="text-sm leading-tight font-semibold">{person}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <section className="max-w-6xl mx-auto px-5 py-20">
                <h2 className="mb-10 font-display text-4xl font-bold">How it works</h2>
                <div className="grid gap-5 md:grid-cols-2">
                    <div className="p-8 bg-sky-100 rounded-2xl">
                        <h3 className="mb-5 font-display text-2xl font-bold">You need a job</h3>
                        <ul className="flex flex-col gap-3 text-lg text-slate-700">
                            {seekerSteps.map(step => <li key={step}>{step}</li>)}
                        </ul>
                    </div>
                    <div className="p-8 bg-emerald-100 rounded-2xl">
                        <h3 className="mb-5 font-display text-2xl font-bold">You need people</h3>
                        <ul className="flex flex-col gap-3 text-lg text-slate-700">
                            {companySteps.map(step => <li key={step}>{step}</li>)}
                        </ul>
                    </div>
                </div>
            </section>

            <footer className="border-t border-slate-200">
                <p className="max-w-6xl mx-auto px-5 py-6 text-sm text-slate-500">
                    OnBoard, a school project.
                </p>
            </footer>
        </div>
    )
}

export default Landing
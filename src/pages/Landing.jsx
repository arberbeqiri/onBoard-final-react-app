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

const stages = [
    {
        title: 'Applied',
        color: 'bg-sky-200 text-sky-900',
        text: 'Every new profile starts here. The company reads the CV and looks at the school, the diploma and the skills.'
    },
    {
        title: 'Interview',
        color: 'bg-amber-200 text-amber-900',
        text: 'The company likes the profile and wants to talk. It can use the phone or email on the CV to choose a day.'
    },
    {
        title: 'Hired',
        color: 'bg-emerald-200 text-emerald-900',
        text: 'The person got the job. The card stays on the board, so the company can see everyone it has hired.'
    }
]

const questions = [
    {
        question: 'Do I need a diploma to make a profile?',
        answer: 'No. You choose the last school you finished and say if you have a diploma or not. Your skills are on the card too, so write everything you know how to do.'
    },
    {
        question: 'What should I write in my profile?',
        answer: 'Write your skills with commas between them, for example: Excel, driving, English. In About me, write two or three sentences about your experience and the job you want.'
    },
    {
        question: 'Who can move me to another step?',
        answer: 'Only companies can move, edit or delete candidates. Job seekers can add a profile, search the board and read the CVs.'
    },
    {
        question: 'Can I use it on a phone?',
        answer: 'Yes. On a phone, companies choose the step from a list on the card, so they do not have to drag it.'
    },
    {
        question: 'Where is my information saved?',
        answer: 'Profiles are saved in a small practice server, and accounts are saved in your browser. This is a school project, so please do not use a real password.'
    }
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

            <section className="bg-slate-50">
                <div className="max-w-6xl mx-auto px-5 py-20">
                    <h2 className="mb-4 font-display text-4xl font-bold">What each step means</h2>
                    <p className="mb-10 max-w-2xl text-lg text-slate-600">
                        Small companies often keep CVs in emails, messages and on paper, and it is easy
                        to forget someone. Here every person has one card, and the column shows what happens next.
                    </p>
                    <div className="grid gap-10 md:grid-cols-3">
                        {stages.map(stage => (
                            <div key={stage.title}>
                                <h3 className={'inline-block mb-4 px-4 py-1 font-display text-xl font-bold rounded-full ' + stage.color}>
                                    {stage.title}
                                </h3>
                                <p className="text-lg text-slate-700">{stage.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-5 py-20 grid gap-10 lg:grid-cols-3">
                <div>
                    <h2 className="mb-4 font-display text-4xl font-bold">Questions</h2>
                    <p className="text-lg text-slate-600">Read these before you make an account.</p>
                </div>
                <div className="lg:col-span-2">
                    {questions.map(item => (
                        <details key={item.question} className="py-5 border-b border-slate-200">
                            <summary className="text-lg font-semibold cursor-pointer hover:text-emerald-700">
                                {item.question}
                            </summary>
                            <p className="mt-3 max-w-2xl text-slate-700">{item.answer}</p>
                        </details>
                    ))}
                </div>
            </section>

            <footer className="bg-emerald-950 text-white">
                <div className="max-w-6xl mx-auto px-5 py-12">
                    <p className="mb-3 font-display text-2xl font-bold">
                        On<span className="text-amber-300">Board</span>
                    </p>
                    <p className="max-w-xl text-emerald-100">
                        OnBoard is a school project made with React. It helps small companies
                        keep track of the people who want to work for them.
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Landing
import { useReducer, useEffect, useContext, useState } from 'react'
import { RoleContext } from '../context/RoleContext'
import Header from '../components/Header'
import Board from '../components/Board'
import SignupForm from '../components/SignupForm'
import SearchBar from '../components/SearchBar'
import Stats from '../components/Stats'
import startCandidates from '../data/Candidates'

const reducer = (candidates, action) => {
    if (action.type === 'move') {
        return candidates.map(c =>
            c.id === action.id ? { ...c, column: action.column } : c
        )
    }
    if (action.type === 'add') {
        return [...candidates, action.candidate]
    }
    return candidates
}

const loadCandidates = () => {
    const saved = localStorage.getItem('candidates')
    if (saved) {
        return JSON.parse(saved)
    }
    return startCandidates
}

function Home() {
    const [candidates, dispatch] = useReducer(reducer, null, loadCandidates)
    const { role } = useContext(RoleContext)
    const [search, setSearch] = useState('')
    const [school, setSchool] = useState('All')
    const [onlyDiploma, setOnlyDiploma] = useState(false)

    useEffect(() => {
        localStorage.setItem('candidates', JSON.stringify(candidates))
    }, [candidates])

    const moveCandidate = (id, column) => {
        dispatch({ type: 'move', id: id, column: column })
    }

    const addCandidate = (candidate) => {
        dispatch({ type: 'add', candidate: candidate })
    }

    const clearFilters = () => {
        setSearch('')
        setSchool('All')
        setOnlyDiploma(false)
    }

    const text = search.toLowerCase()
    let shownCandidates = candidates.filter(c =>
        c.name.toLowerCase().includes(text) ||
        c.skills.toLowerCase().includes(text)
    )

    if (school !== 'All') {
        shownCandidates = shownCandidates.filter(c => c.school === school)
    }

    if (onlyDiploma) {
        shownCandidates = shownCandidates.filter(c => c.diploma === true)
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />
            <div className="bg-emerald-950 text-white">
                <div className="max-w-6xl mx-auto px-5 pt-6 pb-10 flex flex-wrap items-end justify-between gap-8">
                    <div>
                        <h1 className="mb-2 font-display text-4xl font-bold sm:text-5xl">Candidates</h1>
                        <p className="max-w-md text-emerald-100">
                            {role === 'Company'
                                ? 'Click a card to read the CV. Drag it to move someone, or use the Stage list on a phone.'
                                : 'Click a card to read the CV. Only companies can move candidates.'}
                        </p>
                    </div>
                    <Stats candidates={candidates} />
                </div>
            </div>

            <main className="max-w-6xl mx-auto px-5 py-8">
                {role === 'Job seeker' && <SignupForm onAdd={addCandidate} />}

                <SearchBar
                    search={search}
                    onSearch={setSearch}
                    school={school}
                    onSchoolChange={setSchool}
                    onlyDiploma={onlyDiploma}
                    onDiplomaChange={setOnlyDiploma}
                    onClear={clearFilters}
                />
                <p className="mb-3 text-sm text-slate-500">
                    Showing {shownCandidates.length} of {candidates.length} candidates
                </p>
                {shownCandidates.length === 0 && (
                    <p className="mb-4 p-6 text-center text-sm text-slate-500 bg-white border border-slate-200 rounded-lg">
                        No candidates found. Try another search or clear the filters.
                    </p>
                )}
                <Board candidates={shownCandidates} onMove={moveCandidate} />
            </main>
        </div>
    )
}

export default Home
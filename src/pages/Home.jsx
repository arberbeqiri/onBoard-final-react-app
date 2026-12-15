import { useReducer, useEffect, useContext, useState } from 'react'
import { RoleContext } from '../context/RoleContext'
import Header from '../components/Header'
import Board from '../components/Board'
import SignupForm from '../components/SignupForm'
import SearchBar from '../components/SearchBar'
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
        <div className="app">
            <Header />
            {role === 'Job seeker' && (
                <>
                    <p className="info-text">Only companies can move candidates.</p>
                    <SignupForm onAdd={addCandidate} />
                </>
            )}
            <SearchBar
                search={search}
                onSearch={setSearch}
                school={school}
                onSchoolChange={setSchool}
                onlyDiploma={onlyDiploma}
                onDiplomaChange={setOnlyDiploma}
                onClear={clearFilters}
            />
            {shownCandidates.length === 0 && (
                <p className="mb-5 p-4 text-center text-sm text-gray-500 bg-white border border-gray-200 rounded-lg">
                    No candidates found. Try another search or clear the filters.
                </p>
            )}
            <Board candidates={shownCandidates} onMove={moveCandidate} />
        </div>
    )
}

export default Home
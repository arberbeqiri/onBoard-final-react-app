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

    useEffect(() => {
        localStorage.setItem('candidates', JSON.stringify(candidates))
    }, [candidates])

    const moveCandidate = (id, column) => {
        dispatch({ type: 'move', id: id, column: column })
    }

    const addCandidate = (candidate) => {
        dispatch({ type: 'add', candidate: candidate })
    }

    const text = search.toLowerCase()
    const shownCandidates = candidates.filter(c =>
        c.name.toLowerCase().includes(text) ||
        c.skills.toLowerCase().includes(text)
    )

    return (
        <div className="app">
            <Header />
            {role === 'Job seeker' && (
                <>
                    <p className="info-text">Only companies can move candidates.</p>
                    <SignupForm onAdd={addCandidate} />
                </>
            )}
            <SearchBar search={search} onSearch={setSearch} />
            <Board candidates={shownCandidates} onMove={moveCandidate} />
        </div>
    )
}

export default Home
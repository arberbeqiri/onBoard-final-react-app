import { useReducer, useEffect, useContext } from 'react'
import { RoleContext } from '../context/RoleContext'
import Header from '../components/Header'
import Board from '../components/Board'
import SignupForm from '../components/SignupForm'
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

    useEffect(() => {
        localStorage.setItem('candidates', JSON.stringify(candidates))
    }, [candidates])

    const moveCandidate = (id, column) => {
        dispatch({ type: 'move', id: id, column: column })
    }

    const addCandidate = (candidate) => {
        dispatch({ type: 'add', candidate: candidate })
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
            <Board candidates={candidates} onMove={moveCandidate} />
        </div>
    )
}

export default Home
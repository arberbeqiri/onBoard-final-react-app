import Column from './Column'

const columns = ['Applied', 'Interview', 'Hired']

function Board({ candidates, onMove }) {
    return (
        <div className="board">
            {columns.map(column => (
                <Column
                    key={column}
                    title={column}
                    candidates={candidates.filter(c => c.column === column)}
                    onMove={onMove}
                />
            ))}
        </div>
    )
}

export default Board
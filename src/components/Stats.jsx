function Stats({ candidates }) {
    const hired = candidates.filter(c => c.column === 'Hired').length
    const withDiploma = candidates.filter(c => c.diploma === true).length

    const stats = [
        { title: 'Candidates', number: candidates.length },
        { title: 'Hired', number: hired },
        { title: 'With a diploma', number: withDiploma }
    ]

    return (
        <div className="grid grid-cols-3 gap-3 mb-6">
            {stats.map(stat => (
                <div key={stat.title} className="p-4 bg-white border border-slate-200 rounded-lg">
                    <p className="text-sm text-slate-500">{stat.title}</p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">{stat.number}</p>
                </div>
            ))}
        </div>
    )
}

export default Stats
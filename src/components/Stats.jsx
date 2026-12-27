function Stats({ candidates }) {
    const hired = candidates.filter(c => c.column === 'Hired').length
    const withDiploma = candidates.filter(c => c.diploma === true).length

    const stats = [
        { title: 'Candidates', number: candidates.length },
        { title: 'Hired', number: hired },
        { title: 'With a diploma', number: withDiploma }
    ]

    return (
        <div className="flex gap-8 sm:gap-12">
            {stats.map(stat => (
                <div key={stat.title}>
                    <p className="font-display text-4xl font-bold text-amber-300">{stat.number}</p>
                    <p className="text-sm text-emerald-100">{stat.title}</p>
                </div>
            ))}
        </div>
    )
}

export default Stats
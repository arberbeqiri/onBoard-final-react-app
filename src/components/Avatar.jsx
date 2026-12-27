const colors = {
    Applied: 'bg-sky-200 text-sky-900',
    Interview: 'bg-amber-200 text-amber-900',
    Hired: 'bg-emerald-200 text-emerald-900'
}

function Avatar({ name, column, size }) {
    const initials = name.split(' ').map(word => word[0]).join('').slice(0, 2).toUpperCase()

    return (
        <div
            aria-hidden="true"
            className={
                'shrink-0 flex items-center justify-center rounded-full font-bold ' +
                colors[column] + ' ' +
                (size === 'big' ? 'w-20 h-20 text-2xl' : 'w-10 h-10 text-sm')
            }
        >
            {initials}
        </div>
    )
}

export default Avatar
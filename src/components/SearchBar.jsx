const boxStyle = 'px-3 py-2 bg-white border border-slate-300 rounded-md text-sm text-slate-900'

function SearchBar({ search, onSearch, school, onSchoolChange, onlyDiploma, onDiplomaChange, onClear }) {
    return (
        <div className="flex flex-wrap items-center gap-3 mb-5">
            <input
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search by name or skill"
                className={boxStyle + ' w-full sm:w-72'}
            />

            <select
                value={school}
                onChange={(e) => onSchoolChange(e.target.value)}
                className={boxStyle}
            >
                <option value="All">All schools</option>
                <option value="Primary school">Primary school</option>
                <option value="High school">High school</option>
                <option value="Vocational school">Vocational school</option>
                <option value="University">University</option>
            </select>

            <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                    type="checkbox"
                    checked={onlyDiploma}
                    onChange={(e) => onDiplomaChange(e.target.checked)}
                    className="w-4 h-4 accent-emerald-700"
                />
                Only with diploma
            </label>

            <button
                onClick={onClear}
                className="px-3 py-2 text-sm font-medium text-emerald-700 cursor-pointer hover:underline"
            >
                Clear filters
            </button>
        </div>
    )
}

export default SearchBar
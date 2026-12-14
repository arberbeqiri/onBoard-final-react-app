function SearchBar({ search, onSearch, school, onSchoolChange, onlyDiploma, onDiplomaChange, onClear }) {
    return (
        <div className="flex flex-wrap items-center gap-4 mb-5">
            <input
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search by name or skill..."
                className="w-full max-w-sm p-3 bg-white border border-gray-200 rounded-lg text-sm"
            />

            <select
                value={school}
                onChange={(e) => onSchoolChange(e.target.value)}
                className="p-3 bg-white border border-gray-200 rounded-lg text-sm"
            >
                <option value="All">All schools</option>
                <option value="Primary school">Primary school</option>
                <option value="High school">High school</option>
                <option value="Vocational school">Vocational school</option>
                <option value="University">University</option>
            </select>

            <label className="flex items-center gap-2 text-sm">
                <input
                    type="checkbox"
                    checked={onlyDiploma}
                    onChange={(e) => onDiplomaChange(e.target.checked)}
                    className="w-4 h-4"
                />
                Only with diploma
            </label>

            <button
                onClick={onClear}
                className="px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm font-bold cursor-pointer hover:bg-gray-100"
            >
                Clear filters
            </button>
        </div>
    )
}

export default SearchBar
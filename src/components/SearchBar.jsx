function SearchBar({ search, onSearch, school, onSchoolChange, onlyDiploma, onDiplomaChange }) {
    return (
        <div className="search-bar">
            <input
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search by name or skill..."
            />

            <select value={school} onChange={(e) => onSchoolChange(e.target.value)}>
                <option value="All">All schools</option>
                <option value="Primary school">Primary school</option>
                <option value="High school">High school</option>
                <option value="Vocational school">Vocational school</option>
                <option value="University">University</option>
            </select>

            <label className="checkbox">
                <input
                    type="checkbox"
                    checked={onlyDiploma}
                    onChange={(e) => onDiplomaChange(e.target.checked)}
                />
                Only with diploma
            </label>
        </div>
    )
}

export default SearchBar
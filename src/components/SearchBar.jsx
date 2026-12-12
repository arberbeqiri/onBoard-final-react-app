function SearchBar({ search, onSearch, onlyDiploma, onDiplomaChange }) {
    return (
        <div className="search-bar">
            <input
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search by name or skill..."
            />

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
function SearchBar({ search, onSearch }) {
    return (
        <div className="search-bar">
            <input
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search by name or skill..."
            />
        </div>
    )
}

export default SearchBar
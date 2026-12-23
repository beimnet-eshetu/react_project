function SearchBar({ value, onSearchChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search">Search students</label>
      <input
        id="search"
        type="search"
        placeholder="Type a name or course..."
        value={value}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  )
}

export default SearchBar

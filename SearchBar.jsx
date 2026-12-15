
function SearchBar({ search, setSearch }) {
  return (
    <input
      className="search-box"
      type="text"
      placeholder="Search by name, roll number or email..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;

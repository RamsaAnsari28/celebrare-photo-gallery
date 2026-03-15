
function SearchBar({ search, setSearch }) {
  return (
    <div className="p-6">
      <input
        type="text"
        placeholder="Search by author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 w-full rounded"
      />
    </div>
  );
}

export default SearchBar;
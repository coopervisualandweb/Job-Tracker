function Navbar({ onAddClick, searchQuery, setSearchQuery }) {
  return (
    <nav className="bg-white shadow-sm px-4 py-3 flex items-center justify-between">
      <h1 className="text-xl font-bold text-blue-600">Job Tracker</h1>

      <input
        type="text"
        placeholder="Search jobs..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="border rounded-lg px-3 py-1.5 text-sm w-64 focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={onAddClick}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 text-sm font-medium"
      >
        + Add Job
      </button>
    </nav>
  );
}

export default Navbar;

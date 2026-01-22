export default function CategoryTabs({ categories, setCategory }) {
  return (
    <div className="d-flex gap-2 overflow-auto my-3">
      <button className="btn btn-outline-dark" onClick={() => setCategory("")}>
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          className="btn btn-outline-dark text-nowrap"
          onClick={() => setCategory(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

function MenuFilter({ search, setSearch, category, setCategory, vegFilter, setVegFilter }) {
  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Drinks', 'Desserts'];

  return (
    <section className="mb-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glow backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-2">
        <label className="text-sm uppercase tracking-[0.25em] text-slate-400">Search</label>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Type a dish name…"
          className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-hotel-accent"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm uppercase tracking-[0.25em] text-slate-400">Category</label>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-hotel-accent"
        >
          {categories.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm uppercase tracking-[0.25em] text-slate-400">Diet Filter</label>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setVegFilter('all')}
            className={`rounded-full px-4 py-3 text-sm transition ${vegFilter === 'all' ? 'bg-hotel-accent text-hotel-bg' : 'bg-white/5 text-white hover:bg-white/10'}`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setVegFilter('veg')}
            className={`rounded-full px-4 py-3 text-sm transition ${vegFilter === 'veg' ? 'bg-hotel-accent text-hotel-bg' : 'bg-white/5 text-white hover:bg-white/10'}`}
          >
            Veg
          </button>
          <button
            type="button"
            onClick={() => setVegFilter('non-veg')}
            className={`rounded-full px-4 py-3 text-sm transition ${vegFilter === 'non-veg' ? 'bg-hotel-accent text-hotel-bg' : 'bg-white/5 text-white hover:bg-white/10'}`}
          >
            Non-Veg
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm uppercase tracking-[0.25em] text-slate-400">Quick tip</label>
        <p className="rounded-3xl border border-white/10 bg-black/20 px-4 py-4 text-sm leading-6 text-slate-300">
          Use search and filters to instantly discover premium dining options. Then add your favorites to the cart.
        </p>
      </div>
    </section>
  );
}

export default MenuFilter;

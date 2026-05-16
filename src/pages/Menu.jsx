import { useEffect, useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import MenuFilter from '../components/MenuFilter';
import MenuCard from '../components/MenuCard';
import CartDrawer from '../components/CartDrawer';
import Loader from '../components/Loader';

function MenuPage({ showToast }) {
  const { menuItems, addToCart } = useCart();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [vegFilter, setVegFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredItems = useMemo(() => {
    return menuItems
      .filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase())
      )
      .filter((item) => (category === 'All' ? true : item.category === category))
      .filter((item) => (vegFilter === 'all' ? true : item.type === vegFilter));
  }, [menuItems, search, category, vegFilter]);

  return (
    <section className="space-y-8">
      <div className="rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.15),transparent_32%),linear-gradient(180deg,_rgba(17,24,39,0.95)_0%,_rgba(17,24,39,0.82)_100%)] p-8 shadow-glow backdrop-blur-xl">
        <div className="space-y-3 text-center sm:space-y-4">
          <p className="text-sm uppercase tracking-[0.4em] text-hotel-accent">Signature Selection</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Explore our chef-curated menu</h1>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300">
            Search, filter, and build your perfect meal with gourmet choices from breakfast through dessert.
          </p>
        </div>
      </div>

      <MenuFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        vegFilter={vegFilter}
        setVegFilter={setVegFilter}
      />

      <div className="grid gap-8 lg:grid-cols-[1.5fr_0.9fr]">
        <div className="space-y-6">
          {loading ? (
            <Loader />
          ) : filteredItems.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center text-slate-300">
              No menu items match your search yet. Try adjusting filters.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredItems.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  onAdd={(food) => {
                    addToCart(food);
                    showToast(`${food.name} added to cart.`);
                  }}
                />
              ))}
            </div>
          )}
        </div>
        <CartDrawer />
      </div>
    </section>
  );
}

export default MenuPage;

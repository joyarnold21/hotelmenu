import { useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import AdminForm from '../components/AdminForm';
import MenuCard from '../components/MenuCard';

function Admin({ showToast }) {
  const { menuItems, addToCart, addMenuItem, updateMenuItem, deleteMenuItem } = useCart();
  const [selectedItem, setSelectedItem] = useState(null);

  const menuByCategory = useMemo(() => {
    return menuItems.reduce((group, item) => {
      if (!group[item.category]) group[item.category] = [];
      group[item.category].push(item);
      return group;
    }, {});
  }, [menuItems]);

  const handleSubmit = (item) => {
    if (item.id) {
      updateMenuItem(item);
      showToast(`Updated ${item.name}`);
    } else {
      addMenuItem(item);
      showToast(`${item.name} added to the menu.`);
    }
    setSelectedItem(null);
  };

  return (
    <section className="space-y-8">
      <div className="rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.14),transparent_32%),linear-gradient(180deg,_rgba(17,24,39,0.95)_0%,_rgba(17,24,39,0.82)_100%)] p-8 shadow-glow backdrop-blur-xl">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-hotel-accent">Admin Panel</p>
          <h1 className="text-4xl font-semibold text-white">Manage menu items and update dining offerings.</h1>
          <p className="mx-auto max-w-3xl text-base leading-8 text-slate-300">
            Use the admin panel to add new dishes, edit descriptions, or remove items from the hotel restaurant menu.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          {Object.entries(menuByCategory).map(([category, items]) => (
            <section key={category} className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{category}</p>
                  <h2 className="text-2xl font-semibold text-white">{items.length} dish(es)</h2>
                </div>
                <p className="text-sm text-slate-300">Click edit to update or delete. Add new dishes with the form.</p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {items.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-white/10 bg-black/20 p-4">
                    <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                    <p className="mt-2 text-sm text-slate-300">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-slate-200">
                      <span className="rounded-full bg-white/10 px-3 py-1">{item.type}</span>
                      <span className="rounded-full bg-white/10 px-3 py-1">{item.category}</span>
                      <span className="rounded-full bg-white/10 px-3 py-1">${item.price}</span>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="rounded-3xl bg-hotel-accent px-4 py-2 text-sm font-semibold text-hotel-bg transition hover:shadow-lg"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteMenuItem(item.id);
                          showToast(`${item.name} removed from menu.`);
                        }}
                        className="rounded-3xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(item);
                          showToast(`${item.name} added to cart.`);
                        }}
                        className="ml-auto rounded-3xl bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
        <div className="space-y-6">
          <AdminForm
            selectedItem={selectedItem}
            onSubmit={handleSubmit}
            onCancel={() => setSelectedItem(null)}
          />
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow">
            <h2 className="mb-4 text-2xl font-semibold text-white">Preview Cards</h2>
            <div className="grid gap-4">
              {menuItems.slice(0, 2).map((item) => (
                <MenuCard key={item.id} item={item} onAdd={(food) => addToCart(food)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Admin;

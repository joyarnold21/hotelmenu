import { useEffect, useState } from 'react';

const initialForm = {
  category: 'Breakfast',
  name: '',
  description: '',
  price: '',
  type: 'veg',
  imageUrl: ''
};

function AdminForm({ selectedItem, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (selectedItem) {
      setForm({
        category: selectedItem.category,
        name: selectedItem.name,
        description: selectedItem.description,
        price: selectedItem.price,
        type: selectedItem.type,
        imageUrl: selectedItem.imageUrl
      });
    }
  }, [selectedItem]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...selectedItem,
      category: form.category,
      name: form.name,
      description: form.description,
      price: Number(form.price),
      type: form.type,
      imageUrl: form.imageUrl || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
    });
    setForm(initialForm);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
      <h2 className="mb-4 text-2xl font-semibold text-white">{selectedItem ? 'Edit Menu Item' : 'Add Food Item'}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-200">
          Category
          <select name="category" value={form.category} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none">
            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Dinner</option>
            <option>Drinks</option>
            <option>Desserts</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-200">
          Type
          <select name="type" value={form.type} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none">
            <option value="veg">Veg</option>
            <option value="non-veg">Non-Veg</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-200 col-span-full">
          Dish Name
          <input name="name" value={form.name} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none" placeholder="Enter item name" required />
        </label>
        <label className="space-y-2 text-sm text-slate-200 col-span-full">
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows="3" className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none" placeholder="Add a short description" required />
        </label>
        <label className="space-y-2 text-sm text-slate-200">
          Price
          <input name="price" type="number" value={form.price} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none" placeholder="24" required />
        </label>
        <label className="space-y-2 text-sm text-slate-200">
          Image URL
          <input name="imageUrl" value={form.imageUrl} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none" placeholder="https://..." />
        </label>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" className="rounded-3xl bg-hotel-accent px-6 py-3 text-sm font-semibold text-hotel-bg transition hover:shadow-lg">
          {selectedItem ? 'Update Item' : 'Create Item'}
        </button>
        {selectedItem && (
          <button type="button" onClick={onCancel} className="rounded-3xl border border-white/10 px-6 py-3 text-sm text-white transition hover:bg-white/5">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default AdminForm;

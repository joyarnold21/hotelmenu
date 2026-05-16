import { formatCurrency, createStars } from '../utils/format';

function MenuCard({ item, onAdd, highlight }) {
  return (
    <article className={`group overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-glow transition duration-300 ${highlight ? 'scale-[1.01]' : ''}`}>
      <div className="relative overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="h-56 w-full object-cover transition-all duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white">
          {item.category}
        </div>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-xl font-semibold text-white">{item.name}</h3>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-100">{item.type === 'veg' ? 'Veg' : 'Non-Veg'}</span>
        </div>
        <p className="text-sm leading-6 text-slate-300">{item.description}</p>
        <div className="flex items-center justify-between gap-3 text-sm text-slate-200">
          <span className="font-semibold text-hotel-accent">{formatCurrency(item.price)}</span>
          <span className="text-amber-300">{createStars(item.rating)}</span>
        </div>
        <button
          type="button"
          onClick={() => onAdd(item)}
          className="w-full rounded-3xl bg-gradient-to-r from-hotel-accent to-yellow-400 px-4 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-hotel-bg transition hover:scale-[1.01]"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default MenuCard;

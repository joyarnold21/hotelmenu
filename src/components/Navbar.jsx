import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' }
];

function Navbar({ darkMode, onToggleTheme }) {
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="mb-8 rounded-3xl border border-white/10 bg-white/5 px-4 py-4 shadow-glow backdrop-blur-md sm:px-6">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-hotel-accent to-white text-xl font-semibold text-hotel-bg shadow-lg shadow-hotel-accent/20">
            A
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-hotel-accent">Grand Aster</p>
            <h1 className="text-xl font-semibold">Luxury Hotel Restaurant</h1>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-100">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 transition-all hover:bg-white/10 ${
                  isActive ? 'bg-white/15 text-hotel-accent' : ''
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:border-hotel-accent hover:text-hotel-accent"
          >
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          <div className="relative rounded-full bg-white/10 px-4 py-2 text-sm text-slate-100 shadow-lg shadow-black/20">
            Cart <span className="ml-2 inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-full bg-hotel-accent text-hotel-bg">{cartCount}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;

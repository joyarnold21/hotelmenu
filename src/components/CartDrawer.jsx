import { formatCurrency } from '../utils/format';
import { useCart } from '../context/CartContext';

function CartDrawer() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <aside className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl lg:w-96">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Your Order</p>
          <h2 className="text-2xl font-semibold text-white">Cart Summary</h2>
        </div>
      </div>
      {cartItems.length === 0 ? (
        <p className="text-slate-300">Your cart is currently empty. Add a menu item to begin.</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="rounded-3xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-start gap-4">
                <div className="min-w-[68px] overflow-hidden rounded-3xl">
                  <img src={item.imageUrl} alt={item.name} className="h-20 w-20 object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{item.name}</h3>
                  <p className="text-sm text-slate-300">{formatCurrency(item.price)} each</p>
                  <div className="mt-3 flex items-center gap-3 text-sm">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white"
                    >
                      -
                    </button>
                    <span className="min-w-[2rem] text-center">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto text-xs uppercase tracking-[0.2em] text-rose-300"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Total</span>
              <span className="text-lg font-semibold text-white">{formatCurrency(cartTotal)}</span>
            </div>
            <button type="button" className="mt-5 w-full rounded-3xl bg-gradient-to-r from-hotel-accent to-yellow-400 px-5 py-3 text-sm font-semibold text-hotel-bg transition hover:scale-[1.01]">
              Checkout
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}

export default CartDrawer;

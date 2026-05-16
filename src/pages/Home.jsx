import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MenuCard from '../components/MenuCard';
import Loader from '../components/Loader';
import menuData from '../data/menuData';
import { useCart } from '../context/CartContext';

function Home({ showToast }) {
  const [featured, setFeatured] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setFeatured(menuData.slice(0, 4));
    }, 650);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <section className="space-y-10">
      <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.16),transparent_30%),linear-gradient(180deg,_rgba(17,24,39,0.95)_0%,_rgba(17,24,39,0.8)_100%)] p-8 text-white shadow-glow sm:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(212,175,55,0.14),transparent_28%)]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="uppercase tracking-[0.5em] text-hotel-accent">Luxury Dining</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-white sm:text-6xl">
              Discover the ultimate hotel restaurant menu experience.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Menu curated for elegance, premium flavors, and effortless ordering. Browse dishes, add favorites to your cart, and manage your booking like a VIP.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/menu" className="rounded-full bg-hotel-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-hotel-bg transition hover:shadow-lg">
                View Menu
              </Link>
              <Link to="/admin" className="rounded-full border border-white/20 px-8 py-4 text-sm uppercase tracking-[0.18em] text-white transition hover:bg-white/10">
                Admin Panel
              </Link>
            </div>
          </div>
          <div className="relative rounded-[36px] border border-white/10 bg-black/30 p-6 backdrop-blur-sm">
            <div className="mb-4 flex items-center justify-between rounded-3xl bg-white/5 px-4 py-3 text-sm text-slate-200">
              <div>
                <p className="font-semibold text-white">Today's Highlights</p>
                <p>Top rated dishes from our chefs.</p>
              </div>
              <span className="rounded-full bg-hotel-accent px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-hotel-bg">Premium</span>
            </div>
            <div className="space-y-4">
              {featured.length === 0 ? (
                <Loader />
              ) : (
                featured.map((item) => (
                  <MenuCard key={item.id} item={item} onAdd={(food) => { addToCart(food); showToast(`${food.name} added to cart.`); }} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
          <h2 className="mb-4 text-xl font-semibold text-white">Exceptional Ambience</h2>
          <p className="text-slate-300">Relax in our modern dining space thoughtfully designed with rich materials and warm lighting for a luxurious meal.</p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
          <h2 className="mb-4 text-xl font-semibold text-white">Signature Cuisine</h2>
          <p className="text-slate-300">From morning brunch to dinner specials, every dish is crafted with premium ingredients and plated with perfection.</p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
          <h2 className="mb-4 text-xl font-semibold text-white">Service Excellence</h2>
          <p className="text-slate-300">Enjoy attentive service, flexible ordering, and seamless coordination from menu selection to checkout.</p>
        </article>
      </div>
    </section>
  );
}

export default Home;

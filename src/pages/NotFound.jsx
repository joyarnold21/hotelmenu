import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center">
      <div className="space-y-6 rounded-[36px] border border-white/10 bg-white/5 p-10 text-center shadow-glow backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.4em] text-hotel-accent">Page Not Found</p>
        <h1 className="text-5xl font-semibold text-white">404</h1>
        <p className="max-w-xl text-base leading-7 text-slate-300">
          The page you are looking for does not exist. Return to the hotel menu or explore our restaurant services.
        </p>
        <Link to="/" className="inline-flex rounded-full bg-hotel-accent px-8 py-3 text-sm font-semibold text-hotel-bg transition hover:shadow-lg">
          Go Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;

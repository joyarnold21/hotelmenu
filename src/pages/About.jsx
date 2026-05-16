function About() {
  return (
    <section className="space-y-8">
      <div className="rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.14),transparent_32%),linear-gradient(180deg,_rgba(17,24,39,0.95)_0%,_rgba(17,24,39,0.82)_100%)] p-10 shadow-glow backdrop-blur-xl">
        <div className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-hotel-accent">About Us</p>
          <h1 className="text-4xl font-semibold text-white">The perfect restaurant experience at Grand Aster.</h1>
          <p className="mx-auto max-w-3xl text-base leading-8 text-slate-300">
            We blend luxury ambiance with refined flavors, offering an unforgettable culinary journey. From handcrafted breakfast dishes to evening delights, the restaurant is your destination for premium hospitality.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
          <h2 className="mb-4 text-2xl font-semibold text-white">Philosophy</h2>
          <p className="text-slate-300 leading-7">
            We honor seasonal produce and culinary craftsmanship. Every plate is composed with a balance of taste, visual finesse, and memorable hospitality.
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
          <h2 className="mb-4 text-2xl font-semibold text-white">Dining Highlights</h2>
          <ul className="space-y-3 text-slate-300">
            <li>• Signature morning brunch with premium coffee and pastries.</li>
            <li>• Elegant dinner service paired with handcrafted drinks.</li>
            <li>• Responsive orders and seamless checkout every time.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

export default About;

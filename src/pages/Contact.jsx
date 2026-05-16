function Contact() {
  return (
    <section className="space-y-8">
      <div className="rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.14),transparent_32%),linear-gradient(180deg,_rgba(17,24,39,0.95)_0%,_rgba(17,24,39,0.82)_100%)] p-10 shadow-glow backdrop-blur-xl">
        <div className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-hotel-accent">Contact</p>
          <h1 className="text-4xl font-semibold text-white">Reserve your table or send a message.</h1>
          <p className="mx-auto max-w-3xl text-base leading-8 text-slate-300">
            Reach out to our concierge team for bookings, private dining requests, or general inquiries. We are here to make every stay exceptional.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
          <h2 className="mb-4 text-2xl font-semibold text-white">Hotel Details</h2>
          <p className="text-slate-300 leading-7">Grand Aster Hotel Restaurant</p>
          <p className="text-slate-300 leading-7">221 Luxury Avenue, City Center</p>
          <p className="mt-4 text-slate-300 leading-7">Phone: +1 555 0123 789</p>
          <p className="text-slate-300 leading-7">Email: reservations@grandaster.com</p>
        </div>
        <form className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
          <h2 className="mb-4 text-2xl font-semibold text-white">Send a Message</h2>
          <div className="space-y-4">
            <input type="text" placeholder="Name" className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none" />
            <input type="email" placeholder="Email" className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none" />
            <textarea rows="4" placeholder="Message" className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none"></textarea>
            <button type="submit" className="w-full rounded-3xl bg-hotel-accent px-6 py-3 text-sm font-semibold text-hotel-bg transition hover:shadow-lg">
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;

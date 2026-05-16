function Toast({ message }) {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 w-[min(320px,calc(100%-2rem))] -translate-x-1/2 rounded-3xl border border-white/15 bg-black/80 px-5 py-4 text-center text-sm text-white shadow-2xl shadow-black/40 backdrop-blur-xl">
      {message}
    </div>
  );
}

export default Toast;

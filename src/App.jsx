import { useMemo, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MenuPage from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';
import Toast from './components/Toast';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [darkMode, setDarkMode] = useLocalStorage('hotel-dark-mode', true);
  const [toast, setToast] = useState(null);

  const appClassName = useMemo(
    () => (darkMode ? 'dark' : 'light'),
    [darkMode]
  );

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  };

  return (
    <div className={`${appClassName} min-h-screen bg-hotel-bg text-slate-100`}>
      <div className="mx-auto flex min-h-screen max-w-[1400px] flex-col px-4 py-4 sm:px-6 lg:px-8">
        <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode(!darkMode)} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home showToast={showToast} />} />
            <Route path="/menu" element={<MenuPage showToast={showToast} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin showToast={showToast} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      {toast && <Toast message={toast} />}
    </div>
  );
}

export default App;

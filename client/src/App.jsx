import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Footer from './components/Footer';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);
    // Listen to custom navigation events if needed
    
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  return (
    <div className="bg-[#050816] text-white min-h-screen flex flex-col justify-between overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        {currentPath === '/admin' || currentPath === '/dashboard' ? (
          <Dashboard />
        ) : (
          <Home />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import Home from './pages/Home';
import Materi from './pages/Materi';
import Latihan from './pages/Latihan';
import Simulasi from './pages/Simulasi';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navItems = [
    { id: 'home', label: 'Beranda', icon: '🏠' },
    { id: 'materi', label: 'Materi', icon: '📘' },
    { id: 'latihan', label: 'Latihan', icon: '🧪' },
    { id: 'simulasi', label: 'Simulasi', icon: '⚙️' }
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'materi':
        return <Materi />;
      case 'latihan':
        return <Latihan />;
      case 'simulasi':
        return <Simulasi />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div>
      {/* Top Navbar */}
      <nav className="navbar">
        <h1>📚 Belajar TKJ</h1>
        <span style={{ fontSize: 12, opacity: 0.8 }}>SMK</span>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {renderPage()}
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={currentPage === item.id ? 'active' : ''}
            onClick={() => setCurrentPage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
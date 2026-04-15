import React from 'react';

const Home = ({ onNavigate }) => {
  return (
    <div>
      <div className="hero">
        <h2>📚 Belajar TKJ</h2>
        <p>Aplikasi pembelajaran Teknik Komputer dan Jaringan untuk siswa SMK</p>
      </div>

      <div className="feature-grid">
        <div className="feature-card" onClick={() => onNavigate('materi')}>
          <div className="feature-icon">📘</div>
          <h3>Materi</h3>
          <p>Belajar dari dasar sampai mahir</p>
        </div>
        <div className="feature-card" onClick={() => onNavigate('latihan')}>
          <div className="feature-icon">🧪</div>
          <h3>Latihan</h3>
          <p>Uji pemahaman dengan soal</p>
        </div>
        <div className="feature-card" onClick={() => onNavigate('simulasi')}>
          <div className="feature-icon">⚙️</div>
          <h3>Simulasi</h3>
          <p>Praktik konfigurasi router</p>
        </div>
        <div className="feature-card" onClick={() => onNavigate('materi')}>
          <div className="feature-icon">🏆</div>
          <h3>4 Level</h3>
          <p>Dasar → Menengah → Lanjut → Pro</p>
        </div>
      </div>

      <div className="card">
        <div className="card-title">🎯 Cara Menggunakan</div>
        <div className="card-text">
          <p><strong>1. Materi</strong> - Baca materi sesuai level kamu</p>
          <p><strong>2. Latihan</strong> - Kerjakan soal untuk menguji pemahaman</p>
          <p><strong>3. Simulasi</strong> - Praktik langsung konfigurasi router via CLI</p>
        </div>
      </div>

      <div className="card">
        <div className="card-title">💡 Tips Belajar</div>
        <div className="card-text">
          <p>• Baca materi pelan-pelan, jangan terburu-buru</p>
          <p>• Kerjakan latihan soal setelah baca materi</p>
          <p>• Coba konfigurasi router di simulasi</p>
          <p>• Ulangi materi yang belum dipahami</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
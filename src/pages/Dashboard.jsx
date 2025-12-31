import "../App.css";
import "./Dashboard.css";
import reactLogo from "../assets/logo.png";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <header className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <img src={reactLogo} alt="Logo" />
            <span>SadarCuan</span>
          </div>
          <nav className="navbar-menu">
            <Link to="/">Home</Link>
            <Link to="#about">About Us</Link>
            <Link to="#contact">Contact Us</Link>
          </nav>

          <Link to="/dashboard" className="btn btn-primary navbar-login">
            Dashboard
          </Link>
        </div>
      </header>
      <main className="dashboard-page">
        {/* HERO SUMMARY */}
        <section className="dashboard-hero">
          <div className="dashboard-hero-content">
            <span className="hero-badge">Dashboard Pembelajaran</span>
            <h1>Selamat Datang di Platform Literasi Fintech</h1>
            <p>
              Pelajari fintech secara bertahap, aman, dan terarah untuk
              meningkatkan pemahaman finansial di era digital.
            </p>
          </div>
        </section>

        {/* MENU SECTION */}
        <section className="dashboard-menu">
          <h2>Menu Pembelajaran</h2>
          <p className="menu-subtitle">
            Pilih menu sesuai kebutuhan belajar Anda
          </p>

          <div className="menu-grid">
            <div className="menu-card">
              <h3>Materi Fintech</h3>
              <p>Dasar hingga lanjutan konsep fintech secara sistematis.</p>
              <Link to="/materi" className="menu-btn">
                Buka Materi
              </Link>
            </div>

            <div className="menu-card">
              <h3>Jenis Fintech</h3>
              <p>Kenali fintech pembayaran, lending, investasi, dan lainnya.</p>
              <Link to="/jenis" className="menu-btn">
                Lihat Jenis
              </Link>
            </div>

            <div className="menu-card">
              <h3>Risiko & Keamanan</h3>
              <p>
                Pahami potensi risiko dan cara melindungi diri dari penipuan.
              </p>
              <Link to="/risiko" className="menu-btn">
                Pelajari Risiko
              </Link>
            </div>

            <div className="menu-card">
              <h3>Kuis Evaluasi</h3>
              <p>Uji pemahaman Anda melalui kuis interaktif.</p>
              <Link to="/kuis" className="menu-btn">
                Mulai Kuis
              </Link>
            </div>

            <div className="menu-card">
              <h3>Profil</h3>
              <p>Lihat progres belajar dan pengaturan akun.</p>
              <Link to="/profil" className="menu-btn">
                Buka Profil
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <img src={reactLogo} alt="Logo" className="footer-logo" />
            <h3>SadarCuan</h3>
            <p>Edukasi Investasi Cerdas</p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="#">About Us</Link>
            <Link to="#">Contact Us</Link>
          </div>

          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <span>𝕏</span>
              <span>f</span>
              <span>◎</span>
            </div>
          </div>

          <div className="footer-logo-right">
            <img src={reactLogo} alt="Logo Right" />
          </div>
        </div>

        <div className="footer-bottom">
          © 2025 SadarCuan. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;

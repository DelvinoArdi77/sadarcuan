import { HashRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./App.css";
import HeroImg from "./assets/belajar.webp";
import reactLogo from "./assets/logo.png";
import Dashboard from "./pages/Dashboard";
import Materi from "./pages/Materi";
import Jenis from "./pages/Jenis";
import Risiko from "./pages/Risiko";
import Kuis from "./pages/Kuis";
import Profil from "./pages/Profil";

function Landing() {
  return (
    <div>
      <header className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <img src={reactLogo} alt="Logo" />
            <span>SadarCuan</span>
          </div>

          <nav className="navbar-menu">
            <Link to="#about">About Us</Link>
            <Link to="#contact">Contact Us</Link>
          </nav>

          <Link to="/login" className="btn btn-primary navbar-login">
            Login
          </Link>
        </div>
      </header>
      <section className="hero">
        <div className="hero-slide active">
          <div className="hero-text">
            <h1>Edukasi Fintech untuk Masa Depan</h1>
            <p>
              Pelajari fintech secara terstruktur, aman, dan relevan dengan
              kebutuhan generasi digital.
            </p>
            <div className="hero-actions">
              <Link to="/login" className="btn btn-primary">
                Mulai Belajar / Login
              </Link>
              <Link to="/register" className="btn btn-outline">
                Daftar
              </Link>
            </div>
          </div>

          <div className="hero-image">
            <img src={HeroImg} alt="Hero Placeholder" />
          </div>
        </div>
      </section>
      <div className="landing-container">
        <div className="landing-content">
          <h1 className="landing-title">
            Apa itu Financial Technology (Fintech)?
          </h1>

          <p className="landing-description">
            Financial Technology (Fintech) merupakan inovasi layanan keuangan
            berbasis teknologi digital yang bertujuan untuk meningkatkan
            efisiensi, kemudahan akses, serta transparansi dalam sistem
            keuangan.
          </p>

          <p className="landing-description">
            Pemahaman terhadap fintech menjadi penting karena perkembangan
            teknologi keuangan berdampak langsung pada sistem pembayaran,
            investasi, perbankan digital, serta pengelolaan risiko keuangan di
            era modern.
          </p>

          {/* <div className="landing-buttons">
            <Link to="/login" className="btn btn-primary">
              Mulai Belajar / Login
            </Link>
            <Link to="/login" className="btn btn-outline">
            Login
          </Link>
            <Link to="/register" className="btn btn-secondary">
              Daftar
            </Link>
          </div> */}
        </div>
      </div>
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

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/materi" element={<Materi />} />
        <Route path="/jenis" element={<Jenis />} />
        <Route path="/risiko" element={<Risiko />} />
        <Route path="/kuis" element={<Kuis />} />
        <Route path="/profil" element={<Profil />} />
      </Routes>
    </HashRouter>
  );
}

export default App;

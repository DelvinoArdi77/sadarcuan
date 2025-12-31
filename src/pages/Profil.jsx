import "../App.css";
import "./Profil.css";
import reactLogo from "../assets/logo.png";
import infografis from "../assets/infografik.jpeg";
import { Link } from "react-router-dom";

function Profil() {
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
      <main className="profile-page">
        {/* HEADER */}
        <section className="profile-hero">
          <span className="profile-badge">User Profile</span>
          <h1>Profil Pengguna</h1>
          <p>Ringkasan aktivitas dan progres pembelajaran Anda.</p>
        </section>

        {/* CONTENT */}
        <section className="profile-content">
          {/* USER INFO */}
          <div className="profile-card">
            <h3>Informasi Akun</h3>
            <p>
              <strong>Nama:</strong> Mahasiswa UNJ
            </p>
            <p>
              <strong>Email:</strong> user@email.com
            </p>
          </div>

          {/* PROGRESS */}
          <div className="profile-card">
            <h3>Progress Belajar</h3>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "65%" }} />
            </div>
            <p className="progress-text">65% materi telah diselesaikan</p>
          </div>

          {/* QUIZ SCORE */}
          <div className="profile-card">
            <h3>Hasil Kuis</h3>
            <p className="quiz-score">
              Profil Risiko: <strong>Moderat</strong>
            </p>
            <p>
              Skor Kuis: <strong>6 / 9</strong>
            </p>
          </div>
        </section>

        {/* INFOGRAFIS */}
        <section className="profile-infographic-single">
          <h3>Infografis Profil Risiko</h3>
          <p>
            Gambaran umum tingkat risiko dalam pengambilan keputusan finansial.
          </p>

          <div className="infographic-image-wrapper">
            <img src={infografis} alt="Infografis Risiko Fintech" />
          </div>
        </section>

        {/* ACTION */}
        <section className="profile-action">
          <Link to="/login" className="btn-logout">
            Logout
          </Link>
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

export default Profil;

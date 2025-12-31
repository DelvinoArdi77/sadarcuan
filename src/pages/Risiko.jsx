import "../App.css";
import "./Risiko.css";
import reactLogo from "../assets/logo.png";
import { Link } from "react-router-dom";

function Risiko() {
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
      <main className="risiko-page">
        {/* HERO */}
        <section className="risiko-hero">
          <span className="risiko-badge">Literasi & Perlindungan Konsumen</span>
          <h1>Risiko dan Keamanan dalam Penggunaan Fintech</h1>
          <p>
            Memahami risiko dan keamanan fintech membantu pengguna dalam
            bertransaksi secara bijak dan bertanggung jawab.
          </p>
        </section>

        {/* CONTENT */}
        <section className="risiko-content">
          <article className="risiko-card">
            <h2>Risiko Fintech</h2>
            <p>
              Meskipun memberikan kemudahan, fintech juga memiliki sejumlah
              risiko seperti kebocoran data pribadi, penyalahgunaan informasi,
              serta risiko keuangan akibat kurangnya pemahaman pengguna.
            </p>
          </article>

          <article className="risiko-card">
            <h2>Penipuan Digital</h2>
            <p>
              Penipuan digital dalam fintech dapat terjadi melalui phishing,
              aplikasi palsu, hingga penawaran investasi dengan imbal hasil
              tidak wajar. Kurangnya literasi digital menjadi faktor utama
              meningkatnya kasus penipuan.
            </p>
          </article>

          <article className="risiko-card">
            <h2>Cara Menggunakan Fintech dengan Aman</h2>
            <p>
              Pengguna disarankan untuk menggunakan aplikasi fintech yang
              terdaftar dan diawasi oleh otoritas resmi, menjaga kerahasiaan
              data pribadi, serta rutin memperbarui keamanan akun.
            </p>
          </article>

          <article className="risiko-card highlight">
            <h2>Tips “Saring Sebelum Sharing dan Transaksi”</h2>
            <ul>
              <li>Periksa legalitas aplikasi fintech sebelum digunakan</li>
              <li>Jangan mudah tergiur imbal hasil tinggi</li>
              <li>Hindari membagikan kode OTP dan data pribadi</li>
              <li>Gunakan kata sandi yang kuat dan unik</li>
              <li>Verifikasi informasi sebelum melakukan transaksi</li>
            </ul>
          </article>
        </section>

        {/* NAVIGATION */}
        <section className="risiko-navigation">
          <Link to="/jenis" className="nav-btn nav-prev">
            ← Kembali ke Jenis Fintech
          </Link>

          <Link to="/kuis" className="nav-btn nav-next">
            Lanjut ke Kuis →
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

export default Risiko;

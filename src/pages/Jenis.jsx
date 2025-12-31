import "../App.css";
import "./Jenis.css";
import reactLogo from "../assets/logo.png";
import { useState } from "react";
import { Link } from "react-router-dom";

const fintechData = [
  {
    title: "Payment (E-Wallet & E-Money)",
    desc: "Fintech payment memfasilitasi transaksi pembayaran non-tunai secara cepat dan aman menggunakan teknologi digital.",
    example: "Contoh: OVO, GoPay, DANA, LinkAja",
    pros: "Praktis, cepat, banyak promo",
    cons: "Risiko keamanan data dan konsumtif",
  },
  {
    title: "Lending (Pinjaman Online)",
    desc: "Layanan pinjaman berbasis teknologi yang mempertemukan pemberi dana dan peminjam secara langsung.",
    example: "Contoh: Kredivo, Akulaku, Modalku",
    pros: "Akses mudah dan cepat",
    cons: "Bunga tinggi dan risiko gagal bayar",
  },
  {
    title: "Investment (Investasi Digital)",
    desc: "Platform digital yang memungkinkan masyarakat berinvestasi secara online dengan modal terjangkau.",
    example: "Contoh: Bibit, Ajaib, Bareksa",
    pros: "Mudah diakses dan transparan",
    cons: "Risiko fluktuasi pasar",
  },
  {
    title: "Crowdfunding",
    desc: "Penggalangan dana digital untuk mendukung proyek sosial, bisnis, atau kreatif.",
    example: "Contoh: Kitabisa, GandengTangan",
    pros: "Mendukung UMKM dan sosial",
    cons: "Risiko proyek tidak berjalan",
  },
  {
    title: "Insurtech",
    desc: "Inovasi teknologi di bidang asuransi untuk meningkatkan efisiensi layanan dan klaim.",
    example: "Contoh: PasarPolis, Qoala",
    pros: "Proses klaim cepat dan mudah",
    cons: "Pemahaman produk masih rendah",
  },
];

function Jenis() {
  const [selected, setSelected] = useState(null);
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
      <main className="jenis-page">
        {/* HEADER */}
        <section className="jenis-hero">
          <span className="jenis-badge">Materi Inti</span>
          <h1>Jenis-Jenis Financial Technology</h1>
          <p>
            Kenali berbagai jenis fintech yang berkembang di Indonesia beserta
            karakteristiknya.
          </p>
        </section>

        {/* LIST */}
        {!selected && (
          <section className="jenis-list">
            {fintechData.map((item, index) => (
              <div
                key={index}
                className="jenis-card"
                onClick={() => setSelected(item)}
              >
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className="jenis-link">Baca Detail</span>
              </div>
            ))}
          </section>
        )}

        {/* DETAIL */}
        {selected && (
          <section className="jenis-detail">
            <h2>{selected.title}</h2>
            <p className="detail-desc">{selected.desc}</p>

            <div className="detail-box">
              <strong>Contoh Aplikasi di Indonesia</strong>
              <p>{selected.example}</p>
            </div>

            <div className="detail-grid">
              <div className="detail-card">
                <h4>Kelebihan</h4>
                <p>{selected.pros}</p>
              </div>
              <div className="detail-card">
                <h4>Kekurangan</h4>
                <p>{selected.cons}</p>
              </div>
            </div>

            <button className="btn-back" onClick={() => setSelected(null)}>
              ← Kembali ke Daftar
            </button>
          </section>
        )}
        <section className="jenis-navigation">
          <Link to="/materi" className="nav-btn nav-prev">
            ← Kembali ke Materi Fintech
          </Link>

          <Link to="/risiko" className="nav-btn nav-next">
            Lanjut ke Risiko & Keamanan →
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

export default Jenis;

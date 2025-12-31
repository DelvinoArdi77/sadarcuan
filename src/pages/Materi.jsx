import "../App.css";
import "./Materi.css";
import reactLogo from "../assets/logo.png";
import { Link } from "react-router-dom";

function Materi() {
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
      <main className="materi-page">
        {/* HEADER */}
        <section className="materi-hero">
          <span className="materi-badge">Materi Pembelajaran</span>
          <h1>Pengantar Financial Technology (Fintech)</h1>
          <p>
            Pelajari konsep dasar fintech sebagai fondasi memahami layanan
            keuangan digital di era modern.
          </p>
        </section>

        {/* CONTENT */}
        <section className="materi-content">
          <article className="materi-card">
            <h2>Pengertian Fintech</h2>
            <p>
              Financial Technology (Fintech) merupakan inovasi di bidang layanan
              keuangan yang mengintegrasikan teknologi digital untuk menciptakan
              sistem keuangan yang lebih efisien, cepat, dan mudah diakses oleh
              masyarakat. Fintech hadir sebagai solusi atas keterbatasan layanan
              keuangan konvensional dengan memanfaatkan internet, perangkat
              mobile, dan teknologi informasi modern.
            </p>
            <p>
              Melalui fintech, berbagai aktivitas keuangan seperti pembayaran,
              peminjaman dana, investasi, hingga pengelolaan keuangan pribadi
              dapat dilakukan secara digital tanpa harus datang langsung ke
              lembaga keuangan. Hal ini menjadikan fintech sebagai pendorong
              utama dalam meningkatkan inklusi keuangan, khususnya bagi
              masyarakat yang sebelumnya sulit menjangkau layanan perbankan.
            </p>
          </article>

          <article className="materi-card">
            <h2>Sejarah dan Perkembangan Fintech</h2>
            <p>
              Perkembangan fintech tidak terjadi secara instan, melainkan
              melalui beberapa tahap seiring dengan kemajuan teknologi
              informasi. Pada tahap awal, teknologi keuangan digunakan untuk
              mendukung sistem perbankan tradisional seperti ATM dan layanan
              perbankan elektronik.
            </p>
            <p>
              Seiring berkembangnya internet dan perangkat mobile, fintech mulai
              bertransformasi menjadi layanan digital yang berdiri secara
              mandiri, seperti dompet digital, pinjaman online, dan platform
              investasi daring. Di Indonesia, perkembangan fintech semakin pesat
              setelah meningkatnya penggunaan smartphone dan dukungan regulasi
              dari otoritas keuangan.
            </p>
            <p>
              Saat ini, fintech terus berkembang dengan memanfaatkan teknologi
              canggih seperti kecerdasan buatan (AI), big data, dan blockchain
              untuk meningkatkan keamanan, transparansi, serta pengalaman
              pengguna dalam bertransaksi.
            </p>
          </article>

          <article className="materi-card">
            <h2>Peran Fintech dalam Kehidupan Sehari-hari</h2>
            <p>
              Fintech memiliki peran yang sangat penting dalam kehidupan
              sehari-hari masyarakat modern. Salah satu peran utamanya adalah
              mempermudah proses transaksi pembayaran, baik untuk kebutuhan
              konsumsi, transportasi, maupun layanan publik melalui sistem
              pembayaran digital.
            </p>
            <p>
              Selain itu, fintech juga berperan dalam membantu masyarakat
              mengelola keuangan secara lebih terencana melalui aplikasi
              pencatatan keuangan, investasi digital, dan perencanaan anggaran.
              Hal ini membantu pengguna dalam mengambil keputusan keuangan yang
              lebih bijak.
            </p>
            <p>
              Di sisi lain, fintech turut mendorong pertumbuhan ekonomi dengan
              menyediakan akses pendanaan bagi pelaku usaha kecil dan menengah
              (UMKM) serta memperluas inklusi keuangan di berbagai lapisan
              masyarakat.
            </p>
          </article>
        </section>

        {/* VIDEO */}
        <section className="materi-video">
          <h2>Video Pembelajaran</h2>
          <p>
            Tonton video berikut untuk memperkuat pemahaman mengenai fintech.
          </p>

          <div className="video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/dGJ1akEdgHE"
              title="Video Pengantar Fintech"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>

        {/* NEXT FLOW */}
        <section className="materi-next">
          <h3>Lanjutkan Pembelajaran</h3>
          <p>
            Setelah memahami dasar fintech, lanjutkan ke materi jenis-jenis
            fintech.
          </p>
          <Link to="/jenis" className="btn-next">
            Lanjut ke Jenis Fintech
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

export default Materi;

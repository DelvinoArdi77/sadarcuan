import "../App.css";
import "./Kuis.css";
import reactLogo from "../assets/logo.png";
import { useState } from "react";
import { Link } from "react-router-dom";

const questions = [
  {
    question:
      "Jika kamu memiliki uang sebesar Rp1.000.000, apa yang akan kamu lakukan?",
    options: [
      { text: "Simpan di e-wallet", score: 1 },
      { text: "Investasi reksa dana", score: 2 },
      { text: "Pinjamkan lewat P2P lending", score: 2 },
      { text: "Investasi aset berisiko tinggi", score: 3 },
    ],
  },
  {
    question: "Bagaimana sikap kamu terhadap risiko kehilangan uang?",
    options: [
      { text: "Sangat menghindari risiko", score: 1 },
      { text: "Siap menerima risiko kecil", score: 2 },
      { text: "Siap menerima risiko besar", score: 3 },
    ],
  },
  {
    question: "Tujuan utama kamu menggunakan fintech adalah?",
    options: [
      { text: "Keamanan dan kemudahan transaksi", score: 1 },
      { text: "Pertumbuhan dana jangka menengah", score: 2 },
      { text: "Keuntungan tinggi dalam waktu singkat", score: 3 },
    ],
  },
];

function Kuis() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(null);

  const handleAnswer = (value) => {
    const newScore = score + value;

    if (current + 1 < questions.length) {
      setScore(newScore);
      setCurrent(current + 1);
    } else {
      let profile = {};

      if (newScore <= 4) {
        profile = {
          title: "Profil Risiko Konservatif",
          desc: "Anda cenderung mengutamakan keamanan dan stabilitas dalam keputusan finansial.",
          rec: "E-wallet, tabungan digital, reksa dana pasar uang.",
        };
      } else if (newScore <= 6) {
        profile = {
          title: "Profil Risiko Moderat",
          desc: "Anda seimbang antara keamanan dan potensi keuntungan.",
          rec: "Reksa dana campuran, P2P lending terpercaya.",
        };
      } else {
        profile = {
          title: "Profil Risiko Agresif",
          desc: "Anda berani mengambil risiko tinggi demi peluang keuntungan besar.",
          rec: "Saham digital, kripto, investasi berisiko tinggi.",
        };
      }

      setResult(profile);
    }
  };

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
      <main className="quiz-page">
        {/* HERO */}
        <section className="quiz-hero">
          <span className="quiz-badge">Risk Profile Quiz</span>
          <h1>Kuis Profil Risiko Fintech</h1>
          <p>
            Jawab {questions.length} pertanyaan berikut untuk mengetahui profil
            risiko finansial Anda.
          </p>
        </section>

        {/* QUIZ */}
        {!result && (
          <section className="quiz-card">
            <h2>{questions[current].question}</h2>

            <div className="quiz-options">
              {questions[current].options.map((opt, i) => (
                <button
                  key={i}
                  className="quiz-option"
                  onClick={() => handleAnswer(opt.score)}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            <p className="quiz-progress">
              Pertanyaan {current + 1} dari {questions.length}
            </p>
          </section>
        )}

        {/* RESULT */}
        {result && (
          <section className="quiz-result">
            <h2>{result.title}</h2>
            <p>{result.desc}</p>

            <div className="result-box">
              <strong>Rekomendasi Fintech:</strong>
              <p>{result.rec}</p>
            </div>

            <Link to="/dashboard" className="quiz-btn secondary">
              Kembali ke Dashboard
            </Link>
          </section>
        )}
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

export default Kuis;

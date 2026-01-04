import Link from "next/link";
import { AiOutlineHome, AiOutlineUser } from "react-icons/ai";
import { BsFolder2Open, BsAward } from "react-icons/bs";
import { FiExternalLink } from "react-icons/fi";

export default function Certifications() {
  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <nav className="nav-links">
          <Link href="/">
            <AiOutlineHome /> Home
          </Link>
          <Link href="/about">
            <AiOutlineUser /> About
          </Link>
          <Link href="/projects">
            <BsFolder2Open /> Projects
          </Link>
          <Link href="/certifications" className="active">
            <BsAward /> Certifications
          </Link>
        </nav>
      </header>

      <main className="certifications-page">
        {/* ================= HEADER ================= */}
        <section className="certifications-header">
          <h1>
            My <span className="highlight-blue">Certifications</span>
          </h1>
          <p>Here are a few certification courses I’ve completed.</p>
        </section>

        {/* ================= GRID ================= */}
        <section className="certifications-grid">
          {[
            "NVIDIA - Fundamentals Of Deep Learning",
            "Data Science With Python",
            "Certificates Of Publication Reasearch Paper",
            "TCSIQN Certificate",
            "Machine Learning -VTU Certificate",
            "React JS and Redux Course",
            "Full Stack Internship",
            "Orcale Certificate",
            "JavaScript",
          ].map((title, index) => (
            <div className="cert-card" key={index}>
              {/* FIXED IMAGE PATH */}
              <img
                src={`/certificates/N${index + 1}.png`}
                alt={title}
              />
              <h3>{title}</h3>
              <a href="#" className="view-btn">
                <FiExternalLink /> View Certificate
              </a>
            </div>
          ))}
        </section>

        <footer className="footer">
          © 2025 Muttanna Singadi | Portfolio
        </footer>
      </main>
    </>
  );
}

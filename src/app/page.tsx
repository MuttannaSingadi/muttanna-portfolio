import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { AiOutlineHome, AiOutlineUser } from "react-icons/ai";
import { BsFolder2Open, BsAward } from "react-icons/bs";

export default function Home() {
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

          <Link href="/certifications">
            <BsAward /> Certifications
          </Link>
        </nav>
      </header>

      <main>
        {/* ================= HERO SECTION ================= */}
        <section className="hero" id="home">
          <p className="hero-hi">Hi There! 👋</p>

          <h1 className="hero-name">
            I&apos;M <span className="highlight">Muttanna Singadi</span>
          </h1>

          <p className="hero-role">
            Full Stack Developer | PHP | MERN | Java | AI/ML | Python
          </p>

          {/* FIXED SKILL BOX */}
          <div className="marquee-wrapper">
            <div className="marquee-box">
              <span>Full Stack Developer</span>
              <span>PHP & Java Developer</span>
              <span>MERN Stack</span>
              <span>AI & Machine Learning</span>
            </div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <section className="about" id="about">
          <h2 className="about-title">
            LET ME <span className="highlight-blue">INTRODUCE</span> MYSELF
          </h2>

          <p>
            I&apos;m <strong>Muttanna Singadi</strong>, an <strong>MCA graduate</strong> and a
            passionate technology professional with a strong focus on full stack
            development, Java, Python, MySQL, PHP, and AI/ML.
          </p>

          <p>
            I have hands-on experience with{" "}
            <span className="blue">
              full stack development, MySQL, JavaScript & Java
            </span>
            , and I enjoy building scalable web and mobile applications using
            modern technologies.
          </p>

          <p>
            I am driven by a problem-solving mindset and enjoy applying technology
            to real-world challenges. I am always eager to learn new skills, adapt
            to emerging technologies, and collaborate effectively in team
            environments.
          </p>
        </section>

        {/* ================= SOCIAL SECTION ================= */}
        <section className="social">
          <h2>FIND ME ON</h2>
          <p className="social-sub">
            Feel free to <span className="highlight-blue">connect</span> with me
          </p>

          <div className="social-icons">
            <a
              href="https://github.com/MuttannaSingadi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/muttanna-singadi-311705292/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="mailto:muttufs565@gmail.com"
              aria-label="Email"
            >
              <MdEmail />
            </a>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="footer">
          © 2025 Muttanna Singadi | Portfolio
        </footer>
      </main>
    </>
  );
}

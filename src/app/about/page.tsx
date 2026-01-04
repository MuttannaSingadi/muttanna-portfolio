import Link from "next/link";

/* ===== NAVBAR ICONS ===== */
import { AiOutlineHome, AiOutlineUser } from "react-icons/ai";
import { BsFolder2Open, BsAward } from "react-icons/bs";

/* ===== SKILL ICONS ===== */
import {
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaPython,
  FaJs,
  FaAngular,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
   FaPhp,
} from "react-icons/fa";

import {
  SiOracle,
  SiMongodb,
  SiMysql,
  SiFlask,
  SiTensorflow,
} from "react-icons/si";

/* ===== TOOL ICONS ===== */
import { FaWindows, FaDocker } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";
import { SiPostman, SiIntellijidea, SiEclipseide } from "react-icons/si";

export default function About() {
  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <nav className="nav-links">
          <Link href="/">
            <AiOutlineHome /> Home
          </Link>

          <Link href="/about" className="active">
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

      <main className="about-page">

        {/* ================= ABOUT INTRO ================= */}
        <section className="about-intro">
          <h1>
            Know Who <span className="section-title">I'M</span>
          </h1>

          <p>
            Hello, I am <span className="section-title">Muttanna Singadi</span>, an
            <strong> MCA graduate</strong> with a strong interest in full stack
            development, Java, Python, MySQL, PHP, and modern technologies.
          </p>

          <p>
            I am from <span className="highlight-blue">Alnavar</span>, Karnataka, India.
          </p>

          <p>
            I have gained practical experience through academic projects and internships,
            working on real-world applications. I enjoy building scalable web applications
            and continuously improving my technical skills.
          </p>
        </section>

        {/* ================= SKILLS ================= */}
        <section className="skills">
          <h2 className="section-title">Professional Skillset</h2>

          <div className="skills-grid">
            {/* Frontend */}
            <FaHtml5 title="HTML5" />
            <FaCss3Alt title="CSS3" />
            <FaJs title="JavaScript" />
            <FaAngular title="Angular" />

            {/* Backend */}
            <FaJava title="Java" />
            <FaPython title="Python" />
            <FaNodeJs title="Node.js" />
            <SiFlask title="Flask" />
           <FaPhp title="PHP" />


            {/* Databases */}
            <SiOracle title="Oracle Database" />
            <SiMysql title="MySQL" />
            <SiMongodb title="MongoDB" />

            {/* AI / ML */}
            <SiTensorflow title="AI / Machine Learning" />

            {/* Version Control */}
            <FaGitAlt title="Git" />
            <FaGithub title="GitHub" />
          </div>
        </section>

        {/* ================= TOOLS ================= */}
        <section className="tools">
          <h2 className="section-title">
            Tools <span className="highlight-blue">I use</span>
          </h2>

          <div className="skills-grid">
            <FaWindows title="Windows OS" />
            <VscCode title="Visual Studio Code" />
            <SiEclipseide title="Eclipse IDE" />
            <SiIntellijidea title="IntelliJ IDEA" />
            <FaGithub title="GitHub" />
            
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

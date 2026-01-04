import Link from "next/link";
import { AiOutlineHome, AiOutlineUser } from "react-icons/ai";
import { BsFolder2Open, BsAward, BsGithub } from "react-icons/bs";

export default function Projects() {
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
          <Link href="/projects" className="active">
            <BsFolder2Open /> Projects
          </Link>
          <Link href="/certifications">
            <BsAward /> Certifications
          </Link>
        </nav>
      </header>

      <main className="projects-page">
        {/* ================= TITLE ================= */}
        <section className="projects-header">
          <h1>
            My Recent <span className="highlight-blue">Works</span>
          </h1>
          <p>Here are a few projects I’ve worked on recently.</p>
        </section>

        {/* ================= PROJECT GRID ================= */}
        <section className="projects-grid-page">
          {/* PROJECT 1 */}
          <div className="project-box">
            <img
              src="/projects/p1.png"
              alt="Intelligent Driver Phone Distraction Alert System"
            />
            <h3>Intelligent Driver Phone Distraction Alert System</h3>
            <p>
              A deep learning–based system developed using Python to detect
              mobile phone usage by drivers in real time. The system analyzes
              video frames to identify distracted driving behavior and provides
              alerts to improve road safety.
            </p>
            <p className="tech">
              Technologies: HTML, CSS, Python, Flask, Deep Learning
            </p>
            <a
              href="https://github.com/MuttannaSingadi/Intelligent-Driver-Phone-Distraction-Alert-System-Using-Deep-learning"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsGithub /> GitHub
            </a>
          </div>

          {/* PROJECT 2 */}
          <div className="project-box">
            <img
              src="/projects/p2.png"
              alt="Digital School Management System"
            />
            <h3>Digital School Management System</h3>
            <p>
              A web-based school management system developed to digitalize
              academic and administrative operations. The system manages student
              records, staff details, attendance and fees,improving efficiency
              and data accuracy.
            </p>
            <p className="tech">
              Technologies: HTML, CSS, PHP, MySQL, JavaScript
            </p>
            <a
              href="https://github.com/MuttannaSingadi/Smart-School-System"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsGithub /> GitHub
            </a>
          </div>

          <div className="project-box">
            <img
              src="/projects/p3.png"
              alt="Electrical and Hardware Shop Management System"
            />
            <h3>Electrical & Hardware Shop Management System</h3>
            <p>
              A web-based management system designed for electrical and hardware
              shops to manage products, customers, orders, and billing efficiently. The system helps streamline inventory management,
              sales tracking, and customer records.
            </p>
            <p className="tech">Technologies: HTML, CSS, PHP, MySQL</p>
            <a
              href="https://github.com/MuttannaSingadi/Online-Electrical-Management-System"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsGithub /> GitHub
            </a>
          </div>

          <div className="project-box">
            <img
              src="/projects/p4.png"
              alt="Laptop Inventory System"
            />
            <h3>Laptop Inventory System</h3>
            <p>
              A Java-based application developed to manage laptop inventory
              details including model, specifications, quantity, and
              availability. The system helps organize records efficiently using
              object-oriented programming.
            </p>
            <p className="tech">Technologies: Java, JDBC, MySQL, Spring Framework</p>
            <a
              href="https://github.com/MuttannaSingadi/Laptop-Inventory-System"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsGithub /> GitHub
            </a>
          </div>
        </section>

        <footer className="footer">© 2025 Muttanna Singadi | Portfolio</footer>
      </main>
    </>
  );
}

export default function Resume() {
  return (
    <div>
      <div className="resume-actions">
        <button className="pill-btn">download pdf ↗</button>
      </div>
      <div className="resume">
        <h2>Sharath</h2>
        <div className="role">Software Engineer · Final-year B.Tech CS Student</div>
        <div className="contact-row">
          <span>📍 Hyderabad, India</span>
          <span>✉️ sharath@example.com</span>
          <span>🔗 linkedin.com/in/sharath</span>
          <span>💻 github.com/sharath</span>
        </div>

        <section>
          <h4>Summary</h4>
          <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.6, margin: 0 }}>
            Final-year Computer Science student at Anurag University (graduating 2027)
            with hands-on experience building full-stack web applications and
            object-oriented systems in Java. Comfortable across the stack — React on
            the frontend, Node/Express and MySQL on the backend — with a strong eye
            for clean UI and maintainable architecture.
          </p>
        </section>

        <section>
          <h4>Education</h4>
          <div className="entry">
            <div className="entry-head">
              <span>B.Tech, Computer Science</span>
              <span>2023 – 2027</span>
            </div>
            <div className="entry-sub">Anurag University, Hyderabad</div>
          </div>
        </section>

        <section>
          <h4>Projects</h4>

          <div className="entry">
            <div className="entry-head">
              <span>HireSphere — Job Portal</span>
              <span>React · Node.js · MySQL</span>
            </div>
            <ul>
              <li>Full-stack job portal with role-based access for recruiters and applicants.</li>
              <li>Implemented OAuth login, real-time chat, and Cloudinary-based file uploads.</li>
            </ul>
          </div>

          <div className="entry">
            <div className="entry-head">
              <span>Teachify - Course Marketplace</span>
              <span>React · Express · MySQL</span>
            </div>
            <ul>
              <li>Built a course marketplace with instructor dashboards and student enrollment flows.</li>
              <li>Designed authenticated views driven by real data rather than static placeholders.</li>
            </ul>
          </div>

          <div className="entry">
            <div className="entry-head">
              <span>Banking System Simulation Engine</span>
              <span>Java</span>
            </div>
            <ul>
              <li>Modeled core banking operations using Template Method, Singleton, Factory, and Observer patterns.</li>
              <li>Fully debugged and packaged to demonstrate advanced OOP design.</li>
            </ul>
          </div>
        </section>

        <section>
          <h4>Skills</h4>
          <div className="skills-grid">
            {["Java", "Python", "JavaScript", "React", "Node.js", "Express", "MySQL", "Git", "CI/CD", "Cloud Basics"].map(
              (skill) => (
                <span className="skill-chip" key={skill}>
                  {skill}
                </span>
              )
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
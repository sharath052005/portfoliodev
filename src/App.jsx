import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import GalleryBanner from "./components/GalleryBanner.jsx";
import Project from "./components/Project.jsx";
import FunCard from "./components/FunCard.jsx";
import Footer from "./components/Footer.jsx";
import Resume from "./components/Resume.jsx";
import Frame58 from "./assets/Frame 58.png";
import Frame59 from "./assets/Frame 59.png";

export default function App() {
  const [page, setPage] = useState("work");

  return (
    <div className="page">
      <Header page={page} setPage={setPage} />

      {page === "work" ? <WorkPage /> : <Resume />}
    </div>
  );
}

function WorkPage() {
  return (
    <>
      <Hero />

      <div className="divider">
        <div className="line" />
        ✦
        <div className="line" />
      </div>

      <div className="section-label">
        — Projects 
      </div>

      {/*<GalleryBanner />*/}

      <Project
        title="HireSphere - connecting talent to opportunity"
        ctaLabel="View HireSphere"
        githubLabel="GitHub Repo"
        projectLink = "https://hiresphereweb.netlify.app/"
        githubLink = "https://github.com/sharath052005/job-portal-app"
        paragraphs={[
          "A full-stack job portal that helps recruiters post roles and candidates apply, chat, and track applications in one place.",
          "Built end-to-end: OAuth login, role-based dashboards, real-time chat, and Cloudinary-powered resume/media uploads.",
        ]}
        mock={Frame59}
      />

      <Project
        title="Teachify - learning made accessible"
        projectLink = "https://teachifyweb.netlify.app/"
        githubLink = "https://github.com/sharath052005/Teachify"
        paragraphs={[
          "A course marketplace where instructors publish content and students enroll, track progress, and learn at their own pace.",
          "Focused on real authenticated data over placeholder stats, with clean component architecture across the stack.",
        ]}
        ctaLabel="View Teachify"
        githubLabel="GitHub Repo"
        mock={Frame58}
      />

      {/*<Project
        title="Banking System Simulation Engine"
        paragraphs={[
          "A Java-based simulation of core banking operations, built to demonstrate advanced object-oriented design.",
          "Modeled accounts, transactions, and notifications using Template Method, Singleton, Factory, and Observer patterns — fully debugged and packaged.",
        ]}
        ctaLabel="View Project"
        githubLabel="GitHub Repo"
        mock={{
          title: "Transaction Engine",
          stats: [
            { label: "Accounts", value: "1,204" },
            { label: "Txns/day", value: "8,540" },
            { label: "Uptime", value: "99.9%" },
          ],
          bars: [
            { label: "Successful txns", pct: "97%" },
            { label: "Fraud flags resolved", pct: "100%" },
          ],
        }}
      />

      <div className="divider">
        <div className="line" />
        ✦
        <div className="line" />
      </div>

      <div className="section-label">— just for fun (｀･ω･´)</div>

      <FunCard
        tone="blue"
        emoji="🎨"
        title="Thumbnail Design Studio"
        description="Freelance YouTube thumbnail design under my own name — from concept to a full client onboarding package: contract, invoice, welcome pack, and feedback flow."
        ctaLabel="View Portfolio"
      />

      <FunCard
        tone="lilac"
        emoji="🪄"
        title="UI/UX on LinkedIn"
        description="Building a visual identity and content system to share UI/UX insights with design students and working professionals."
        ctaLabel="Visit LinkedIn"
      />*/}

      <div className="divider">
        <div className="line" />
        ✦
        <div className="line" />
      </div>

      <Footer />
    </>
  );
}
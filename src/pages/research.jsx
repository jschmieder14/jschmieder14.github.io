import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { ResearchEntry } from "./researchEntry";
import { researchData } from "./researchData";
import "../styles/research.css";

function Research() {
  const { experiences, publications, bookChapters, otherMaterials, manuscripts, abstracts, presentations } = researchData;

  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Research Experience</h2>
          {experiences.map((exp) => (
            <ResearchEntry key={exp.id} {...exp} />
          ))}
        </section>

        <section>
          <h2>Publications</h2>
          <ul>{publications.map((pub, i) => <li key={i}>{pub}</li>)}</ul>
        </section>

        <section>
          <h2>Book Chapters</h2>
          <ul>{bookChapters.map((b, i) => <li key={i}>{b}</li>)}</ul>
        </section>

        <section>
          <h2>Other Materials</h2>
          <ul>{otherMaterials.map((m, i) => <li key={i}>{m}</li>)}</ul>
        </section>

        <section>
          <h2>Manuscripts in Preparation</h2>
          <ul>{manuscriptsInPreparation.map((m, i) => <li key={i}>{m}</li>)}</ul>
        </section>

        <section>
          <h2>Abstracts</h2>
          <ul>{abstracts.map((a, i) => <li key={i}>{a}</li>)}</ul>
        </section>

        <section>
          <h2>Presentations</h2>
          <ul>
            {presentations.map((p, i) => (
              <li key={i}>
                <span className="event">{p.event}</span>
                <span className="presentation-title">{p.title}</span>
                <span className="institution">{p.institution}</span>
                <span className="date-range">{p.dateRange}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Patents</h2>
          {/* Add future patent entries here */}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Research;

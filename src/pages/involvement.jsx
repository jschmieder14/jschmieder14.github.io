import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/involvement.css";

function Involvement() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <section>
          <h2>Student Involvement</h2>

          <article className="student-organization">
            <h3 className="organization-name">University of Toledo Graduate Student Association</h3>
            <p className="date-range">2024–Present</p>
          </article>

          <article className="student-organization">
            <h3 className="organization-name">Council of Biomedical Graduate Students</h3>
            <p className="date-range">2024–Present</p>
          </article>

          <article className="student-organization">
            <h3 className="organization-name">American Medical Association</h3>
            <p className="date-range">2022–Present</p>
          </article>

          <article className="student-organization">
            <h3 className="organization-name">Medically Oriented Outdoor Situational Education (MOOSE) Club</h3>
            <p className="date-range">2022–Present</p>
          </article>

          <article className="student-organization">
            <h3 className="organization-name">Business of Medicine Club</h3>
            <p className="date-range">2022–2024</p>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Involvement;

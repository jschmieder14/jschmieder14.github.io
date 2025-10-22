import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/mentorship.css";

function Mentorship() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <section>
          <h2>Mentored Students and Other Professionals</h2>

          <article className="mentee">
            <h3 className="mentee-name">Sana Siddiqui</h3>
            <p className="degree">Master of Science, Biomedical Science</p>
            <p className="dates">September 2024–Present</p>
            <p className="status">Graduate Student, The University of Toledo</p>
            <p className="mentor-context">The University of Toledo – Research Assistant (2022–Present)</p>
          </article>

          <article className="mentee">
            <h3 className="mentee-name">Colton Smock</h3>
            <p className="degree">Master of Science, Biomedical Science</p>
            <p className="dates">September 2024–Present</p>
            <p className="status">Graduate Student, The University of Toledo</p>
            <p className="mentor-context">The University of Toledo – Research Assistant (2022–Present)</p>
          </article>

          <article className="mentee">
            <h3 className="mentee-name">Michael Petrovski</h3>
            <p className="degree">Doctor of Medicine</p>
            <p className="dates">May 2024–Present</p>
            <p className="status">Medical Student, The University of Toledo</p>
            <p className="mentor-context">The University of Toledo – Research Assistant (2022–Present)</p>
          </article>

          <article className="mentee">
            <h3 className="mentee-name">Khalil El Dairi</h3>
            <p className="degree">Doctor of Medicine</p>
            <p className="dates">September 2023–Present</p>
            <p className="status">Medical Student, The University of Toledo</p>
            <p className="mentor-context">The University of Toledo – Research Assistant (2022–Present)</p>
          </article>

          <article className="mentee">
            <h3 className="mentee-name">Annah Anyam Afah</h3>
            <p className="degree">Master of Science, Biomedical Science</p>
            <p className="dates">September 2023–July 2024</p>
            <p className="status">Graduate Student, The University of Toledo</p>
            <p className="mentor-context">The University of Toledo – Research Assistant (2022–Present)</p>
          </article>

          <article className="mentee example">
            <h3 className="mentee-name">Student/Mentor Name</h3>
            <p className="degree">Degree, Major</p>
            <p className="dates">Dates Mentored</p>
            <p className="status">Current Job Title, Employer</p>
            <p className="awards">Awards</p>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Mentorship;

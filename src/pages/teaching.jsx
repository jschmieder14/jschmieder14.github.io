import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/teaching.css";

function Teaching() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <section>
          <h2>Teaching Experience</h2>

          <article>
            <h3 className="institution">
              The University of Toledo <span className="date-range">(2022–Present)</span>
            </h3>

            <div className="course">
              <h4 className="course-title">
                SOMN 702, “Data Science and Publishing Experience,” Pre-Clinical Elective Course
              </h4>
              <p>
                <span className="role">Student Mentor</span>{" "}
                <span className="date-range">January 2025–May 2025</span>
              </p>
              <ul className="responsibilities">
                <li>Lead groups of students through idea generation for research</li>
                <li>Provided guidance in data interpretation</li>
              </ul>
            </div>

            <div className="course">
              <h4 className="course-title">
                SOMN 619, “Research Exploration I: Hypothesis to Submission,” Pre-Clinical Elective Course
              </h4>
              <p>
                <span className="role">Student Mentor</span>{" "}
                <span className="date-range">January 2025–May 2025</span>
              </p>
              <ul className="responsibilities">
                <li>Provided mentorship to students in developing research hypotheses</li>
                <li>Aided students in study design and statistical analysis</li>
              </ul>
            </div>

            <div className="course">
              <h4 className="course-title">NSCI 3050, “Fundamentals of Neuroscience II,” Undergraduate Course</h4>
              <p>
                <span className="role">Teaching Assistant</span>{" "}
                <span className="date-range">August 2024–December 2024</span>
              </p>
              <ul className="responsibilities">
                <li>Taught neuroscience students principles of the sensory and motor system</li>
                <li>Wrote homework assignments and examination questions</li>
              </ul>
            </div>
          </article>

          <article>
            <h3 className="institution">
              Iowa State University <span className="date-range">(2018–2022)</span>
            </h3>

            <div className="course">
              <h4 className="course-title">Honors 121, “First-Year Honors Seminar,” Undergraduate Course</h4>
              <p>
                <span className="role">Teaching Assistant</span>{" "}
                <span className="date-range">August 2018–December 2018</span>
              </p>
              <ul className="responsibilities">
                <li>Introduced students to the Honors Program at Iowa State University</li>
                <li>Prepared resources for students to be successful in an undergraduate education</li>
              </ul>
            </div>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Teaching;

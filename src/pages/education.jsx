import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/education.css";

function Education() {
  return (
    <>
      <Header />
      <Navbar />
      
      <main>
        <section>
          <h2>The University of Toledo College of Medicine and Life Sciences</h2>
          <p>
            <span className="degree-type">Doctor of Medicine</span>,
            <span className="expected-year">expected 2029</span>
            <span className="date-range">August 2022 – Present</span>
          </p>
        </section>

        <section>
          <h2>The University of Toledo College of Medicine and Life Sciences</h2>
          <p>
            <span className="degree-type">Doctor of Philosophy, Bioinformatics</span>,
            <span className="expected-year">expected 2029</span>
            <span className="date-range">August 2022 – Present</span>
          </p>
          <p>
            Dissertation:
            <em className="dissertation-title">
              Employing multimodal assessment towards the development and assessment of
              state-of-the-art machine learning based clinical decision support systems 
              for generalized anxiety disorder
            </em>
          </p>
        </section>

        <section>
          <h2>Iowa State University College of Engineering</h2>
          <p>
            <span className="degree-type">Master of Science, Mechanical Engineering</span>
            <span className="date-range">August 2021 – May 2022</span>
          </p>
          <ul>
            <li className="minor">Minor in Applied Mathematics</li>
            <li className="thesis-title">
              Thesis: <em>On-Body Trials for Wearable Laser Induced Graphene Biosensors</em>
            </li>
          </ul>
        </section>

        <section>
          <h2>Iowa State University College of Liberal Arts and Sciences</h2>
          <p>
            <span className="degree-type">Bachelor of Science, Biochemistry</span>,
            <span className="distinction">summa cum laude, honors</span>
            <span className="date-range">August 2017 – May 2021</span>
          </p>
          <ul>
            <li className="minor">Minor in Physics</li>
            <li className="honors">Dean’s List each semester</li>
          </ul>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Education;

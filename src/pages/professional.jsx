import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/professional.css";

function ProfessionalExperience() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <section>
          <h2>Professional Experience</h2>

          <article className="professional-entry">
            <h3 className="organization">Academic Enrichment Center</h3>
            <p>
              <span className="role">Peer Mentor</span>
              <span className="date-range">June 2024–Present</span>
            </p>
            <ul className="responsibilities">
              <li>Provided individualized teaching and tutoring services to medical students</li>
              <li>Advised changes and updates to extracurricular activities in the MD program</li>
            </ul>
          </article>

          <article className="professional-entry">
            <h3 className="organization">Little Chute Area School District</h3>
            <p>
              <span className="role">LCCPA/Flex Academy Governance Council Member</span>
              <span className="date-range">June 2024–Present</span>
            </p>
            <ul className="responsibilities">
              <li>Work with other board members to approve budgets and assess contracts</li>
              <li>Listen to student and teacher feedback to improve education quality</li>
            </ul>
          </article>

          <article className="professional-entry">
            <h3 className="organization">Publication Team</h3>
            <p>
              <span className="role">Team Lead</span>
              <span className="date-range">October 2023–Present</span>
            </p>
            <ul className="responsibilities">
              <li>Advised medical students on writing and analyzing research papers</li>
              <li>Provided data analysis and revisions to manuscripts</li>
              <li>Aided students in generating research questions and submitting papers</li>
            </ul>
          </article>

          <article className="professional-entry">
            <h3 className="organization"> Translation: The University of Toledo Journal of Medical Sciences</h3>
            <p>
              <span className="role">Student Reviewer</span>
              <span className="date-range">October 2022–Present</span>
            </p>
            <ul className="responsibilities">
              <li>Give feedback to researchers on their manuscripts</li>
              <li>Provide suggestions for manuscript acceptance to the journal</li>
            </ul>
          </article>

          <article className="professional-entry">
            <h3 className="organization">Interprofessional Approach to Patient Care Program</h3>
            <p>
              <span className="role">Student</span>
              <span className="date-range">August 2022–May 2023</span>
            </p>
            <ul className="responsibilities">
              <li>Collaborate with professional students in various health profession programs</li>
              <li>Understand the role of each health professional in the continuum of care</li>
              <li>Apply effective communication to ensure high quality patient care</li>
            </ul>
          </article>

          <article className="professional-entry">
            <h3 className="organization">CYstarters</h3>
            <p>
              <span className="role">Student</span>
              <span className="date-range">June 2021–August 2021</span>
            </p>
            <ul className="responsibilities">
              <li>Learn about and explore the details about founding and running a company</li>
              <li>Collaborated with other entrepreneurs to enhance personal skills</li>
              <li>Applied new knowledge about business to a self-owned start-up</li>
            </ul>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ProfessionalExperience;

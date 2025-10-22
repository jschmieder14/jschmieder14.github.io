import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/work.css";

function WorkExperience() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <section>
          <h2>Work Experience</h2>

          <article className="work-entry">
            <h3 className="employer">Toledo Mud Hens</h3>
            <p>
              <span className="role">Grounds Crew</span>{" "}
              <span className="date-range">March 2024–Present</span>
            </p>
            <p className="location">Toledo, OH</p>
            <ul className="responsibilities">
              <li>Prepare details pregame for baseball games</li>
              <li>Work with others to manage time and task completion</li>
              <li>Collaborate with other departments to develop unique promotional materials</li>
            </ul>
          </article>

          <article className="work-entry">
            <h3 className="employer">Varsity Music, Inc.</h3>
            <p>
              <span className="role">Chief Executive Officer</span>{" "}
              <span className="date-range">May 2021–Present</span>
            </p>
            <p className="location">Toledo, OH</p>
            <ul className="responsibilities">
              <li>Lead a team of different professionals to coordinate all aspects of business</li>
              <li>Develop relationships with customers that lead to trust in the business brand</li>
              <li>Secure outside funding for early-stage business operations</li>
              <li>Aid in product research, development, engineering, production, and revision</li>
              <li>Evaluate opportunities in music technology via customer discovery</li>
              <li>Coordinate a seamless transition between hardware and software</li>
            </ul>
            <div className="grant-entry">
              <h4>Proof of Commercial Relevance Grant 2022</h4>
              <p className="organization">Iowa Economic Development Authority</p>
            </div>
          </article>

          <article className="work-entry">
            <h3 className="employer">Amerequip Corporation</h3>
            <p>
              <span className="role">Manufacturing Engineer</span>{" "}
              <span className="date-range">May 2018–August 2018</span>
            </p>
            <p className="location">Kiel, WI</p>
            <ul className="responsibilities">
              <li>Used visual basic to automate data analysis</li>
              <li>Developed optimized and standard workspaces</li>
              <li>Used time studies and spaghetti diagrams to analyze processes</li>
            </ul>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default WorkExperience;

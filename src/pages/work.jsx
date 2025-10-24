import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { WorkEntry } from "./workEntry";
import { workData } from "./workData";
import "../styles/work.css";

function WorkExperience() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Work Experience</h2>
          {workData.map(entry => (
            <WorkEntry key={entry.id} {...entry} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default WorkExperience;

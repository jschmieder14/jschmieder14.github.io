import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import LeadershipEntry from "./leadershipEntry";
import { leadershipExperiences } from "./leadershipData";
import "../styles/leadership.css";

function Leadership() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Leadership Experience</h2>
          {leadershipExperiences.map(exp => (
            <LeadershipEntry key={exp.id} {...exp} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Leadership;
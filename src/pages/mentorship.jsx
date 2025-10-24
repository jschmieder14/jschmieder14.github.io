import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { MentorshipEntry } from "./mentorshipEntry";
import { mentorshipData } from "./mentorshipData";
import "../styles/mentorship.css";

function Mentorship() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Mentored Students and Other Professionals</h2>
          {mentorshipData.map(person => (
            <MentorshipEntry key={person.id} {...person} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Mentorship;

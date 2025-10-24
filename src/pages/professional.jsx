import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { ProfessionalEntry } from "./professionalEntry";
import { professionalData } from "./professionalData";
import "../styles/professional.css";

function ProfessionalExperience() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Professional Experience</h2>
          {professionalData.map((entry) => (
            <ProfessionalEntry key={entry.id} {...entry} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default ProfessionalExperience;

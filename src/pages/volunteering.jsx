import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { VolunteeringEntry } from "./volunteeringEntry";
import { volunteeringData } from "./volunteeringData";
import "../styles/volunteering.css";

function Volunteering() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Volunteer Experience</h2>
          {volunteeringData.map((entry) => (
            <VolunteeringEntry key={entry.id} {...entry} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Volunteering;

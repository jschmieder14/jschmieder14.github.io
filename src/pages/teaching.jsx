import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { TeachingEntry } from "./teachingEntry";
import { teachingData } from "./teachingData";
import "../styles/teaching.css";

function Teaching() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Teaching Experience</h2>
          {teachingData.map((entry) => (
            <TeachingEntry key={entry.id} {...entry} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Teaching;

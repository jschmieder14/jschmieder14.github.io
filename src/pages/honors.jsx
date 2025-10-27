import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import HonorsEntry from "./honorsEntry";
import { honorsData } from "./honorsData";
import "../styles/honors.css";

function Honors() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Honors</h2>
          {honorsData.map(honor => (
            <HonorsEntry key={honor.id} {...honor} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Honors;

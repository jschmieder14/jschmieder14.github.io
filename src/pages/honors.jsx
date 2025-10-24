import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { HonorEntry } from "./honorEntry";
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
            <HonorEntry key={honor.id} {...honor} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Honors;

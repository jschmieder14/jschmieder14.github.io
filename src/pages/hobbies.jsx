import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { HobbiesEntry } from "./hobbiesEntry";
import { hobbiesData } from "./hobbiesData";
import "../styles/hobbies.css";

function Hobbies() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Personal Interests</h2>
          {hobbiesData.map(item => (
            <HobbiesEntry key={item.id} {...item} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Hobbies;

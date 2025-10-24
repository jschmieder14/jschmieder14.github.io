import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { HobbyEntry } from "./hobbyEntry";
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
            <HobbyEntry key={item.id} {...item} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Hobbies;

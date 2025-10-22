import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/hobbies.css";

function Hobbies() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <section>
          <h2>Personal Interests</h2>

          <article className="interest-category">
            <h3 className="interest-category-title">Trumpet</h3>
            <p className="interest">Cyclone Marching Band, Jazz Band</p>
          </article>

          <article className="interest-category">
            <h3 className="interest-category-title">Sports</h3>
            <p className="interest">Football, Baseball, Weightlifting, Golf</p>
          </article>

          <article className="interest-category">
            <h3 className="interest-category-title">Reading</h3>
            <p className="interest">Star Wars, Classics, History, Math, Physics</p>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Hobbies;

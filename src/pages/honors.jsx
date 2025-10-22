import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/honors.css";

function Honors() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <section>
          <h2>Honors</h2>

          <article className="honor">
            <h3 className="honor-title">Dean’s Scholarship Recipient</h3>
            <p className="honor-year">2022</p>
          </article>

          <article className="honor">
            <h3 className="honor-title">Phi Beta Kappa Honors Society</h3>
            <p className="honor-year">2020</p>
          </article>

          <article className="honor">
            <h3 className="honor-title">Rob Stupka Memorial Scholarship Recipient</h3>
            <p className="honor-year">2018</p>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Honors;

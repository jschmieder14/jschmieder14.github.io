import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Honors.css";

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

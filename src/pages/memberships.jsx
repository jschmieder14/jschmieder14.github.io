import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/memberships.css";

function Memberships() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <section>
          <h2>Society Memberships</h2>

          <article className="membership">
            <h3 className="organization-name">American Medical Association</h3>
            <p className="date-range">2022–Present</p>
          </article>

          <article className="membership">
            <h3 className="organization-name">American Physician Scientist Association</h3>
            <p className="date-range">2022–Present</p>
          </article>

          <article className="membership">
            <h3 className="organization-name">Order of the Engineer</h3>
            <p className="date-range">2022–Present</p>
          </article>

          <article className="membership">
            <h3 className="organization-name">American Society of Biochemistry and Molecular Biology</h3>
            <p className="date-range">2019–2021</p>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Memberships;

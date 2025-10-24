import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { InvolvementEntry } from "./involvementEntry";
import { involvementData } from "./involvementData";
import "../styles/involvement.css";

function Involvement() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Student Involvement</h2>
          {involvementData.map(item => (
            <InvolvementEntry key={item.id} {...item} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Involvement;

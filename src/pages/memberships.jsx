import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { MembershipEntry } from "./membershipEntry";
import { membershipsData } from "./membershipsData";
import "../styles/memberships.css";

function Memberships() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Society Memberships</h2>
          {membershipsData.map(item => (
            <MembershipEntry key={item.id} {...item} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Memberships;

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  return (
    <div>
      <Navbar />
      <Header />
      <section>
        <h2 className="title"><i>MD/PhD Candidate</i></h2>
        <p className="institution">The University of Toledo</p>
        <p className="college">College of Medicine and Life Sciences</p>
        <p className="address">3000 Arlington Ave., Toledo, OH 43614</p>
        <p className="email">
          <a href="mailto:jacob.schmieder@rockets.utoledo.edu">
            jacob.schmieder@rockets.utoledo.edu
          </a>
        </p>
      </section>
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;

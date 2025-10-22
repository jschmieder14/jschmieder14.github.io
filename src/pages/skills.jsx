import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/skills.css";

function Skills() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <section>
          <h2>Skills</h2>

          <article className="skill-category">
            <h3 className="skill-category-title">Engineering Procedures</h3>
            <p className="skills">
              Python, HTML, CSS, JavaScript, Linux, Visual Basic for Applications (VBA), MATLAB, Flutter, Dart, Computer Aided Design (CAD), Stereolithography (SLA), Fused Deposition Modeling (FDM), Lean Manufacturing, Laser Engraving, Oxygen Plasma Generation, Vector Graphics Software
            </p>
          </article>

          <article className="skill-category">
            <h3 className="skill-category-title">Human Procedures</h3>
            <p className="skills">
              Blood pressure, Physical exam
            </p>
          </article>

          <article className="skill-category">
            <h3 className="skill-category-title">In vitro</h3>
            <p className="skills">
              Polymerase Chain Reaction (PCR), Agarose Gel Electrophoresis, Polyacrylamide Gel Electrophoresis (PAGE), ELISA, Maxi/Mini/Midiprep, Bacterial Culture, Western Blotting, Electrochemistry
            </p>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Skills;

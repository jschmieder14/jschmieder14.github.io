import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { SkillsEntry } from "./skillsEntry";
import { skillsData } from "./skillsData";
import "../styles/skills.css";

function Skills() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <section>
          <h2>Skills</h2>
          {skillsData.map((category) => (
            <SkillsEntry key={category.id} {...category} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Skills;

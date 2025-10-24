import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { EducationEntry } from "./educationEntry";
import { educationData } from "./educationData";
import "../styles/education.css";

function Education() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        {educationData.map(item => (
          <EducationEntry key={item.id} {...item} />
        ))}
      </main>
      <Footer />
    </>
  );
}

export default Education;

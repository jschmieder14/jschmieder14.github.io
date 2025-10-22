import React from "react";
import Header from "../components/header.jsx";
import ContactForm from "../components/contact_form.jsx";

function Home() {
  return (
    <>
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
    </>
  );
}
export default Home;

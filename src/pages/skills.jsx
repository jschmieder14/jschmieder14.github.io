import React, { useEffect, useState } from "react";
import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { SkillsEntry } from "./skillsEntry";
// import { skillsData } from "./skillsData";
import "../styles/skills.css";

function Skills() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/skills')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setEntries(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load skills');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <>
        <main><p>Loading...</p></main>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <main><p>{error}</p></main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main>
        <section>
          <h2>Skills</h2>
          {entries.map(entry => (
            <SkillEntry key={entry._id} {...entry} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Skills;

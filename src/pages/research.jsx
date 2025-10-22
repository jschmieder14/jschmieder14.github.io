import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/research.css";

function Research() {
  return (
    <>
      <Header />
      <Navbar />

              <main>
            <section>
                <h2>Research Experience</h2>
                <article>
                    <h3>The University of Toledo, Department of Bioinformatics</h3>
                    <p>
                        <span class="role">Graduate Research Assistant</span>
                        <span class="date-range">October 2022–Present</span>
                        <span class="location">Toledo, OH</span>
                    </p>
                    <p class="mentor">Scott Pappada, Ph.D., P.I.</p>
                    <p>
                        <span class="study-title">Study: Evolution of Wearable Biosensors in Clinical Medicine</span>
                    </p>
                    <ul class="research-activities">
                        <li>Describe the evolution of biosensors in clinical medicine</li>
                        <li>Evaluate the change in capabilities in medical devices</li>
                        <li>Provide feedback for the field to continue moving forward</li>
                    </ul>
                </article>

                <article>
                    <h3>Iowa State University, Department of Mechanical Engineering</h3>
                    <p>
                        <span class="role">Graduate Research Assistant</span>
                        <span class="date-range">May 2021–May 2022</span>
                        <span class="location">Ames, IA</span>
                    </p>
                    <p class="mentor">Jonathan Claussen, Ph.D., P.I.</p>
                    <p>
                        <span class="study-title">Study: On-Body Trials for Wearable Laser-Induced Graphene Biosensors</span>
                    </p>
                    <ul class="research-activities">
                        <li>Wrote IRB approved study</li>
                        <li>Tested wearable sensors on-body</li>
                        <li>Discussed integrated sensor array</li>
                    </ul>
                </article>

                <article>
                    <h3>Iowa State University, Department of Mechanical Engineering</h3>
                    <p>
                        <span class="role">Undergraduate Researcher</span>
                        <span class="date-range">August 2018–May 2021</span>
                        <span class="location">Ames, IA</span>
                    </p>
                    <p class="mentor">Jonathan Claussen, Ph.D., P.I.</p>
                    <p>
                        <span class="study-title">Study: Wearable Flexible Enzymatic Sensors using Flexible Graphene</span>
                    </p>
                    <ul class="research-activities">
                        <li>Created electrodes for use in biosensors</li>
                        <li>Used CAD modeling to build microfluidic devices</li>
                        <li>Produced wearable patches with graphics editor and laser engraver</li>
                    </ul>
                </article>

                <article>
                    <h3>Iowa State Univ., Dept. of Biochemistry, Biophysics & Molecular Biology</h3>
                    <p>
                        <span class="role">Undergraduate Researcher</span>
                        <span class="date-range">January 2018–May 2018</span>
                        <span class="location">Ames, IA</span>
                    </p>
                    <p class="mentor">Dipa Sashital, Ph.D., P.I.</p>
                    <p>
                        <span class="study-title">Study: Specificity of CRISPR/Cas9 Complex</span>
                    </p>
                    <ul class="research-activities">
                        <li>Performed gel electrophoresis</li>
                        <li>Analyzed DNA library for CRISPR specificity</li>
                    </ul>
                </article>
            </section>

            <section>
                <h2>Publications</h2>
                <ul class="publications">
                    <li>
                        <span class="institution">The University of Toledo – Research Assistant</span>
                        <span class="date-range">(August 2022–Present)</span>
                        <br/>
                        <span class="citation">Pappada S., Sathelly B., Schmieder J., ... Hippokratia 2024, 28(1): 1-10.</span>
                    </li>
                    <li>
                        <span class="citation">Prologo-Richardson, P., Parernite, D., ... University of Toledo Journal of Medical Sciences, 2024.</span>
                    </li>
                    <li>
                        <span class="institution">Iowa State University – Research Assistant</span>
                        <span class="date-range">(May 2021–May 2022)</span>
                        <br/>
                        <span class="citation">Garland, N., Schmieder, J., ... ACS Applied Materials & Interfaces 2023.</span>
                    </li>
                    <li>
                        <span class="citation">Schmieder, J., Garland, N., ... On-Body Trials for Wearable Laser-Induced Graphene Biosensors. (Thesis)</span>
                    </li>
                    <li>
                        <span class="institution">Iowa State University – Undergraduate Researcher</span>
                        <span class="date-range">(Jan 2018–May 2021)</span>
                        <br/>
                        <span class="citation">Garland, N., Schmieder, J., ... Wearable Flexible Enzymatic Sensors using Flexible Graphene. (Dissertation)</span>
                    </li>
                </ul>
            </section>

            <section>
                <h2>Book Chapters</h2>
                <ul class="book-chapters">
                    <li>
                        <span class="institution">University of Toledo – Research Assistant</span>
                        <span class="date-range">(Aug 2022–Present)</span>
                        <span class="citation">Authors. Title.</span>
                    </li>
                </ul>
            </section>

            <section>
                <h2>Other Materials</h2>
                <ul class="other-materials">
                    <li>
                        <span class="institution">University of Toledo – Research Assistant</span>
                        <span class="date-range">(Aug 2022–Present)</span>
                        <span class="citation">Authors. Title.</span>
                    </li>
                </ul>
            </section>

            <section>
                <h2>Manuscripts in Preparation</h2>
                <ul class="manuscripts">
                    <li>
                        <span class="citation">Schmieder, J., Pappada, S. (2024) Evolution of Decision-making Capabilities of Wearable Medical Devices.</span>
                    </li>
                </ul>
            </section>

            <section>
                <h2>Abstracts</h2>
                <ul class="abstracts">
                    <li><span class="citation">Authors. Title.</span></li>
                </ul>
            </section>

            <section>
                <h2>Presentations</h2>
                <ul class="presentations">
                    <li>
                        <span class="event">CTSC Research Discovery Day</span>
                        <span class="presentation-title">Revitalizing Medical Education: Comparative Exploration ...</span>
                        <span class="institution">University of Toledo</span>
                        <span class="date-range">March 2025</span>
                    </li>
                    <li>
                        <span class="event">SimGHOSTS USA 2024 Conference</span>
                        <span class="presentation-title">Trailblazing Together: ...</span>
                        <span class="institution">University of Toledo</span>
                        <span class="date-range">Jan 2024</span>
                    </li>
                    <li>
                        <span class="event">Psychiatry & Neurosciences Research Symposium</span>
                        <span class="presentation-title">Development of Predictive Models for Opioid Relapse ...</span>
                        <span class="institution">University of Toledo</span>
                        <span class="date-range">Jan 2024</span>
                    </li>
                    <li>
                        <span class="event">Stupka Undergraduate Research Symposium</span>
                        <span class="presentation-title">Wearable Flexible Enzymatic Sensors ...</span>
                        <span class="institution">Iowa State University</span>
                        <span class="date-range">March 2021</span>
                    </li>
                </ul>
            </section>

            <section>
                <h2>Patents</h2>
                {/*Add patent entries here as <li> elements inside a <ul> if any */}
            </section>
        </main>

              <Footer />
    </>
  );
}

export default Research;
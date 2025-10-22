import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import "../styles/volunteering.css";

function Volunteering() {
  return (
    <>
      <Header />
      <Navbar />

              <main>
            <section>
                <h2>Volunteer Experience</h2>

                <article>
                    <h3 class="volunteer-role">Community Care Clinics</h3>
                    <div class="hours-date">
                        <span class="hours">50 Hours</span>
                        <span class="date-range">2024–Present</span>
                    </div>
                    <ul class="responsibilities">
                        <li>Provided patient care to underserved community members cost free</li>
                        <li>Collaborated with other health professionals to provide comprehensive care</li>
                        <li>Discussed and created care plans for a wide variety of patient cases</li>
                        <li>Taught clinical decision making and physical examination skills to pre-clinical medical students</li>
                    </ul>
                </article>

                <article>
                    <h3 class="volunteer-role">Interprofessional Immersive Simulation Center</h3>
                    <div class="hours-date">
                        <span class="hours">4 Hours</span>
                        <span class="date-range">2024–Present</span>
                    </div>
                    <ul class="responsibilities">
                        <li>Aided in running simulations for high school students through residents</li>
                        <li>Provided set up and tear down of surgical experiences for students</li>
                    </ul>
                </article>

                <article>
                    <h3 class="volunteer-role">Halloween Carnival</h3>
                    <div class="hours-date">
                        <span class="hours">8 Hours</span>
                        <span class="date-range">2022–Present</span>
                    </div>
                    <ul class="responsibilities">
                        <li>Led carnival games for students in the Toledo area</li>
                        <li>Aided in event set up and tear down</li>
                    </ul>
                </article>

                <article>
                    <h3 class="volunteer-role">Midwest Medical Wilderness Adventure Race (MedWAR)</h3>
                    <div class="hours-date">
                        <span class="hours">12 Hours</span>
                        <span class="date-range">2022–Present</span>
                    </div>
                    <ul class="responsibilities">
                        <li>Guided participants through a trail of outdoor medical emergency scenarios</li>
                        <li>Prepared and delivered scenario materials to stations along the course</li>
                    </ul>
                </article>

                <article>
                    <h3 class="volunteer-role">CYstarters Mentor</h3>
                    <div class="hours-date">
                        <span class="hours">14 Hours</span>
                        <span class="date-range">2021–Present</span>
                    </div>
                    <ul class="responsibilities">
                        <li>Give peer advice to students in the process of creating start-ups</li>
                        <li>Build professional networks between students and business professionals</li>
                    </ul>
                </article>

                <article>
                    <h3 class="volunteer-role">SHOP Food Pantry</h3>
                    <div class="hours-date">
                        <span class="hours">4 Hours</span>
                        <span class="date-range">2020</span>
                    </div>
                    <ul class="responsibilities">
                        <li>Document weight of items taken by visitors</li>
                        <li>Stock shelves with food donations</li>
                    </ul>
                </article>

                <article>
                    <h3 class="volunteer-role">First LEGO League</h3>
                    <div class="hours-date">
                        <span class="hours">8 Hours</span>
                        <span class="date-range">2020</span>
                    </div>
                    <ul class="responsibilities">
                        <li>Aid student teams through the tournament schedule</li>
                        <li>Provide resources to teams to maintain smooth tournament functions</li>
                    </ul>
                </article>

                <article>
                    <h3 class="volunteer-role">Destination Imagination</h3>
                    <div class="hours-date">
                        <span class="hours">70 Hours</span>
                        <span class="date-range">2018–Present</span>
                    </div>
                    <ul class="responsibilities">
                        <li>Assess the work of 2nd-12th graders in their creative solution to a technical challenge</li>
                        <li>Oversaw and coordinated scoring from multiple appraisers</li>
                        <li>Met with and disclosed scores to team members</li>
                    </ul>
                </article>
            </section>
        </main>

      <Footer />
    </>
  );
}

export default Volunteering;

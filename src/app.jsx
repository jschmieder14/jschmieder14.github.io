import { Routes, Route, Outlet } from "react-router-dom";
import Layout from "./components/layout.jsx";
import Home from "./pages/home.jsx";
import Involvement from "./pages/involvement.jsx";
import Education from "./pages/education.jsx";
import Research from "./pages/research.jsx";
import Leadership from "./pages/leadership.jsx";
import Appointments from "./pages/appointments.jsx";
import Volunteering from "./pages/volunteering.jsx";
import Professional from "./pages/professional.jsx";
import Teaching from "./pages/teaching.jsx";
import Mentorship from "./pages/mentorship.jsx";
import Honors from "./pages/honors.jsx";
import Memberships from "./pages/memberships.jsx";
import Work from "./pages/work.jsx";
import Skills from "./pages/skills.jsx";
import Hobbies from "./pages/hobbies.jsx";
import Login from "./pages/login.jsx";
import "../index.css";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="involvement" element={<Involvement />} />
        <Route path="education" element={<Education />} />
        <Route path="research" element={<Research />} />
        <Route path="leadership" element={<Leadership />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="volunteering" element={<Volunteering />} />
        <Route path="professional" element={<Professional />} />
        <Route path="teaching" element={<Teaching />} />
        <Route path="mentorship" element={<Mentorship />} />
        <Route path="honors" element={<Honors />} />
        <Route path="memberships" element={<Memberships />} />
        <Route path="work" element={<Work />} />
        <Route path="skills" element={<Skills />} />
        <Route path="hobbies" element={<Hobbies />} />
        <Route path="login" element={<Login />} />
      </Route>
    </Routes>
  );
}

export default App;

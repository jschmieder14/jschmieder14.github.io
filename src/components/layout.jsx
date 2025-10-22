import Header from "./header.jsx";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import ContactForm from "./contact_form.jsx";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <ContactForm />
      <Footer />
    </>
  );
}

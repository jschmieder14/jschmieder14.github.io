import Header from "./header.jsx";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import ContactForm from "./contact_form.jsx";
import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../contexts/authContext.jsx"

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <>
      <Header />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <ContactForm />
      <Footer />

      {user ? (
        <div className="auth-controls">
          <span>Admin: {user.name}</span>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <div className="auth-controls">
          <Link to="/login">Admin Login</Link>
        </div>
      )}

    </>
  );
}

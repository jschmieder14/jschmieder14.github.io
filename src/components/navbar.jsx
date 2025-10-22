import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const toggleMenu = () => setOpen(!open);
  const toggleDark = () => {
    document.body.classList.toggle("dark-mode");
    setDark(!dark);
  };

  const links = [
    "Home", "Education", "Research", "Leadership", "Appointments",
    "Volunteering", "Professional", "Teaching", "Mentorship",
    "Involvement", "Honors", "Memberships", "Work", "Skills", "Hobbies"
  ];

  return (
    <nav>
      <button onClick={toggleMenu}>☰ Menu</button>
      <div className={open ? "menu" : "hidden"}>
        {links.map((item) => (
          <a key={item} href={`/src/pages/${item.toLowerCase()}.jsx`}>
            {item}
          </a>
        ))}
      </div>
      <button onClick={toggleDark}>Toggle Dark Mode</button>
    </nav>
  );
}

export default Navbar;

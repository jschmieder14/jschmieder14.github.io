function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      &copy; {year} Jacob Schmieder
    </footer>
  );
}

export default Footer;

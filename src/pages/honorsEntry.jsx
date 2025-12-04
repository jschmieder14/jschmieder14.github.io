function HonorsEntry({ title, year }) {
  return (
    <article className="honor">
      <h3 className="honor-title">{title}</h3>
      <p className="honor-year">{year}</p>
    </article>
  );
}

export default HonorsEntry;
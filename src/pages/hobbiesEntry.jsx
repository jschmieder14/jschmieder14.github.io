export function HobbiesEntry({ category, interests }) {
  return (
    <article className="interest-category">
      <h3 className="interest-category-title">{category}</h3>
      <p className="interest">{interests.join(", ")}</p>
    </article>
  );
}

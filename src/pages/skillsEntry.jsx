export function SkillCategory({ category, skills }) {
  return (
    <article className="skill-category">
      <h3 className="skill-category-title">{category}</h3>
      <p className="skills">{skills.join(", ")}</p>
    </article>
  );
}

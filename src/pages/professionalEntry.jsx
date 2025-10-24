export function ProfessionalEntry({ organization, role, dateRange, responsibilities }) {
  return (
    <article className="professional-entry">
      <h3 className="organization">{organization}</h3>
      <p>
        <span className="role">{role}</span>
        <span className="date-range">{dateRange}</span>
      </p>
      <ul className="responsibilities">
        {responsibilities.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

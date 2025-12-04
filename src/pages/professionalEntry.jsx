export function ProfessionalEntry({ organization, role, dateRange, responsibilities }) {
  const items = (responsibilities || []).map(r => (typeof r === 'string' ? r : r.text));
  return (
    <article className="professional-entry">
      <h3 className="organization">{organization}</h3>
      <p>
        <span className="role">{role}</span>
        <span className="date-range">{dateRange}</span>
      </p>
      <ul className="responsibilities">
        {items.map((text, idx) => (
          <li key={idx}>{text}</li>
        ))}
      </ul>
    </article>
  );
}

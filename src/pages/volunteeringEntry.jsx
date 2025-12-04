export function VolunteeringEntry({ role, hours, dateRange, responsibilities }) {
  return (
    <article>
      <h3 className="volunteer-role">{role}</h3>
      <div className="hours-date">
        <span className="hours">{hours}</span>
        <span className="date-range">{dateRange}</span>
      </div>
      <ul className="responsibilities">
        {responsibilities.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

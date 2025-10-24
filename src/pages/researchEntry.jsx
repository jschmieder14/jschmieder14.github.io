export function ResearchEntry({ institution, role, dateRange, location, mentor, study, activities }) {
  return (
    <article className="research-entry">
      <h3>{institution}</h3>
      <p>
        <span className="role">{role}</span>
        <span className="date-range">{dateRange}</span>
        <span className="location">{location}</span>
      </p>
      <p className="mentor">{mentor}</p>
      <p>
        <span className="study-title">Study: {study}</span>
      </p>
      <ul className="research-activities">
        {activities.map((activity, idx) => (
          <li key={idx}>{activity}</li>
        ))}
      </ul>
    </article>
  );
}

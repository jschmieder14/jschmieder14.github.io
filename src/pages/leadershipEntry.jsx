
function LeadershipEntry({ title, organization, dateRange, responsibilities }) {
  return (
    <article>
      <h3 className="role-title">{title}</h3>
      <div className="org-date">
        <span className="organization">{organization}</span>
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

export default LeadershipEntry;

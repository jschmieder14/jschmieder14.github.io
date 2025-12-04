export function WorkEntry({ employer, role, dateRange, location, responsibilities, grants }) {
  return (
    <article className="work-entry">
      <h3 className="employer">{employer}</h3>
      <p>
        <span className="role">{role}</span>{" "}
        <span className="date-range">{dateRange}</span>
      </p>
      <p className="location">{location}</p>
      <ul className="responsibilities">
        {responsibilities.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
      {grants && grants.length > 0 && grants.map((grant, idx) => (
        <div key={idx} className="grant-entry">
          <h4>{grant.title}</h4>
          <p className="organization">{grant.organization}</p>
        </div>
      ))}
    </article>
  );
}

export function InvolvementEntry({ organization, dateRange }) {
  return (
    <article className="student-organization">
      <h3 className="organization-name">{organization}</h3>
      <p className="date-range">{dateRange}</p>
    </article>
  );
}

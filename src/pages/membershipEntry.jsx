export function MembershipEntry({ organization, dateRange }) {
  return (
    <article className="membership">
      <h3 className="organization-name">{organization}</h3>
      <p className="date-range">{dateRange}</p>
    </article>
  );
}

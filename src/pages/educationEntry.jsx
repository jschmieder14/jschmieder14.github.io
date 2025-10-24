export function EducationEntry({
  institution,
  degree,
  expectedYear,
  dateRange,
  dissertation,
  distinction,
  details,
}) {
  return (
    <section className="education-entry">
      <h2>{institution}</h2>

      <p>
        <span className="degree-type">{degree}</span>
        {expectedYear && <> , <span className="expected-year">{expectedYear}</span></>}
        <span className="date-range">{dateRange}</span>
        {distinction && <> , <span className="distinction">{distinction}</span></>}
      </p>

      {dissertation && (
        <p>
          Dissertation: <em className="dissertation-title">{dissertation}</em>
        </p>
      )}

      {details && (
        <ul>
          {details.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

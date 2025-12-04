export function ResearchSection({ data }) {
  return (
    <div className="research-container">
      {data.experiences?.length > 0 && (
        <section className="research-experiences">
          <h3>Research Experiences</h3>
          {data.experiences.map((exp, idx) => (
            <ResearchExperience key={idx} {...exp} />
          ))}
        </section>
      )}
      
      {data.publications?.length > 0 && (
        <section className="research-publications">
          <h3>Publications</h3>
          {data.publications.map((pub, idx) => (
            <PublicationGroup key={idx} {...pub} />
          ))}
        </section>
      )}

      {data.presentations?.length > 0 && (
        <section className="research-presentations">
          <h3>Presentations</h3>
          {data.presentations.map((pres, idx) => (
            <Presentation key={idx} {...pres} />
          ))}
        </section>
      )}
    </div>
  );
}

function ResearchExperience({ institution, role, dateRange, location, mentor, study, activities }) {
  return (
    <article className="research-experience">
      <h4>{institution}</h4>
      <p><strong>{role}</strong> | {dateRange} | {location}</p>
      {mentor && <p><strong>Mentor:</strong> {mentor}</p>}
      {study && <p><strong>Study:</strong> {study}</p>}
      {activities?.length > 0 && (
        <ul>
          {activities.map((activity, idx) => <li key={idx}>{activity}</li>)}
        </ul>
      )}
    </article>
  );
}

function PublicationGroup({ institution, dateRange, items }) {
  return (
    <div className="publication-group">
      <h4>{institution} ({dateRange})</h4>
      <ul>
        {items.map((item, idx) => <li key={idx}>{item}</li>)}
      </ul>
    </div>
  );
}

function Presentation({ event, title, institution, dateRange }) {
  return (
    <article className="presentation">
      <h4>{event}</h4>
      <p><strong>{title}</strong></p>
      <p>{institution} | {dateRange}</p>
    </article>
  );
}
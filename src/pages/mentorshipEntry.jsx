export function MentorshipEntry({ name, degree, dates, status, mentorContext, awards }) {
  return (
    <article className={`mentee${awards ? " example" : ""}`}>
      <h3 className="mentee-name">{name}</h3>
      <p className="degree">{degree}</p>
      <p className="dates">{dates}</p>
      <p className="status">{status}</p>
      <p className="mentor-context">{mentorContext}</p>
      {awards && <p className="awards">{awards}</p>}
    </article>
  );
}

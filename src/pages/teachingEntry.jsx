export function TeachingEntry({ institution, dateRange, courses }) {
  return (
    <article>
      <h3 className="institution">
        {institution} <span className="date-range">({dateRange})</span>
      </h3>
      {courses.map((course) => (
        <div key={course.id} className="course">
          <h4 className="course-title">{course.title}</h4>
          <p>
            <span className="role">{course.role}</span>{" "}
            <span className="date-range">{course.dateRange}</span>
          </p>
          <ul className="responsibilities">
            {course.responsibilities.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}

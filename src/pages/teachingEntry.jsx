export function TeachingEntry({ institution, dateRange, courses }) {
  return (
    <article className="teaching-entry">
      <h3 className="institution">{institution}</h3>
      <p className="date-range">{dateRange}</p>
      <div className="courses">
        {courses.map(course => (
          <CourseEntry key={course._id || course.id} {...course} />
        ))}
      </div>
    </article>
  );
}

function CourseEntry({ title, role, dateRange, responsibilities }) {
  return (
    <div className="course-entry">
      <h4 className="course-title">{title}</h4>
      <p className="course-role">{role} | {dateRange}</p>
      {responsibilities && responsibilities.length > 0 && (
        <ul className="responsibilities">
          {responsibilities.map((resp, idx) => (
            <li key={idx}>{resp}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
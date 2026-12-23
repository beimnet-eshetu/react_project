function StudentCard({ name, email, course, studentId, avatar }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <article className="card">
      {avatar ? (
        <img className="avatar" src={avatar} alt={`${name}'s profile`} />
      ) : (
        <div className="avatar" aria-hidden="true">{initials}</div>
      )}
      <h2>{name}</h2>
      <p className="course">{course}</p>
      <a href={`mailto:${email}`}>{email}</a>
      <p className="student-id">ID: {studentId}</p>
    </article>
  )
}

export default StudentCard

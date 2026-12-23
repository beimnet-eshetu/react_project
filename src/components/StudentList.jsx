import StudentCard from './StudentCard.jsx'

function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="empty">No students match your search.</p>
  }

  return (
    <ul className="student-grid">
      {students.map((student) => (
        <li key={student.id}>
          <StudentCard
            name={student.name}
            email={student.email}
            course={student.course}
            studentId={student.id}
            avatar={student.avatar}
          />
        </li>
      ))}
    </ul>
  )
}

export default StudentList

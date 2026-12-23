import { useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import StudentList from './components/StudentList.jsx'
import initialStudents from './data/students.js'

function App() {
  // State: the student list and the search input.
  // setStudents is unused for now; you would call it to add or remove students.
  const [students, setStudents] = useState(initialStudents)
  const [searchTerm, setSearchTerm] = useState('')

  // Derived on every render, so it does not need its own state.
  const query = searchTerm.trim().toLowerCase()
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query),
  )

  return (
    <>
      <Header />
      <main className="container">
        <SearchBar value={searchTerm} onSearchChange={setSearchTerm} />
        <p className="result-count" aria-live="polite">
          Showing {filteredStudents.length} of {students.length} students
        </p>
        <StudentList students={filteredStudents} />
      </main>
    </>
  )
}

export default App

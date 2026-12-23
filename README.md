# React Bootcamp Directory (React 1)

A student directory with live search by name or course.

## Run it
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Open the address shown in the terminal (usually http://localhost:5173).

## Where each requirement lives
| Requirement | File |
| --- | --- |
| Header, SearchBar, StudentCard, StudentList | src/components/ |
| Props passed to each card | StudentList.jsx to StudentCard.jsx |
| useState for students and search | App.jsx |
| Live filter by name or course | App.jsx |
| Rendering with map() | StudentList.jsx |
| Responsive CSS | index.css |

## Add your own students
Edit src/data/students.js. Each id must be unique.

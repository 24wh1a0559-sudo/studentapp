import React from "react";

function App() {
  const student = {
    name: "T.Varshini",
    rollNo: "24WH1A0559",
    course: "B.Tech Computer Science",
    year: "2nd Year",
    email: "24wh1a0559@bvrithyderabad.edu.in"
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Student Profile</h1>
      <h2>{student.name}</h2>
      <p>Roll No: {student.rollNo}</p>
      <p>Course: {student.course}</p>
      <p>Year: {student.year}</p>
      <p>Email: {student.email}</p>
    </div>
  );
}

export default App;

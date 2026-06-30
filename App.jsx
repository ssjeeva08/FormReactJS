import { useState } from "react";
import CourseRegistrationForm from "./CourseRegistrationForm";
import DisplayDetails from "./DisplayDetails";
import "./App.css";

function App() {
  const [studentData, setStudentData] = useState(null);

  const handleSubmit = (data) => {
    setStudentData(data);
  };

  return (
    <div className="container">
      <h1>Online Course Registration Form</h1>

      {!studentData ? (
        <CourseRegistrationForm onSubmit={handleSubmit} />
      ) : (
        <DisplayDetails data={studentData} />
      )}
    </div>
  );
}

export default App;
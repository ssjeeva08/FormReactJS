function DisplayDetails({ data }) {
  return (
    <div className="details">
      <h2>Registration Successful!</h2>

      <p><strong>First Name:</strong> {data.firstName}</p>
      <p><strong>Last Name:</strong> {data.lastName}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Date of Birth:</strong> {data.dob}</p>
      <p><strong>Phone:</strong> {data.phone}</p>
      <p><strong>Course:</strong> {data.course}</p>
      <p><strong>Duration:</strong> {data.duration}</p>
    </div>
  );
}

export default DisplayDetails;
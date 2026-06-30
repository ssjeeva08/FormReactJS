import { useState } from "react";

function CourseRegistrationForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    phone: "",
    course: "",
    duration: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <div>
          <label>First Name</label>
          <input
            type="text"
            name="firstName"
            placeholder="Enter Your First Name"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Last Name</label>
          <input
            type="text"
            name="lastName"
            placeholder="Enter Your Last Name"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <label>Email</label>
      <input
        type="email"
        name="email"
        placeholder="Enter Email Address"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label>Date of Birth</label>
      <input
        type="date"
        name="dob"
        value={formData.dob}
        onChange={handleChange}
        required
      />

      <label>Phone/Mobile</label>
      <input
        type="tel"
        name="phone"
        placeholder="Enter Mobile Number"
        value={formData.phone}
        onChange={handleChange}
        required
      />

      <label>Choose the course you want to enroll in</label>

      <select
        name="course"
        value={formData.course}
        onChange={handleChange}
        required
      >
        <option value="">-- Select Course --</option>
        <option value="ReactJS">ReactJS</option>
        <option value="Java">Java</option>
        <option value="Python">Python</option>
        <option value="Data Science">Data Science</option>
      </select>

      <label>Preferred Course Duration</label>

      <div className="radio-group">
        <label>
          <input
            type="radio"
            name="duration"
            value="6 Months"
            checked={formData.duration === "6 Months"}
            onChange={handleChange}
            required
          />
          6 Months
        </label>

        <label>
          <input
            type="radio"
            name="duration"
            value="12 Months"
            checked={formData.duration === "12 Months"}
            onChange={handleChange}
          />
          12 Months
        </label>
      </div>

      <button type="submit">Apply To Enroll</button>
    </form>
  );
}

export default CourseRegistrationForm;

import { useState, useEffect } from "react";

function StudentForm({ addStudent, editingStudent, updateStudent, cancelEdit }) {

  const [form, setForm] = useState({
    name: "",
    roll: "",
    email: "",
    phone: "",
    course: "",
    year: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent);
    } else {
      setForm({
        name: "",
        roll: "",
        email: "",
        phone: "",
        course: "",
        year: ""
      });
    }
  }, [editingStudent]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (Object.values(form).some(value => !String(value).trim())) {
      setError("All fields are required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Phone number must contain 10 digits.");
      return;
    }

    setError("");

    if (editingStudent) {
      updateStudent(form);
    } else {
      addStudent(form);
    }

    setForm({
      name: "",
      roll: "",
      email: "",
      phone: "",
      course: "",
      year: ""
    });
  }

  return (
    <div className="form-card">
      <h2>{editingStudent ? "Edit Student" : "Register Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />
        <input name="roll" placeholder="Roll Number" value={form.roll} onChange={handleChange} />
        <input name="email" placeholder="Email Address" value={form.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />

        <select name="course" value={form.course} onChange={handleChange}>
          <option value="">Select Course</option>
          <option value="Computer Engineering">Computer Engineering</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Mechanical Engineering">Mechanical Engineering</option>
          <option value="Electronics Engineering">Electronics Engineering</option>
        </select>

        <select name="year" value={form.year} onChange={handleChange}>
          <option value="">Select Year</option>
          <option value="First Year">First Year</option>
          <option value="Second Year">Second Year</option>
          <option value="Third Year">Third Year</option>
          <option value="Final Year">Final Year</option>
        </select>

        {error && <p className="error">{error}</p>}

        <button type="submit">
          {editingStudent ? "Update Student" : "Register Student"}
        </button>

        {editingStudent && (
          <button type="button" className="cancel-btn" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default StudentForm;

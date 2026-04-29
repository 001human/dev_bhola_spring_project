import { useState } from "react";

export default function StudentForm({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:8080/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    setForm({ name: "", email: "", course: "" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Student</h2>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="course"
        placeholder="Course"
        value={form.course}
        onChange={handleChange}
        required
      />

      <button type="submit">Add</button>
    </form>
  );
}
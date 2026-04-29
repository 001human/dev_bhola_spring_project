export default function StudentList({ students, refresh }) {

  const handleDelete = async (id) => {
    await fetch(`http://localhost:8080/students/${id}`, {
      method: "DELETE"
    });
    refresh();
  };

  return (
    <div>
      <h2>Students</h2>

      {students.map((s) => (
        <div key={s.id} style={{ marginBottom: "10px" }}>
          <b>{s.name}</b> - {s.email} - {s.course}

          <button onClick={() => handleDelete(s.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
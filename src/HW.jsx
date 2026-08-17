import { useState } from "react";

function App() {
  // =========================
  // Student Data
  // =========================
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Dara",
      gender: "Male",
    },
    {
      id: 2,
      name: "Sokha",
      gender: "Female",
    },
  ]);

  // =========================
  // Form Data
  // =========================
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");

  // ID of student being edited
  const [editId, setEditId] = useState(null);

  // =========================
  // Add / Update Student
  // =========================
  function saveStudent() {
    // Check empty
    if (name === "" || gender === "") {
      alert("Please enter name and select gender!");
      return;
    }

    // =========================
    // UPDATE
    // =========================
    if (editId !== null) {
      const updatedStudents = students.map((student) => {
        if (student.id === editId) {
          return {
            ...student,
            name: name,
            gender: gender,
          };
        }

        return student;
      });

      setStudents(updatedStudents);

      // Exit edit mode
      setEditId(null);
    }




    // =========================
    // INSERT
    // =========================
    else {
      const newStudent = {
        id: Date.now(),
        name: name,
        gender: gender,
      };

      setStudents([...students, newStudent]);
    }

    // Clear form
    setName("");
    setGender("");
  }

  // =========================
  // Edit Student
  // =========================
  const editStudent = (student) => {
    // Put old data into form
    setName(student.name);
    setGender(student.gender);

    // Save ID that we want to edit
    setEditId(student.id);
  };

  // =========================
  // Delete Student
  // =========================
  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      const newStudents = students.filter(
        (student) => student.id !== id
      );

      setStudents(newStudents);
    }
  };

  // =========================
  // Cancel Edit
  // =========================
  const cancelEdit = () => {
    setName("");
    setGender("");
    setEditId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Student Management
          </h1>

          <p className="mt-1 text-gray-500">
            Manage students with React CRUD
          </p>
        </div>

        {/* Form */}
        <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">

          <h2 className="mb-4 text-xl font-semibold text-gray-800">
            {editId !== null ? "Edit Student" : "Add Student"}
          </h2>

          <div className="grid gap-4 md:grid-cols-3">

            {/* Student Name */}
            <input
              type="text"
              placeholder="Student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* Gender */}
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">
                Select Gender
              </option>

              <option value="Male">
                Male
              </option>

              <option value="Female">
                Female
              </option>
            </select>

            {/* Add / Update Button */}
            <div className="flex gap-2">

              <button
                onClick={saveStudent}
                className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
              >
                {editId !== null
                  ? "Update Student"
                  : "Add Student"}
              </button>

              {/* Cancel Button */}
              {editId !== null && (
                <button
                  onClick={cancelEdit}
                  className="rounded-lg bg-gray-500 px-4 py-2 font-medium text-white hover:bg-gray-600"
                >
                  Cancel
                </button>
              )}

            </div>
          </div>
        </div>

        {/* Student Table */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">

          <div className="border-b p-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Student List
            </h2>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4">
                    #
                  </th>

                  <th className="px-6 py-4">
                    Name
                  </th>

                  <th className="px-6 py-4">
                    Gender
                  </th>

                  <th className="px-6 py-4">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>

                {students.map((student, index) => (
                  <tr
                    key={student.id}
                    className="border-t"
                  >

                    {/* Number */}
                    <td className="px-6 py-4">
                      {index + 1}
                    </td>

                    {/* Name */}
                    <td className="px-6 py-4">
                      {student.name}
                    </td>

                    {/* Gender */}
                    <td className="px-6 py-4">
                      {student.gender}
                    </td>

                    {/* Action */}
                    <td className="px-6 py-4">

                      {/* Edit */}
                      <button
                        onClick={() => editStudent(student)}
                        className="mr-2 rounded bg-yellow-500 px-3 py-1 text-white hover:bg-yellow-600"
                      >
                        Edit
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() =>
                          deleteStudent(student.id)
                        }
                        className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600"
                      >
                        Delete
                      </button>

                    </td>
                  </tr>
                ))}

              </tbody>
            </table>

          </div>
        </div>

      </div>
    </div>
  );
}

export default HW;
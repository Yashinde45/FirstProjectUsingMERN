import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });

  const fetchUsers = () => {
    axios.get("http://localhost:5000/users").then((res) => setUsers(res.data));
  };

  const addUser = () => {
    axios.post("http://localhost:5000/add-user", form)
      .then(() => {
        fetchUsers();
        setForm({ name: "", email: "" });
      });
  };

  useEffect(fetchUsers, []);

  return (
    <div>
      <h1>MERN User List</h1>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <br />
      <br />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <br />
      <br />
      <button onClick={addUser}>Add User</button>

     <h3>User List</h3>
      <ul>
        {users.map(u => <li key={u._id}>{u.name} - {u.email}</li>)}
      </ul>
    </div>
  );
}

export default App;

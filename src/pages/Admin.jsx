import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "../pages/admin.css"

const Admin = () => {
  const [users, setUsers] = useState([]);
  const nav = useNavigate();

  const loadUsers = async () => {
    try {
      const res = await api.get("/");
      setUsers(res.data);
      console.log(res.data);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const deleteUser = async (id) => {
    await api.delete(`/${id}`);
    confirm("user deleted");
    loadUsers();
  };
 return (
<div className="admin-container">
  {users.map((user) => (
    <div className="user-card" key={user._id}>
      <div className="user-info">
        <span className="user-name">{user.name}</span>
        <span className="user-role">{user.role}</span>
      </div>
      <div className="action-buttons">
        <button className="edit-btn" onClick={() => nav(`/edit/${user._id}`)}>Edit</button>
        <button className="delete-btn" onClick={() => deleteUser(user._id)}>Delete</button>
      </div>
    </div>
  ))}
</div>

);


};

export default Admin;


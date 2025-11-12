import { useEffect, useState } from "react";
import api from "../api";

const Dashboard = () => {
  const [user, setUser] = useState([]);
  const loadUsers = async () => {
    try {
      const res = await api.get("/");
      setUser(res.data);
      console.log(res.data);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  if (user.role === "user") {
    return (
      <div>
        {user.name}-{user.role}
      </div>
    );
  } else {
    const userArr = user?.filter((u) => u._id === localStorage.getItem("id"));
    console.log(userArr);
  return (
  <div className="card-container">
    <h2>🏠 User Dashboard</h2>
    {userArr.map((u) => (
      <div key={u._id} className="card">
        <h3>{u.name} — {u.role}</h3>
      </div>
    ))}
  </div>
);

  }
};

export default Dashboard;


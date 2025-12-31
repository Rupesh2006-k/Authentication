import { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:3000/auth/me", { withCredentials: true });
        setUser(res.data);
      } catch (err) {    
        console.log(err)
      }
    };
    fetchUser();
  },[])

  if (!user) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Welcome, {user.displayName || user.name}</h1>
      {user.photo && (
        <img 
          src={user.photo} 
          alt="Profile" 
          style={{ width: "120px", borderRadius: "50%", margin: "10px 0" }} 
        />
      )}

      <div style={{ marginTop: "20px" }}>
        {user.id && <p><strong>ID:</strong> {user.id}</p>}
        {user.provider && <p><strong>Provider:</strong> {user.provider}</p>}
        {user.email && <p><strong>Email:</strong> {user.email}</p>}
        {user.givenName && <p><strong>Given Name:</strong> {user.givenName}</p>}
        {user.familyName && <p><strong>Family Name:</strong> {user.familyName}</p>}

        {/* If there are other fields, loop through them */}
        {Object.keys(user).map((key) => {
          if (
            ["id", "displayName", "provider", "email", "givenName", "familyName", "photo"].includes(key)
          ) return null;
          return (
            <p key={key}>
              <strong>{key}:</strong> {JSON.stringify(user[key])}
            </p>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;

import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const  navigate = useNavigate();
  const handlelogin = () => {
    fetch("http://localhost:3000/Login", {
      method: "post",
      headers: { username, password },
    })
      .then((res) => res.json())
      .then((data) => {
          if(data.username){
               navigate("/AdminSide");
          }else{
               setError(data.message);
          }
      });
   };

  const handlchange = (e) => {
    const { name, value } = e.target;

    if (name == "usernameInput") {
      setUsername(value);
    }

    if (name == "passowrdInput") {
      setPassword(value);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "35px",
          width: "320px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >

      {   error &&  <h3>  {error}  </h3> }  
        <h2
          style={{
            margin: 0,
            textAlign: "center",
            color: "#333",
            fontWeight: "500",
          }}
        >
          Login
        </h2>

        <input
          type="text"
          name="usernameInput"
          placeholder="Username"
          onChange={handlchange}
          style={{
            padding: "12px",
            border: "1px solid #ddd",
            borderRadius: "6px",
            outline: "none",
            fontSize: "15px",
          }}
        />

        <input
          type="password"
          name="passowrdInput"
          placeholder="Password"
          onChange={handlchange}
          style={{
            padding: "12px",
            border: "1px solid #ddd",
            borderRadius: "6px",
            outline: "none",
            fontSize: "15px",
          }}
        />

        <button
          onClick={handlelogin}
          style={{
            padding: "12px",
            background: "#111827",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "15px",
            transition: "0.2s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#1f2937")}
          onMouseOut={(e) => (e.target.style.background = "#111827")}
        >
          Login
        </button>
      </div>
    </div>
  );
}
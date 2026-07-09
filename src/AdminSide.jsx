import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminSide() {
  const [students, setStudents] = useState([]);
  const [showform, setShowform] = useState(false);
   const navigate = useNavigate();

  const [cne , setCnee] = useState("");
  const [name , setNamee] = useState("");
   const [email , setEmaill] = useState("");
  const [filiere , setFiliere] = useState("");

  const[idd , setidd] = useState(null)

  useEffect(() => {
    fetch("http://localhost:3000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  const handldisplayform = () => {
    setShowform(true);
  };

  const handlcancel = () => {
    setShowform(false);
  };


  const handchange=(e)=>{

    const {name , value} = e.target;

    if(name == "namee"){
        setNamee(value)
    }
    else if(name =="cnee" ){
         setCnee(value)
    }
    else if(name =="emaill" ){
        setEmaill(value)
    }
    else if(name =="filieree" ){
        setFiliere(value)
    }

  }

  const handdelete =(id)=>{
    fetch(`http://localhost:3000/deleteStudent/${id}` , 
      {
        method:"DELETE"
      })
  }

  const handsave = ()=>{
    if(!idd){
        fetch("http://localhost:3000/saveStudent" , 
        {
          method:"POST",
          body : JSON.stringify({cne,name,email,filiere}),
          headers: {"Content-Type" : "application/json"}
        })
    }
    else{
       fetch(`http://localhost:3000/EditStudent/${idd}`, 
        {
          method:"PUT",
          body : JSON.stringify({cne,name,email,filiere}),
          headers: {"Content-Type" : "application/json"}
        })
    }
    
  }
  

  const handleedit =(s)=>{
    setShowform(true)
    setidd(s.id),
    setCnee(s.cne),
    setNamee(s.name),
    setEmaill(s.email),
    setFiliere(s.filiere)
  }

  const handllogout = () => {
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6f9",
        padding: "35px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "18px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 10px rgba(0, 0, 0, .08)",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ margin: 0, color: "#333" }}>
          🎓 School Management
        </h2>

<div>
  <input type="text" placeholder="search by cne"  />
  <button>🔎</button>
</div>
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={handldisplayform}
            style={{
              background: "#0d6efd",
              color: "#fff",
              border: "none",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            + Add Student
          </button>

          <button
            onClick={handllogout}
            style={{
              background: "#dc3545",
              color: "#fff",
              border: "none",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Add Student Form */}
      {showform && (
        <div
          style={{
            background: "#fff",
            borderRadius: "12px",
            padding: "25px",
            marginBottom: "30px",
            boxShadow: "0 2px 10px rgba(0,0,0,.08)",
          }}
        >
          <h3
            style={{
              marginTop: 0,
              marginBottom: "20px",
              color: "#333",
            }}
          >
            Add New Student
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: "15px",
              marginBottom: "20px",
            }}
          >
            <input
              onChange={handchange}
              value={name}
              type="text"
              name="namee"
              placeholder="Name"
              style={inputStyle}
            />

            <input
            onChange={handchange}
            value={cne}
              type="text"
              name="cnee"
              placeholder="CNE"
              style={inputStyle}
            />

            <input
            onChange={handchange}
            value={email}
              type="text"
              name="emaill"
              placeholder="Email"
              style={inputStyle}
            />

            <input
            onChange={handchange}
            value={filiere}
              type="text"
              name="filieree"
              placeholder="Filiere"
              style={inputStyle}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "10px",
            }}
          >
            <button

            onClick={handsave}
              style={{
                background: "#198754",
                color: "#fff",
                border: "none",
                padding: "10px 18px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Save
            </button>

            <button
              onClick={handlcancel}
              style={{
                background: "#6c757d",
                color: "#fff",
                border: "none",
                padding: "10px 18px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Statistics */}
      <div
        style={{
          width: "220px",
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,.08)",
          marginBottom: "25px",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "30px",
            color: "#0d6efd",
          }}
        >
          👨‍🎓 {students.length}
        </h3>

        <p
          style={{
            color: "#777",
            marginTop: "8px",
          }}
        >
          Total Students
        </p>
      </div>

      {/* Students Table */}
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 2px 10px rgba(0,0,0,.08)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead
            style={{
              background: "#0d6efd",
              color: "#fff",
            }}
          >
            <tr>
              <th style={th}>#</th>
              <th style={th}>CNE</th>
              <th style={th}>Name</th>
              <th style={th}>Email</th>
              <th style={th}>Filiere</th>
              <th style={th}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr
                key={s.id}
                style={{
                  textAlign: "center",
                  borderBottom: "1px solid #eee",
                }}
              >
                <td style={td}>{s.id}</td>
                <td style={td}>{s.cne}</td>
                <td style={td}>{s.name}</td>
                <td style={td}>{s.email}</td>
                <td style={td}>{s.filiere}</td>

                <td style={td}>
                  <button
                  onClick={()=>{handleedit(s)}}
                    style={{
                      background: "#0d6efd",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      padding: "8px 14px",
                      cursor: "pointer",
                      marginRight: "10px",
                    }}
                  >
                    Edit
                  </button>

                  <button
                  onClick={()=>{handdelete(s.id)}}
                    style={{
                      background: "#dc3545",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      padding: "8px 14px",
                      cursor: "pointer",
                    }}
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
  );
}

const th = {
  padding: "15px",
  fontWeight: "bold",
};

const td = {
  padding: "15px",
};

const inputStyle = {
  padding: "10px 12px",
  border: "1px solid #dcdcdc",
  borderRadius: "6px",
  fontSize: "15px",
  outline: "none",
};
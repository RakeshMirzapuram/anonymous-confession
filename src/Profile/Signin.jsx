import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signin() {
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    
     // redirect to login after signup
    try{
    const response = await axios.post("http://localhost:9090/api/user/signin", data);
    console.log("saved: ", response.data);
    alert(`Account created for ${data.name}`);
    navigate("/login");
  }
  catch(error){
    console.error("Error:", error);
    alert("Account is not created becz this email id is Already exist");

  }
  
  };

  


  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "80vh",
        background: "#f2f2f2", // optional light background
        padding: "10px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "350px",
          padding: "30px",
          borderRadius: "10px",
          background: "#fff",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2 className="text-center mb-4">Sign Up</h2>

        <div className="mb-3">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={data.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={data.email}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={data.password}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100 mb-3">
          Sign Up
        </button>

        <p className="text-center">
          Already have an account?{" "}
          <Link to="/login" style={{ textDecoration: "none", color: "blue" }}>
            Log In
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signin;

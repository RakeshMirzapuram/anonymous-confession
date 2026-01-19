import axios from "axios";
import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

function Login({ setUser }) {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:9090/api/user/login", data);
      const userID = response.data.id;
      localStorage.setItem("userid" ,userID);
      const userName = response.data.name;
      setUser(userName);  // App level user state update
      navigate("/");        // redirect to home
    }
    catch (error) {
      alert("Invalid Email or Password")

    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }} // vertical center
    >
      <div className="card p-4" style={{ width: "100%", maxWidth: "350px" }}>
        <h3 className="text-center mb-4">Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email">Enter Email ID</label>
            <input
              type="email"
              name="email"
              id="email"
              value={data.email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password">Enter Your Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={data.password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </div>
        </form>
        <p className="text-center">
          Don't have an account?{" "}
          <Link to="/signin" className="text-decoration-none" color="yellow" >
            Sign Up
          </Link>
        </p>
      </div>
      <Outlet />
    </div>

  );
}

export default Login;

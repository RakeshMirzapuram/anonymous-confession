import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./Header";
import Home from "./Home";
import Post from "./Post";
import About from "./About";
import Profile from "./Profile/Profile";
import Login from "./Profile/Login";
import Signin from "./Profile/Signin";

function App() {
  const [user, setUser] = useState(null); // App-level state
  

  return (
    <div>
      <Header user={user} />  {/* pass user to Header */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post" element={<Post />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signin" element={<Signin />} />
      </Routes>
    </div>
  );
}

export default App;

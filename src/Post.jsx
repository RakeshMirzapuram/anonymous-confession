import { useState } from "react";

function Post() {
  // Controlled state
  const [data, setData] = useState({
    title: "",
    description: "",
    category: "General",
    file: null, // just for frontend UI
  });

  // handleChange for text, textarea, select
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value,
    });
  };

  // handle file input (frontend only)
  const handleFile = (e) => {
    setData({
      ...data,
      file: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare data for backend
    const postData = {
      userId: localStorage.getItem("userid"),
      title: data.title,
      description: data.description,
      category: data.category,
      imgPath: null, // always null for now
    };

    try {
      const response = await fetch("http://localhost:9090/api/post/create/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postData),
      });

      if (response.ok) {
        alert("Post submitted successfully ✅");
        // Clear the form
        setData({
          title: "",
          description: "",
          category: "General",
          file: null
          
        });
        e.target.reset();
      } else {
        alert("Failed to submit ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Create a Post ✍️</h2>
      <form className="mt-3" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter post title"
            name="title"
            value={data.title}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="4"
            placeholder="Write your confession here..."
            name="description"
            value={data.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            name="category"
            value={data.category}
            onChange={handleChange}
          >
            <option>General</option>
            <option>College</option>
            <option>Friends</option>
            <option>Love</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Upload Image (optional)</label>
          <input
            type="file"
            className="form-control"
            onChange={handleFile}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Post 🚀
        </button>
      </form>
      
    </div>
  );
}

export default Post;

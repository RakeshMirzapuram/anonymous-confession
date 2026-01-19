import { useEffect, useState } from "react";

function Profile() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(0);

  const userId = localStorage.getItem("userid");

  const loadUserPosts = async () => {
    const res = await fetch(
      `http://localhost:9090/api/post/user/${userId}?page=${page}&size=10`
    );
    const data = await res.json();
    setPosts(prev => [...prev, ...data.content]); // SAME AS HOME
  };

  useEffect(() => {
    loadUserPosts();
  }, [page]);

  return (
    <div className="container mt-4">
      <h2>My Profile 👤</h2>
      <h4>My Posts</h4>

      {posts.map(post => (
        <div key={post.id} className="card p-3 mb-3">
          <h4>{post.title}</h4>
          <p>{post.description}</p>
          <small>Category: {post.category}</small>
        </div>
      ))}

      <button
        className="btn btn-primary"
        onClick={() => setPage(page + 1)}
      >
        Load More
      </button>
    </div>
  );
}

export default Profile;

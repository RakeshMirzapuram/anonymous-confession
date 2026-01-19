import { useEffect, useState } from "react";

function Home() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const loadPosts = async () => {
      const res = await fetch(
        `http://localhost:9090/api/post/feed?page=${page}&size=10`
      );
      const data = await res.json();
      setPosts(prev => [...prev, ...data.content]);
    };

    loadPosts();
  }, [page]);

  return (
    <div className="container mt-4">
      <h2>Home Feed 🏠</h2>

      {posts.map(post => (
        <div key={post.id} className="card p-3 mb-3">
          <h4>{post.title}</h4>
          <p>{post.description}</p>
          <small>Category: {post.category}</small>
        </div>
      ))}

      <button
        className="btn btn-primary"
        onClick={() => setPage(prev => prev + 1)}
      >
        Load More
      </button>
    </div>
  );
}

export default Home;

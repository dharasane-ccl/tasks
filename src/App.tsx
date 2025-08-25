import React, { useEffect, useState } from "react";
import AddPost from "./Add";
import EditPost from "./Edit";
import DeletePost from "./Delete";
import "./App.css";
import Search from "./Search";
import Panel from "./Panel";

type Post = {
  id: number;
  title: string;
  body: string;
};

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // Load posts from local JSON
  useEffect(() => {
    fetch("/Details.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch posts");
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

 
  const addPost = (title: string, body: string) => {
    const newPost: Post = {
      id: posts.length ? Math.max(...posts.map((p) => p.id)) + 1 : 1,
      title,
      body,
    };
    setPosts([newPost, ...posts]);
  };

  // Update post
  const updatePost = (id: number, title: string, body: string) => {
    setPosts(posts.map((p) => (p.id === id ? { ...p, title, body } : p)));
    setEditingId(null);
  };

  // Delete post
  const deletePost = (id: number) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  // Search by ID
  const handleSearch = (id: number) => {
    const found = posts.find((p) => p.id === id);
    if (found) {
      setSelectedPost(found);
    } else {
      alert("Post not found");
    }
  };

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div >
      {/* LEFT SIDE */}
      <div >
        <h1 className="h1">Blog Post Manager</h1>

        {/* Add / Edit */}
        {editingId === null ? (
          <AddPost onAdd={addPost} />
        ) : (
          <EditPost
            post={posts.find((p) => p.id === editingId)!}
            onUpdate={updatePost}
          />
        )}

        {/* Search by ID */}
        <Search onSearch={handleSearch} />

        {/* Table */}
        <table className="list">
          <thead>
            <tr>
              <th>ID</th>
              <th >Title</th>
              <th>Body</th>
              <th >Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td className="id">{post.id}</td>

                {/* ✅ clicking title opens details in Panel */}
                <td
                  style={{ cursor: "pointer", color: "blue" }}
                  onClick={() => setSelectedPost(post)}
                >
                  {post.title}
                </td>

                <td>{post.body}</td>
                <td>
                  <button className="btn" onClick={() => setEditingId(post.id)}>
                    Edit
                  </button>{" "}
                  <DeletePost postId={post.id} onDelete={deletePost} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RIGHT SIDE (Panel) */}
    <Panel post={selectedPost} onClose={() => setSelectedPost(null)} />

    </div>
  );
}

export default App;

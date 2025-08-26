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
  const [showAdd, setShowAdd] = useState(false);
 const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 10;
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
    setShowAdd(false);
  };


  const updatePost = (id: number, title: string, body: string) => {
    setPosts(posts.map((p) => (p.id === id ? { ...p, title, body } : p)));
    setEditingId(null);
  };
  const deletePost = (id: number) => {
    setPosts(posts.filter((p) => p.id !== id));
  };
  const handleSearch = (id: number | null) => {
    if (id === null) {
      setSelectedPost(null);
      setError("")
      return;
    }
    const found = posts.find((p) => p.id === id);
    if (found) {
      setSelectedPost(found);
      setError("");
    }
  };
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  return (
    <div>
      <h1 className="h1">Blog Post Manager</h1>
<div className="top-bar">
  <Search onSearch={handleSearch} />
  <button className="add" onClick={() => setShowAdd(true)}>Add Post</button>
</div>

      {/* // <div >

      //   <Search onSearch={handleSearch} />
      // </div>
      // <button className="add" onClick={() => setShowAdd(true)}>
      //   Add Post
      // </button> */}
      {showAdd && (
        <AddPost
          onAdd={addPost}
          onClose={() => setShowAdd(false)}
        />
      )}

      {editingId !== null && (
        <EditPost
          post={posts.find((p) => p.id === editingId)!}
          onUpdate={updatePost}
          onClose={() => setEditingId(null)}
        />
      )}
      <table className="list">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {selectedPost ? (
            <tr key={selectedPost.id}>
              <td className="id">{selectedPost.id}</td>
              <td
                style={{ cursor: "pointer", color: "blue" }}
                onClick={() => setSelectedPost(selectedPost)}
              >
                {selectedPost.title}
              </td>
              <td>{selectedPost.body}</td>
              <td>
                <button
                  className="btn"
                  onClick={() => setEditingId(selectedPost.id)}
                >
                  Edit
                </button>
                <DeletePost
                  postId={selectedPost.id}
                  onDelete={deletePost}
                />
              </td>
            </tr>
          ) : (
            posts.map((post) => (
              <tr key={post.id}>
                <td className="id">{post.id}</td>
                <td
                  style={{ cursor: "pointer", color: "blue" }}
                  onClick={() => setSelectedPost(post)}
                >
                  {post.title}
                </td>
                <td>{post.body}</td>
                <td>
                  <button
                    className="btn"
                    onClick={() => setEditingId(post.id)}
                  >
                    Edit
                  </button>
                  <DeletePost postId={post.id} onDelete={deletePost} />
                </td>
              </tr>
            ))
          )}
        </tbody>
        
      </table>

      <Panel post={selectedPost} onClose={() => setSelectedPost(null)} />
    </div>
    
  );
}

export default App;
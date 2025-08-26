import React, { useState } from "react";

type AddProps = {
  onAdd: (title: string, body: string) => void;
  onClose: () => void;
};
export default function AddPost({ onAdd, onClose }: AddProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { title?: string; body?: string } = {};
    if (!title.trim()) newErrors.title = "Title is required";
    if (!body.trim()) newErrors.body = "Body is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onAdd(title, body);
    setTitle("");
    setBody("");
  };
  return (
    <div className="overlay">
      <div className="card">
        <h2>Add New Post</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setErrors((prev) => ({ ...prev, title: "" }));
            }}
          />
          {errors.title && <p className="error">{errors.title}</p>}

          <textarea
            placeholder="Enter body"
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              setErrors((prev) => ({ ...prev, body: "" }));
            }}
          />
          {errors.body && <p className="error">{errors.body}</p>}
          <div className="actions">
            <button
              type="submit"
              className="add"
              style={{ padding: "4px",height: "25px",marginTop: "10px" }}
            >
              Add Post
            </button>
            <button type="button" className="btn cancel" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import React, { useState } from "react";

type EditProps = {
  post: {
    id: number;
    title: string;
    body: string;
  };
  onUpdate: (id: number, title: string, body: string) => void;
  onClose: () => void;
};

function EditPost({ post, onUpdate, onClose }: EditProps) {
  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);
  const [errors, setErrors] = useState<{ title?: string; body?: string; general?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let newErrors: { title?: string; body?: string; general?: string } = {};

    // Validation rules
    if (!title.trim()) {
      newErrors.title = "Title is required";
    }
    if (!body.trim()) {
      newErrors.body = "Body is required";
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onUpdate(post.id, title, body);
  };

  return (
    <div className="overlay">
      <div className="card">
        <h2>Edit Post</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrors((prev) => ({ ...prev, title: "", general: "" }));
              }}
            />
            {errors.title && <p style={{ color: "red" }}>{errors.title}</p>}
          </div>

          <div>
            <textarea
              placeholder="Body"
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                setErrors((prev) => ({ ...prev, body: "", general: "" }));
              }}
            />
            {errors.body && <p style={{ color: "red" }}>{errors.body}</p>}
          </div>

          {/* Show general error */}
          {errors.general && <p style={{ color: "red" }}>{errors.general}</p>}

          <div className="actions">
            <button type="submit" className="btn save">
              Save
            </button>
            <button
              type="button"
              className="btn cancel"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPost;

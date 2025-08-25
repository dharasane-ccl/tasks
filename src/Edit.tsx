import React, { useState } from "react";

type Post = {
  id: number;
  title: string;
  body: string;
};

type EditProps = {
  post: Post;
  onUpdate: (id: number, title: string, body: string) => void;
};

export default function EditPost({ post, onUpdate }: EditProps) {
  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);

  const handleUpdate = () => {
    if (!title || !body) return;
    onUpdate(post.id, title, body);
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginRight: 10 }}
      />
      <input
        type="text"
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        style={{ marginRight: 10 }}
      />
      <button className="update" onClick={handleUpdate}>Update</button>
    </div>
  );
}

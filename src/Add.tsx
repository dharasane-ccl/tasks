import React, { useState } from "react";
import './App.css';

type AddProps = {
  onAdd: (title: string, body: string) => void;
};

export default function AddPost({ onAdd }: AddProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleAdd = () => {
    if (!title || !body) return;
    onAdd(title, body);
    setTitle("");
    setBody("");
  };
  return (

    <div style={{ marginBottom: 20 }} >
      <input
        className="title"
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginRight: 10 }}
      />
      <input
        className="body"
        type="text"
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        style={{ marginRight: 10 }}
      />
      <button className="add" onClick={handleAdd}>Add</button>
    </div>
  );
}

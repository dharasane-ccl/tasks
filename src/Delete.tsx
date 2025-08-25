import React, { useState } from "react";
import "./App.css";
type DeleteProps = {
  postId: number;
  onDelete: (id: number) => void;
};

export default function DeletePost({ postId, onDelete }: DeleteProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDeleteClick = () => {
    setShowConfirm(true); 
  };

  const confirmDelete = () => {
    onDelete(postId);
    setShowConfirm(false);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
  };

  return (
    <div className="message">
  {!showConfirm ? (
    <button className="delete" onClick={handleDeleteClick}>
      Delete
    </button>
  ) : (
    <div className="confirm-overlay">
      <div className="confirm-box">
        <p>Are you sure you want to delete?</p>
        <div>
          <button 
            onClick={confirmDelete}
            style={{ marginRight: "10px" }}
            className="delete"
          >
            Yes
          </button>
          <button className="btn" onClick={cancelDelete}>No</button>
        </div>
      </div>
    </div>
  )}
</div>

    // <div className="message">
    //   {!showConfirm ? (
    //     <button className="delete" onClick={handleDeleteClick}>
    //       Delete
    //     </button>
    //   ) : (
    //     <div
    //     >
    //       <p>Are you sure you want to delete?</p>
    //       <button 
    //         onClick={confirmDelete}
    //         style={{ marginRight: "10px", background: "red", color: "white" }}
    //       >
    //         Yes
    //       </button>
    //       <button onClick={cancelDelete}>No</button>
    //     </div>
    //   )}
    // </div>
  );
}

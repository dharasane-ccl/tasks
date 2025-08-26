import "./App.css";
type Post = {
  id: number;
  title: string;
  body: string;
};
type PanelProps = {
  post: Post | null;
  onClose: () => void;  
};

export default function Panel({ post, onClose }: PanelProps) {
  if (!post) return null; 
  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Post Details</h2>
        <button className="close" onClick={onClose}>Close</button>
      </div>

      <p><b>ID:</b> {post.id}</p>
      <p><b>Title:</b> {post.title}</p>
      <p><b>Body:</b> {post.body}</p>
    </div>
  );
}

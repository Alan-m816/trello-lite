import React, { useState, useEffect } from "react";
import axios from "axios";
import "./postdetails.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PostDetailsPage = () => {
  const API = "http://localhost:5000/api/posts";

  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");

  const fetchPosts = async () => {
    try {
      const res = await axios.get(API);
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!title || !content) return alert("Please fill in all fields");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) formData.append("image", image);

    try {
      await axios.post(API, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setTitle("");
      setContent("");
      setImage(null);
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLike = async (id) => {
    try {
      await axios.put(`${API}/like/${id}`);
      if (selectedPost?._id === id) {
        const res = await axios.get(`${API}/${id}`);
        setSelectedPost(res.data);
      }
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    
    try {
      await axios.delete(`${API}/${id}`);
      if (selectedPost?._id === id) setSelectedPost(null);
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectPost = async (id) => {
    try {
      const res = await axios.get(`${API}/${id}`);
      setSelectedPost(res.data);
      setCommentName("");
      setCommentText("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async () => {
    if (!commentName || !commentText) return ;
    try {
      await axios.post(`${API}/comment/${selectedPost._id}`, {
        name: commentName,
        text: commentText,
      });
      const res = await axios.get(`${API}/${selectedPost._id}`);
      setSelectedPost(res.data);
      setCommentName("");
      setCommentText("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(`${API}/comment/${selectedPost._id}/${commentId}`);
      const res = await axios.get(`${API}/${selectedPost._id}`);
      setSelectedPost(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
    <Navbar />
    <div className="container">
      <h1 className="main-title">📝 My Blog</h1>

      {/* Create Post Form */}
      <form onSubmit={handleCreatePost} className="create-post-form">
        <input
          type="text"
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Write your content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
        <button type="submit" className="btn create-btn">Create Post</button>
      </form>

      {/* Selected Post View */}
      {selectedPost ? (
        <div className="post-details">
          <h2>{selectedPost.title}</h2>
          {selectedPost.image && (
            <img
              src={`http://localhost:5000${selectedPost.image}`}
              alt="Post"
              className="post-image"
            />
          )}
          <p>{selectedPost.content}</p>
          <div className="post-actions">
            <span>❤️ {selectedPost.likes || 0}</span>
            <button className="btn like-btn" onClick={() => handleLike(selectedPost._id)}>Like</button>
            <button className="btn delete-btn" onClick={() => handleDelete(selectedPost._id)}>Delete</button>
            <button className="btn back-btn" onClick={() => setSelectedPost(null)}>Back</button>
          </div>

          {/* Comments */}
          <div className="comment-section">
            <h3>Comments</h3>
            {selectedPost.comments?.map((c) => (
              <div key={c._id} className="comment-item">
                <span><strong>{c.name}:</strong> {c.text}</span>
                <button className="btn delete-comment-btn" onClick={() => handleDeleteComment(c._id)}>✖</button>
              </div>
            ))}
            <div className="comment-inputs">
              <input
                type="text"
                placeholder="Your Name"
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Your Comment"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button className="btn add-comment-btn" onClick={handleAddComment}>Add Comment</button>
            </div>
          </div>
        </div>
      ) : (
        // Post List
        <div className="post-list">
          {posts.map((post) => (
            <div key={post._id} className="post-card">
              {post.image && <img src={`http://localhost:5000${post.image}`} alt="Post" className="post-thumbnail" />}
              <h3>{post.title}</h3>
              <p>{post.content}</p>
              <div className="post-actions">
                <span>❤️ {post.likes || 0}</span>
                <button className="btn view-btn" onClick={() => handleSelectPost(post._id)}>View</button>
                <button className="btn like-btn" onClick={() => handleLike(post._id)}>Like</button>
                <button className="btn delete-btn" onClick={() => handleDelete(post._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    <Footer />
    </>
  );
};

export default PostDetailsPage;

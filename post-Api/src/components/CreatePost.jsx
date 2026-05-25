import React, { useEffect, useState } from "react";
import axios from "axios";
const CreatePost = () => {
 
  const [allPosts, setAllPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [userId, setUserId] = useState(1);

  // ✏️ EDIT STATE
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");
  const [editUserId, setEditUserId] = useState(1);

  // 🔔 TOAST STATE
  const [toast, setToast] = useState(null);

  // 🔔 SHOW TOAST
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ✅ ADD POST (LAST + ID FIX)
  const addPost = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const newPost = {
      title: title.trim(),
      body: body.trim(),
      userId,
    };

    try {
      await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        newPost
      );

      // 🔥 Find max ID safely
      const maxId =
        allPosts.length > 0
          ? Math.max(...allPosts.map((p) => Number(p.id) || 0))
          : 0;

      const created = {
        ...newPost,
        id: maxId + 1, // ✅ 100 ke baad 101
      };

      // ✅ LAST me add
      setAllPosts((prev) => [...prev, created]);
      setFiltered((prev) => [...prev, created]);

      // reset form
      setTitle("");
      setBody("");
      setUserId(1);

      showToast("✅ Post added successfully!", "success");

    } catch (error) {
      console.error("Add post failed", error);
      showToast("❌ Failed to add post", "error");
    }
  };

  // ✏️ EDIT POST (PUT)
  const updatePost = async (e) => {
    e.preventDefault();

    if (!editTitle.trim() || !editBody.trim()) return;

    const updatedPost = {
      id: editId,
      title: editTitle.trim(),
      body: editBody.trim(),
      userId: editUserId,
    };

    try {
      await axios.put(
        `https://jsonplaceholder.typicode.com/posts/${editId}`,
        updatedPost
      );

      // ✅ Update in state
      const updatedPosts = allPosts.map((p) =>
        p.id === editId ? updatedPost : p
      );
      setAllPosts(updatedPosts);
      setFiltered(updatedPosts);

      // Reset edit form
      setEditId(null);
      setEditTitle("");
      setEditBody("");
      setEditUserId(1);

      showToast("✏️ Post updated successfully!", "success");

    } catch (error) {
      console.error("Update post failed", error);
      showToast("❌ Failed to update post", "error");
    }
  };

  // 🗑️ DELETE POST
  const deletePost = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await axios.delete(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );

      // ✅ Remove from state
      const updatedPosts = allPosts.filter((p) => p.id !== id);
      setAllPosts(updatedPosts);
      setFiltered(updatedPosts);

      showToast("🗑️ Post deleted successfully!", "success");

    } catch (error) {
      console.error("Delete post failed", error);
      showToast("❌ Failed to delete post", "error");
    }
  };

  // 📝 START EDITING
  const startEdit = (post) => {
    setEditId(post.id);
    setEditTitle(post.title);
    setEditBody(post.body);
    setEditUserId(post.userId);
  };

  // ✖️ CANCEL EDITING
  const cancelEdit = () => {
    setEditId(null);
    setEditTitle("");
    setEditBody("");
    setEditUserId(1);
  };

  // ✅ GET DATA
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        setAllPosts(res.data);
        setFiltered(res.data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  // 🔍 SEARCH
  useEffect(() => {
    const q = search.toLowerCase();

    const result = allPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q)
    );

    setFiltered(result);
  }, [search, allPosts]);

  return (
    <div style={{ padding: "30px", background: "#f4f6f8" }}>
      <h2>Posts</h2>

      {/* 🔔 TOAST NOTIFICATION */}
      {toast && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            padding: "14px 20px",
            borderRadius: "6px",
            background: toast.type === "success" ? "#4caf50" : "#f44336",
            color: "#fff",
            fontWeight: "bold",
            zIndex: 9999,
            boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
            animation: "slideIn 0.3s ease-in-out",
          }}
        >
          {toast.message}
        </div>
      )}

      {/* 🔍 SEARCH */}
      <input
        placeholder="Search by title or body..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px 12px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          marginBottom: "16px",
          width: "280px",
        }}
      />

      <div style={{ marginBottom: "10px" }}>
        Showing {filtered.length} post(s)
      </div>

      {/* ➕ ADD FORM / ✏️ EDIT FORM */}
      <form
        onSubmit={editId ? updatePost : addPost}
        style={{
          marginBottom: "20px",
          display: "grid",
          gap: "8px",
          maxWidth: "420px",
          padding: "12px",
          border: editId ? "2px solid #ff9800" : "2px solid #4a90e2",
          borderRadius: "6px",
          background: editId ? "#fff3e0" : "#f9f9f9",
        }}
      >
        <h3>{editId ? "✏️ Edit Post" : "➕ Add New Post"}</h3>

        <input
          type="text"
          value={editId ? editTitle : title}
          onChange={(e) =>
            editId ? setEditTitle(e.target.value) : setTitle(e.target.value)
          }
          placeholder="Title"
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <textarea
          value={editId ? editBody : body}
          onChange={(e) =>
            editId ? setEditBody(e.target.value) : setBody(e.target.value)
          }
          placeholder="Body"
          rows={3}
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <label>User ID</label>
          <input
            type="number"
            min={1}
            value={editId ? editUserId : userId}
            onChange={(e) =>
              editId
                ? setEditUserId(Number(e.target.value))
                : setUserId(Number(e.target.value))
            }
            style={{
              width: "80px",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <button
            type="submit"
            style={{
              padding: "10px 16px",
              borderRadius: "6px",
              border: "none",
              background: editId ? "#ff9800" : "#4a90e2",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {editId ? "Update Post" : "Add Post"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={cancelEdit}
              style={{
                padding: "10px 16px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                background: "burlywood",
                cursor: "pointer",
                fontWeight: "bold",
                color: "black"
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* 📊 TABLE */}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table
          style={{
            width: "100%",
            background: "#fff",
            borderCollapse: "collapse",
          }}
        >
          <thead style={{ background: "#4a90e2", color: "#fff" }}>
            <tr>
              <th>ID</th>
              <th>User ID</th>
              <th>Title</th>
              <th>Body</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td style={{ fontWeight: "bold", color: "#4a90e2" }}>
                  {p.id}
                </td>
                <td>{p.userId}</td>
                <td>{p.title}</td>
                <td style={{ color: "#666" }}>{p.body}</td>
                <td style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => startEdit(p)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "4px",
                      border: "none",
                      background: "#ff9800",
                      color: "#fff",
                      cursor: "pointer",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deletePost(p.id)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "4px",
                      border: "none",
                      background: "#e74c3c",
                      color: "#fff",
                      cursor: "pointer",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* 🎨 TOAST ANIMATION */}
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default CreatePost;
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/NotesPage.css';

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', userId: '' });
  const [editingId, setEditingId] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchNotes();
    fetchUsers();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/notes');
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
      alert('Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/api/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Please fill in all fields');
      return;
    }

    try {
      if (editingId) {
        await axios.put(`/api/notes/${editingId}`, formData);
        alert('Note updated successfully!');
      } else {
        await axios.post('/api/notes', formData);
        alert('Note created successfully!');
      }
      setFormData({ title: '', content: '', userId: '' });
      setEditingId(null);
      fetchNotes();
    } catch (error) {
      console.error('Error saving note:', error);
      alert('Failed to save note');
    }
  };

  const handleEdit = (note) => {
    setFormData({ title: note.title, content: note.content, userId: note.userId || '' });
    setEditingId(note._id || note.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await axios.delete(`/api/notes/${id}`);
        alert('Note deleted successfully!');
        fetchNotes();
      } catch (error) {
        console.error('Error deleting note:', error);
        alert('Failed to delete note');
      }
    }
  };

  const handleCancel = () => {
    setFormData({ title: '', content: '', userId: '' });
    setEditingId(null);
  };

  return (
    <div className="notes-page">
      <div className="notes-header">
        <h2>📝 My Notes</h2>
        <p>Create, edit, and manage your notes</p>
      </div>

      <div className="notes-container">
        {/* Form Section */}
        <div className="notes-form-section">
          <div className="form-card">
            <h3>{editingId ? '✏️ Edit Note' : '➕ Create New Note'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="title">Note Title *</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter note title..."
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="content">Note Content *</label>
                <textarea
                  id="content"
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  placeholder="Write your note here..."
                  className="form-textarea"
                  rows="6"
                ></textarea>
              </div>

              <div className="form-group">
                <label htmlFor="userId">User (Optional)</label>
                <select
                  id="userId"
                  name="userId"
                  value={formData.userId}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="">-- Select a user --</option>
                  {users.map(user => (
                    <option key={user._id || user.id} value={user._id || user.id}>
                      {user.name || user.email}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-buttons">
                <button type="submit" className="btn btn-primary">
                  {editingId ? '💾 Update Note' : '✅ Create Note'}
                </button>
                {editingId && (
                  <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                    ❌ Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Notes List Section */}
        <div className="notes-list-section">
          <h3>All Notes ({notes.length})</h3>
          {loading ? (
            <div className="loading">Loading notes...</div>
          ) : notes.length > 0 ? (
            <div className="notes-grid">
              {notes.map(note => (
                <div key={note._id || note.id} className="note-card">
                  <div className="note-header">
                    <h4>{note.title}</h4>
                    <span className="note-date">
                      {note.createdAt ? new Date(note.createdAt).toLocaleDateString() : 'No date'}
                    </span>
                  </div>
                  <p className="note-content">{note.content}</p>
                  {note.userId && <span className="note-user">👤 User: {note.userId}</span>}
                  <div className="note-actions">
                    <button className="btn btn-small btn-edit" onClick={() => handleEdit(note)}>
                      ✏️ Edit
                    </button>
                    <button className="btn btn-small btn-delete" onClick={() => handleDelete(note._id || note.id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No notes found. Create your first note! 🚀</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default NotesPage;

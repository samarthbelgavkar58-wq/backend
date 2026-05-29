import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/UsersPage.css';

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      alert('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Please fill in name and email');
      return;
    }

    try {
      if (editingId) {
        await axios.put(`/api/users/${editingId}`, formData);
        alert('User updated successfully!');
      } else {
        if (!formData.password.trim()) {
          alert('Please enter a password');
          return;
        }
        await axios.post('/api/users', formData);
        alert('User created successfully!');
      }
      setFormData({ name: '', email: '', password: '' });
      setEditingId(null);
      fetchUsers();
    } catch (error) {
      console.error('Error saving user:', error);
      alert('Failed to save user');
    }
  };

  const handleEdit = (user) => {
    setFormData({ name: user.name, email: user.email, password: '' });
    setEditingId(user._id || user.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`/api/users/${id}`);
        alert('User deleted successfully!');
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user');
      }
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', email: '', password: '' });
    setEditingId(null);
  };

  return (
    <div className="users-page">
      <div className="users-header">
        <h2>👥 Users Management</h2>
        <p>Add, edit, and manage users</p>
      </div>

      <div className="users-container">
        {/* Form Section */}
        <div className="users-form-section">
          <div className="form-card">
            <h3>{editingId ? '✏️ Edit User' : '➕ Add New User'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name..."
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address..."
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">
                  Password {editingId ? '(Leave blank to keep current)' : '*'}
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder={editingId ? 'Leave blank to keep current password' : 'Enter password...'}
                  className="form-input"
                />
              </div>

              <div className="form-buttons">
                <button type="submit" className="btn btn-primary">
                  {editingId ? '💾 Update User' : '✅ Add User'}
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

        {/* Users List Section */}
        <div className="users-list-section">
          <h3>All Users ({users.length})</h3>
          {loading ? (
            <div className="loading">Loading users...</div>
          ) : users.length > 0 ? (
            <div className="users-table-wrapper">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Created Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user._id || user.id}>
                      <td>
                        <span className="user-badge">👤 {user.name}</span>
                      </td>
                      <td>{user.email}</td>
                      <td>
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : 'No date'}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn btn-small btn-edit" onClick={() => handleEdit(user)}>
                            ✏️ Edit
                          </button>
                          <button className="btn btn-small btn-delete" onClick={() => handleDelete(user._id || user.id)}>
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <p>No users found. Create your first user! 🚀</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UsersPage;

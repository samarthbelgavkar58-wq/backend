import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState({
    totalNotes: 0,
    totalUsers: 0,
    recentNotes: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      // Fetch notes and users count
      const notesRes = await axios.get('/api/notes');
      const usersRes = await axios.get('/api/users');
      
      setStats({
        totalNotes: notesRes.data.length || 0,
        totalUsers: usersRes.data.length || 0,
        recentNotes: notesRes.data.slice(0, 5) || []
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Welcome to Notes Manager 👋</h2>
        <p>Manage your notes and users efficiently</p>
      </div>

      {loading ? (
        <div className="loading">Loading statistics...</div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📝</div>
              <div className="stat-content">
                <h3>Total Notes</h3>
                <p className="stat-number">{stats.totalNotes}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <h3>Total Users</h3>
                <p className="stat-number">{stats.totalUsers}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">⚡</div>
              <div className="stat-content">
                <h3>Status</h3>
                <p className="stat-status active">Active</p>
              </div>
            </div>
          </div>

          {/* Recent Notes Section */}
          <div className="recent-section">
            <h3>Recent Notes</h3>
            {stats.recentNotes.length > 0 ? (
              <div className="notes-preview">
                {stats.recentNotes.map((note, idx) => (
                  <div key={idx} className="note-preview-card">
                    <h4>{note.title || 'Untitled'}</h4>
                    <p>{(note.content || '').substring(0, 100)}...</p>
                    <small>{note.createdAt ? new Date(note.createdAt).toLocaleDateString() : 'No date'}</small>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No notes yet. Create your first note! 🚀</p>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              <a href="/notes" className="action-button">
                ✏️ Create New Note
              </a>
              <a href="/users" className="action-button">
                👤 Manage Users
              </a>
              <button className="action-button" onClick={fetchStats}>
                🔄 Refresh Stats
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;

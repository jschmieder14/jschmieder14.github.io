import React, { useState, useEffect } from "react";
import LeadershipEntry from "./leadershipEntry";
import { useAuth } from '../contexts/authContext.jsx';
import "../styles/leadership.css";

function Leadership() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPublicOnly, setShowPublicOnly] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const { user, token } = useAuth();
  const isAdmin = !!user;

  const fetchEntries = async () => {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      
      const res = await fetch('/api/leaderships');  // Plural endpoint
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      
      const data = await res.json();
      const filtered = isAdmin 
        ? (showPublicOnly ? data.filter(e => e.isPublic !== false) : data)
        : data.filter(e => e.isPublic !== false);
        
      setEntries(filtered);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, [token, showPublicOnly]);

  // Toggle visibility
  const toggleVisibility = async (id, currentIsPublic) => {
    try {
      await fetch(`/api/leaderships/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ isPublic: !currentIsPublic })
      });
      fetchEntries();
    } catch (err) {
      console.error('Toggle failed:', err);
    }
  };

  // Delete entry
  const deleteEntry = async (id) => {
    if (!confirm('Delete this leadership experience?')) return;
    try {
      await fetch(`/api/leaderships/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchEntries();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  // Start editing
  const startEdit = (entry) => {
    setEditingId(entry._id);
    setEditForm({
      organization: entry.organization || '',
      position: entry.position || '',
      dateRange: entry.dateRange || '',
      description: entry.description || '',
      achievements: entry.achievements || []
    });
  };

  // Save edits
  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`/api/leaderships/${editingId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(editForm)
      });
      setEditingId(null);
      setEditForm({});
      fetchEntries();
    } catch (err) {
      console.error('Update failed:', err);
    }
  };

  // Add new entry
  const addEntry = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    try {
      await fetch('/api/leaderships', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });
      e.target.reset();
      fetchEntries();
    } catch (err) {
      console.error('Add failed:', err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <section>
      <h2>Leadership Experiences {isAdmin && '(Admin Mode)'}</h2>
      
      {isAdmin && (
        <div className="admin-controls">
          <label>
            <input 
              type="checkbox" 
              checked={showPublicOnly} 
              onChange={(e) => setShowPublicOnly(e.target.checked)}
            />
            Show Public Only ({entries.length} total)
          </label>
        </div>
      )}

      {entries.map(entry => (
        <div key={entry._id} className="entry-admin-wrapper">
          {editingId === entry._id ? (
            <form onSubmit={saveEdit} className="full-edit-form">
              <div className="edit-section">
                <h4>Leadership Details</h4>
                <input
                  value={editForm.organization || entry.organization || ''}
                  onChange={(e) => setEditForm({...editForm, organization: e.target.value})}
                  placeholder="Organization"
                />
                <input
                  value={editForm.position || entry.position || ''}
                  onChange={(e) => setEditForm({...editForm, position: e.target.value})}
                  placeholder="Position/Role"
                />
                <input
                  value={editForm.dateRange || entry.dateRange || ''}
                  onChange={(e) => setEditForm({...editForm, dateRange: e.target.value})}
                  placeholder="Date Range"
                />
                <textarea
                  value={editForm.description || entry.description || ''}
                  onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                  placeholder="Description"
                  rows="4"
                />
                <textarea
                  value={editForm.achievements ? editForm.achievements.join('\n') : entry.achievements?.join('\n') || ''}
                  onChange={(e) => setEditForm({...editForm, achievements: e.target.value.split('\n').filter(Boolean)})}
                  placeholder="Achievements (one per line)"
                  rows="3"
                />
              </div>
              <div className="edit-actions">
                <button type="submit">Save Changes</button>
                <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <LeadershipEntry {...entry} />
              <div className="admin-actions">
                <label className="visibility-toggle">
                  <input
                    type="checkbox"
                    checked={entry.isPublic !== false}
                    onChange={() => toggleVisibility(entry._id, entry.isPublic)}
                  />
                  Public View
                </label>
                <button 
                  onClick={() => startEdit(entry)}
                  className="edit-btn"
                >
                  Edit
                </button>
                <button 
                  onClick={() => deleteEntry(entry._id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}

      {isAdmin && (
        <div className="add-section">
          <h3>Add New Leadership Experience</h3>
          <form onSubmit={addEntry}>
            <input name="organization" placeholder="Organization" required />
            <input name="position" placeholder="Position/Role" required />
            <input name="dateRange" placeholder="Date Range" />
            <textarea name="description" placeholder="Description" rows="3" />
            <textarea name="achievements" placeholder="Achievements (one per line)" rows="3" />
            <button type="submit">Add Leadership</button>
          </form>
        </div>
      )}
    </section>
  );
}

export default Leadership;

import React, { useState, useEffect } from "react";
import { EducationEntry } from "./educationEntry";
import { useAuth } from '../contexts/authContext.jsx';
import "../styles/education.css";

function Education() {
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
      
      const res = await fetch('/api/education');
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

  // Toggle institution visibility
  const toggleVisibility = async (id, currentIsPublic) => {
    try {
      await fetch(`/api/education/${id}`, {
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
    if (!confirm('Delete this education entry?')) return;
    try {
      await fetch(`/api/education/${id}`, {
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
      degree: entry.degree,
      institution: entry.institution,
      dateRange: entry.dateRange
      // Add other education fields
    });
  };

  // Save edits
  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`/api/education/${editingId}`, {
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
      await fetch('/api/education', {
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
      <h2>Education {isAdmin && '(Admin Mode)'}</h2>
      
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
                <h4>Education Details</h4>
                <input
                  value={editForm.degree || entry.degree || ''}
                  onChange={(e) => setEditForm({...editForm, degree: e.target.value})}
                  placeholder="Degree"
                />
                <input
                  value={editForm.institution || entry.institution || ''}
                  onChange={(e) => setEditForm({...editForm, institution: e.target.value})}
                  placeholder="Institution"
                />
                <input
                  value={editForm.dateRange || entry.dateRange || ''}
                  onChange={(e) => setEditForm({...editForm, dateRange: e.target.value})}
                  placeholder="Date Range"
                />
                {/* Add other fields as needed */}
              </div>
              <div className="edit-actions">
                <button type="submit">Save Changes</button>
                <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <EducationEntry {...entry} />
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
          <h3>Add New Education Entry</h3>
          <form onSubmit={addEntry}>
            <input name="degree" placeholder="Degree (e.g., BS Computer Science)" required />
            <input name="institution" placeholder="Institution" required />
            <input name="dateRange" placeholder="Date Range (e.g., 2019-2023)" required />
            <button type="submit">Add Entry</button>
          </form>
        </div>
      )}
    </section>
  );
}

export default Education;


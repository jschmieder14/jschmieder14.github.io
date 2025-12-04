import React, { useState, useEffect } from 'react';
import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { MentorshipEntry } from "./mentorshipEntry";
import { useAuth } from '../contexts/authContext.jsx';
import "../styles/mentorship.css";

function Mentorship() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPublicOnly, setShowPublicOnly] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const { user, token } = useAuth();
  const isAdmin = !!user;

  console.log('Mentorship component - Token:', !!token ? '✅' : '❌');
  console.log('Mentorship component - User:', user);

  const fetchEntries = async () => {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      
      const res = await fetch('/api/mentorships');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      
      const data = await res.json();
      
      // Admin: Show all entries (filter by public toggle if set)
      // Public: Only show isPublic: true entries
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
      await fetch(`/api/mentorship/${id}`, {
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
    if (!confirm('Delete this mentorship entry?')) return;
    try {
      await fetch(`/api/mentorship/${id}`, {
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
      name: entry.name,
      degree: entry.degree,
      dates: entry.dates,
      status: entry.status,
      mentorContext: entry.mentorContext,
      awards: entry.awards
    });
  };

  // Save edits
  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`/api/mentorship/${editingId}`, {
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
    const data = {
      name: formData.get('name'),
      degree: formData.get('degree'),
      dates: formData.get('dates'),
      status: formData.get('status'),
      mentorContext: formData.get('mentorContext'),
      awards: formData.get('awards')
    };

    try {
      await fetch('/api/mentorship', {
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

  if (loading) {
    return (
      <>
        <main><p>Loading...</p></main>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <main><p>Error: {error}</p></main>
        <Footer />
      </>
    );
  }

  return (
    <section>
      <h2>Mentorship {isAdmin && '(Admin Mode)'}</h2>
      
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
            /* FULL ENTRY EDIT FORM */
            <form onSubmit={saveEdit} className="full-edit-form">
              <div className="edit-section">
                <h4>Mentorship Details</h4>
                <input
                  value={editForm.name || entry.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  placeholder="Name"
                />
                <input
                  value={editForm.degree || entry.degree}
                  onChange={(e) => setEditForm({...editForm, degree: e.target.value})}
                  placeholder="Degree"
                />
                <input
                  value={editForm.dates || entry.dates}
                  onChange={(e) => setEditForm({...editForm, dates: e.target.value})}
                  placeholder="Dates"
                />
                <input
                  value={editForm.status || entry.status}
                  onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                  placeholder="Status"
                />
                <textarea
                  value={editForm.mentorContext || entry.mentorContext}
                  onChange={(e) => setEditForm({...editForm, mentorContext: e.target.value})}
                  placeholder="Mentor Context"
                  rows="4"
                />
                <input
                  value={editForm.awards || entry.awards || ''}
                  onChange={(e) => setEditForm({...editForm, awards: e.target.value})}
                  placeholder="Awards (optional)"
                />
              </div>
              <div className="edit-actions">
                <button type="submit">Save Changes</button>
                <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
              </div>
            </form>
          ) : (
            /* DISPLAY + ADMIN CONTROLS */
            <>
              <MentorshipEntry {...entry} />
              
              <div className="admin-actions">
                <label className="visibility-toggle">
                  <input
                    type="checkbox"
                    checked={entry.isPublic !== false}
                    onChange={() => toggleVisibility(entry._id, entry.isPublic)}
                  />
                  Public View
                </label>
                
                <button onClick={() => {
                  setEditingId(entry._id);
                  setEditForm({
                    name: entry.name,
                    degree: entry.degree,
                    dates: entry.dates,
                    status: entry.status,
                    mentorContext: entry.mentorContext,
                    awards: entry.awards
                  });
                }} className="edit-btn">
                  Edit
                </button>
                
                <button onClick={() => deleteEntry(entry._id)} className="delete-btn">
                  Delete Entry
                </button>
              </div>
            </>
          )}
        </div>
      ))}

      {/* ADD NEW ENTRY FORM */}
      {isAdmin && (
        <div className="add-section">
          <h3>Add New Mentorship Entry</h3>
          <form onSubmit={addEntry}>
            <input name="name" placeholder="Name" required />
            <input name="degree" placeholder="Degree" required />
            <input name="dates" placeholder="Dates" required />
            <input name="status" placeholder="Status" required />
            <textarea name="mentorContext" placeholder="Mentor Context" required rows="4" />
            <input name="awards" placeholder="Awards (optional)" />
            <button type="submit">Add Entry</button>
          </form>
        </div>
      )}
    </section>
  );
}

export default Mentorship;

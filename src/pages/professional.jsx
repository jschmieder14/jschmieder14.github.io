import React, { useState, useEffect } from 'react';
import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { ProfessionalEntry } from "./professionalEntry.jsx";
import { useAuth } from '../contexts/authContext.jsx';
import "../styles/professional.css";

function ProfessionalExperience() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPublicOnly, setShowPublicOnly] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const { user, token } = useAuth();
  const isAdmin = !!user;

  console.log('Professional component - Token:', !!token ? '✅' : '❌');
  console.log('Professional component - User:', user);

  const fetchEntries = async () => {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      
      const res = await fetch('/api/professional');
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
      await fetch(`/api/professional/${id}`, {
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
    if (!confirm('Delete this professional experience?')) return;
    try {
      await fetch(`/api/professional/${id}`, {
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
      organization: entry.organization,
      role: entry.role,
      dateRange: entry.dateRange,
      responsibilities: entry.responsibilities ? entry.responsibilities.map(r => r.text).join('\n') : ''
    });
  };

  // Save edits
  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      const responsibilities = editForm.responsibilities
        ? editForm.responsibilities.split('\n').filter(Boolean).map(text => ({ text }))
        : [];
      
      await fetch(`/api/professional/${editingId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          organization: editForm.organization,
          role: editForm.role,
          dateRange: editForm.dateRange,
          responsibilities
        })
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
    const responsibilities = formData.get('responsibilities')
      ? formData.get('responsibilities').split('\n').filter(Boolean).map(text => ({ text }))
      : [];
    
    const data = {
      organization: formData.get('organization'),
      role: formData.get('role'),
      dateRange: formData.get('dateRange'),
      responsibilities
    };

    try {
      await fetch('/api/professional', {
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
      <h2>Professional Experience {isAdmin && '(Admin Mode)'}</h2>
      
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
                <h4>Professional Experience Details</h4>
                <input
                  value={editForm.organization || entry.organization}
                  onChange={(e) => setEditForm({...editForm, organization: e.target.value})}
                  placeholder="Organization"
                />
                <input
                  value={editForm.role || entry.role}
                  onChange={(e) => setEditForm({...editForm, role: e.target.value})}
                  placeholder="Role"
                />
                <input
                  value={editForm.dateRange || entry.dateRange}
                  onChange={(e) => setEditForm({...editForm, dateRange: e.target.value})}
                  placeholder="Date Range"
                />
                <textarea
                  value={editForm.responsibilities || entry.responsibilities?.map(r => r.text).join('\n')}
                  onChange={(e) => setEditForm({...editForm, responsibilities: e.target.value})}
                  placeholder="Responsibilities (one per line)"
                  rows="6"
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
              <ProfessionalEntry {...entry} />
              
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
                    organization: entry.organization,
                    role: entry.role,
                    dateRange: entry.dateRange,
                    responsibilities: entry.responsibilities ? entry.responsibilities.map(r => r.text).join('\n') : ''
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
          <h3>Add New Professional Experience</h3>
          <form onSubmit={addEntry}>
            <input name="organization" placeholder="Organization" required />
            <input name="role" placeholder="Role" required />
            <input name="dateRange" placeholder="Date Range" required />
            <textarea 
              name="responsibilities" 
              placeholder="Responsibilities (one per line)" 
              required 
              rows="6"
            />
            <button type="submit">Add Entry</button>
          </form>
        </div>
      )}
    </section>
  );
}

export default ProfessionalExperience;

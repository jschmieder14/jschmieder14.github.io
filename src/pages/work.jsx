import React, { useState, useEffect } from 'react';
import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { WorkEntry } from "./workEntry";
import { useAuth } from '../contexts/authContext.jsx';
import "../styles/work.css";

function Work() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPublicOnly, setShowPublicOnly] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [addingGrantId, setAddingGrantId] = useState(null);
  const [newGrant, setNewGrant] = useState({ title: '', organization: '' });
  const { user, token } = useAuth();
  const isAdmin = !!user;

  console.log('Work component - Token:', !!token ? '✅' : '❌');
  console.log('Work component - User:', user);

  const fetchEntries = async () => {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      
      const res = await fetch('/api/work');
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

  // Toggle main entry visibility
  const toggleVisibility = async (id, currentIsPublic) => {
    try {
      await fetch(`/api/work/${id}`, {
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

  // Delete main entry
  const deleteEntry = async (id) => {
    if (!confirm('Delete this work experience?')) return;
    try {
      await fetch(`/api/work/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchEntries();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  // Start editing main entry
  const startEdit = (entry) => {
    setEditingId(entry._id);
    setEditForm({
      employer: entry.employer,
      role: entry.role,
      dateRange: entry.dateRange,
      location: entry.location || '',
      responsibilities: entry.responsibilities ? entry.responsibilities.join('\n') : ''
    });
  };

  // Save main entry edits
  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      const responsibilities = editForm.responsibilities
        ? editForm.responsibilities.split('\n').filter(Boolean)
        : [];
      
      await fetch(`/api/work/${editingId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          employer: editForm.employer,
          role: editForm.role,
          dateRange: editForm.dateRange,
          location: editForm.location,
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

  // Add new main entry
  const addEntry = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const responsibilities = formData.get('responsibilities')
      ? formData.get('responsibilities').split('\n').filter(Boolean)
      : [];
    
    const data = {
      employer: formData.get('employer'),
      role: formData.get('role'),
      dateRange: formData.get('dateRange'),
      location: formData.get('location') || '',
      responsibilities
    };

    try {
      await fetch('/api/work', {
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

  // Add grant to work entry
  const addGrant = async () => {
    try {
      const updatedEntry = await fetch(`/api/work/${addingGrantId}/grants`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newGrant)
      }).then(res => res.json());
      
      setEntries(entries.map(entry => 
        entry._id === addingGrantId ? updatedEntry : entry
      ));
      setAddingGrantId(null);
      setNewGrant({ title: '', organization: '' });
    } catch (err) {
      console.error('Add grant failed:', err);
    }
  };

  // Delete specific grant
  const deleteGrant = async (workId, grantId) => {
    if (!confirm('Delete this grant?')) return;
    try {
      await fetch(`/api/work/${workId}/grants/${grantId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchEntries();
    } catch (err) {
      console.error('Delete grant failed:', err);
    }
  };

  // Toggle individual grant visibility
  const toggleGrantVisibility = async (workId, grantId, currentIsPublic) => {
    try {
      await fetch(`/api/work/${workId}/grants/${grantId}/visibility`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ isPublic: !currentIsPublic })
      });
      fetchEntries();
    } catch (err) {
      console.error('Grant toggle failed:', err);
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
      <h2>Work Experience {isAdmin && '(Admin Mode)'}</h2>
      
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
                <h4>Work Experience Details</h4>
                <input
                  value={editForm.employer || entry.employer}
                  onChange={(e) => setEditForm({...editForm, employer: e.target.value})}
                  placeholder="Employer"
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
                <input
                  value={editForm.location || entry.location || ''}
                  onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                  placeholder="Location (optional)"
                />
                <textarea
                  value={editForm.responsibilities || entry.responsibilities?.join('\n')}
                  onChange={(e) => setEditForm({...editForm, responsibilities: e.target.value})}
                  placeholder="Responsibilities (one per line)"
                  rows="4"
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
              <WorkEntry {...entry} />
              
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
                    employer: entry.employer,
                    role: entry.role,
                    dateRange: entry.dateRange,
                    location: entry.location,
                    responsibilities: entry.responsibilities ? entry.responsibilities.join('\n') : ''
                  });
                }} className="edit-btn">
                  Edit
                </button>
                
                <button 
                  onClick={() => {
                    setAddingGrantId(entry._id);
                    setNewGrant({ title: '', organization: '' });
                  }}
                  className="add-grant-btn"
                >
                  + Add Grant
                </button>
                
                <button onClick={() => deleteEntry(entry._id)} className="delete-btn">
                  Delete Entry
                </button>
              </div>

              {/* ADD GRANT FORM */}
              {addingGrantId === entry._id && (
                <div className="add-grant-form">
                  <h4>Add Grant to {entry.employer}</h4>
                  <div className="grant-form">
                    <input
                      value={newGrant.title}
                      onChange={(e) => setNewGrant({...newGrant, title: e.target.value})}
                      placeholder="Grant Title"
                    />
                    <input
                      value={newGrant.organization}
                      onChange={(e) => setNewGrant({...newGrant, organization: e.target.value})}
                      placeholder="Organization"
                    />
                    <label className="visibility-checkbox">
                      <input
                        type="checkbox"
                        checked={newGrant.isPublic !== false}
                        onChange={(e) => setNewGrant({...newGrant, isPublic: e.target.checked})}
                      />
                      Make Public
                    </label>
                  </div>
                  <div className="grant-actions">
                    <button onClick={addGrant}>Add Grant</button>
                    <button onClick={() => setAddingGrantId(null)}>Cancel</button>
                  </div>
                </div>
              )}

              {/* INDIVIDUAL GRANT CONTROLS */}
              {entry.grants?.map(grant => (
                <div key={grant._id} className="grant-item">
                  <div className="grant-display">
                    <span>{grant.title} ({grant.organization})</span>
                  </div>
                  
                  {isAdmin && (
                    <div className="grant-admin-controls">
                      <label className="grant-visibility-toggle">
                        <input
                          type="checkbox"
                          checked={grant.isPublic !== false}
                          onChange={() => toggleGrantVisibility(entry._id, grant._id, grant.isPublic)}
                        />
                        Public
                      </label>
                      <button 
                        onClick={() => deleteGrant(entry._id, grant._id)}
                        className="delete-grant-btn"
                        title="Delete this grant only"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </>
          )}
        </div>
      ))}

      {/* ADD NEW WORK ENTRY FORM */}
      {isAdmin && (
        <div className="add-section">
          <h3>Add New Work Experience</h3>
          <form onSubmit={addEntry}>
            <input name="employer" placeholder="Employer" required />
            <input name="role" placeholder="Role" required />
            <input name="dateRange" placeholder="Date Range" required />
            <input name="location" placeholder="Location (optional)" />
            <textarea 
              name="responsibilities" 
              placeholder="Responsibilities (one per line)" 
              required 
              rows="4"
            />
            <button type="submit">Add Entry</button>
          </form>
        </div>
      )}
    </section>
  );
}

export default Work;

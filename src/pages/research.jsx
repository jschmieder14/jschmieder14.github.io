import React, { useState, useEffect } from 'react';
import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { useAuth } from '../contexts/authContext.jsx';
import "../styles/research.css";

function Research() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPublicOnly, setShowPublicOnly] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [addingSection, setAddingSection] = useState(null);
  const [newItem, setNewItem] = useState({});
  const { user, token } = useAuth();
  const isAdmin = !!user;

  console.log('Research component - Token:', !!token ? '✅' : '❌');
  console.log('Research component - User:', user);

  const fetchData = async () => {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      
      const res = await fetch('/api/research');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      
      const researchData = await res.json();
      
      const filtered = isAdmin 
        ? (showPublicOnly 
            ? {
                ...researchData,
                experiences: researchData.experiences?.filter(e => e.isPublic !== false) || [],
                publications: researchData.publications?.filter(e => e.isPublic !== false) || [],
                bookChapters: researchData.bookChapters?.filter(e => e.isPublic !== false) || [],
                otherMaterials: researchData.otherMaterials?.filter(e => e.isPublic !== false) || [],
                manuscriptsInPreparation: researchData.manuscriptsInPreparation?.filter(e => e.isPublic !== false) || [],
                abstracts: researchData.abstracts?.filter(e => e.isPublic !== false) || [],
                presentations: researchData.presentations?.filter(e => e.isPublic !== false) || []
              }
            : researchData)
        : {
            ...researchData,
            experiences: researchData.experiences?.filter(e => e.isPublic !== false) || [],
            publications: researchData.publications?.filter(e => e.isPublic !== false) || [],
            bookChapters: researchData.bookChapters?.filter(e => e.isPublic !== false) || [],
            otherMaterials: researchData.otherMaterials?.filter(e => e.isPublic !== false) || [],
            manuscriptsInPreparation: researchData.manuscriptsInPreparation?.filter(e => e.isPublic !== false) || [],
            abstracts: researchData.abstracts?.filter(e => e.isPublic !== false) || [],
            presentations: researchData.presentations?.filter(e => e.isPublic !== false) || []
          };
        
      setData(filtered);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token, showPublicOnly]);

  // Toggle main research visibility
  const toggleMainVisibility = async () => {
    try {
      await fetch('/api/research', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ isPublic: !data?.isPublic })
      });
      fetchData();
    } catch (err) {
      console.error('Main toggle failed:', err);
    }
  };

  // Generic CRUD functions
  const toggleVisibility = async (section, id, currentIsPublic) => {
    try {
      await fetch(`/api/research/${section}/${id}/visibility`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ isPublic: !currentIsPublic })
      });
      fetchData();
    } catch (err) {
      console.error('Toggle failed:', err);
    }
  };

  const deleteItem = async (section, id) => {
    if (!confirm(`Delete this ${section} item?`)) return;
    try {
      await fetch(`/api/research/${section}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const addItem = async (section) => {
    try {
      const updatedData = await fetch(`/api/research/${section}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newItem)
      }).then(res => res.json());
      
      setData(updatedData);
      setAddingSection(null);
      setNewItem({});
    } catch (err) {
      console.error('Add failed:', err);
    }
  };

  const startEdit = (section, item) => {
    setEditingId(item._id);
    setEditForm({ ...item, section });
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`/api/research/${editForm.section}/${editingId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(editForm)
      });
      setEditingId(null);
      setEditForm({});
      fetchData();
    } catch (err) {
      console.error('Update failed:', err);
    }
  };

  const getSectionCount = (section) => data?.[section]?.length || 0;
  const getTotalCount = () => 
    (data?.experiences?.length || 0) + (data?.publications?.length || 0) + 
    (data?.bookChapters?.length || 0) + (data?.otherMaterials?.length || 0) +
    (data?.manuscriptsInPreparation?.length || 0) + (data?.abstracts?.length || 0) +
    (data?.presentations?.length || 0);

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

  const sections = [
    { key: 'experiences', label: 'Research Experiences', singular: 'Experience', fields: ['institution', 'role', 'dateRange', 'location', 'mentor', 'study', 'activities'] },
    { key: 'publications', label: 'Publications', singular: 'Publication', fields: ['institution', 'dateRange', 'items'] },
    { key: 'bookChapters', label: 'Book Chapters', singular: 'Book Chapter', fields: ['institution', 'dateRange', 'items'] },
    { key: 'otherMaterials', label: 'Other Materials', singular: 'Other Material', fields: ['institution', 'dateRange', 'items'] },
    { key: 'manuscriptsInPreparation', label: 'Manuscripts in Preparation', singular: 'Manuscript', fields: ['institution', 'dateRange', 'items'] },
    { key: 'abstracts', label: 'Abstracts', singular: 'Abstract', fields: ['institution', 'dateRange', 'items'] },
    { key: 'presentations', label: 'Presentations', singular: 'Presentation', fields: ['event', 'title', 'institution', 'dateRange'] }
  ];

  return (
    <section>
      <h2>Research {isAdmin && '(Admin Mode)'}</h2>
      
      {isAdmin && (
        <div className="admin-controls">
          <label>
            <input 
              type="checkbox" 
              checked={showPublicOnly} 
              onChange={(e) => setShowPublicOnly(e.target.checked)}
            />
            Show Public Only ({getTotalCount()} total)
          </label>
          <label className="main-visibility-toggle">
            <input
              type="checkbox"
              checked={data?.isPublic !== false}
              onChange={toggleMainVisibility}
            />
            Main Section Public
          </label>
        </div>
      )}

      {/* Render each section with exact Teaching structure */}
      {sections.map(({ key, label, singular, fields }) => (
        data?.[key]?.map(item => (
          <div key={`${key}-${item._id}`} className="entry-admin-wrapper">
            {editingId === item._id ? (
              /* FULL ENTRY EDIT FORM */
              <form onSubmit={saveEdit} className="full-edit-form">
                <div className="edit-section">
                  <h4>{label} Details</h4>
                  {fields.map(field => (
                    field === 'activities' || field === 'items' || field === 'study' ? (
                      <textarea
                        key={field}
                        value={editForm[field] || item[field]?.join('\n') || ''}
                        onChange={(e) => setEditForm({...editForm, [field]: e.target.value})}
                        placeholder={`${field.charAt(0).toUpperCase() + field.slice(1)} (one per line)`}
                        rows="4"
                      />
                    ) : (
                      <input
                        key={field}
                        value={editForm[field] || item[field] || ''}
                        onChange={(e) => setEditForm({...editForm, [field]: e.target.value})}
                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                      />
                    )
                  ))}
                </div>
                <div className="edit-actions">
                  <button type="submit">Save Changes</button>
                  <button type="button" onClick={() => {setEditingId(null); setEditForm({});}}>Cancel</button>
                </div>
              </form>
            ) : (
              /* DISPLAY + ADMIN CONTROLS */
              <>
                <div className="research-item-display">
                  <h4>{label}: {item[fields[0]] || item.title || item.event}</h4>
                  <p>{item[fields[1]]}</p>
                  {item[fields[2]] && <p>{Array.isArray(item[fields[2]]) ? item[fields[2]].join(', ') : item[fields[2]]}</p>}
                </div>
                
                <div className="admin-actions">
                  <label className="visibility-toggle">
                    <input
                      type="checkbox"
                      checked={item.isPublic !== false}
                      onChange={() => toggleVisibility(key, item._id, item.isPublic)}
                    />
                    Public View
                  </label>
                  
                  <button 
                    onClick={() => startEdit(key, item)}
                    className="edit-btn"
                  >
                    Edit
                  </button>
                  
                  <button 
                    onClick={() => setAddingSection(key)}
                    className="add-item-btn"
                  >
                    + Add {singular}
                  </button>
                  
                  <button 
                    onClick={() => deleteItem(key, item._id)}
                    className="delete-btn"
                  >
                    Delete {singular}
                  </button>
                </div>

                {/* ADD NEW ITEM FORM */}
                {addingSection === key && (
                  <div className="add-item-form">
                    <h4>Add New {singular}</h4>
                    <div className="item-form">
                      {fields.map(field => (
                        field === 'activities' || field === 'items' || field === 'study' ? (
                          <textarea
                            key={field}
                            value={newItem[field]?.join('\n') || ''}
                            onChange={(e) => setNewItem({
                              ...newItem,
                              [field]: e.target.value.split('\n').filter(Boolean)
                            })}
                            placeholder={`${field.charAt(0).toUpperCase() + field.slice(1)} (one per line)`}
                          />
                        ) : (
                          <input
                            key={field}
                            value={newItem[field] || ''}
                            onChange={(e) => setNewItem({...newItem, [field]: e.target.value})}
                            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                          />
                        )
                      ))}
                      <label className="visibility-checkbox">
                        <input
                          type="checkbox"
                          checked={newItem.isPublic !== false}
                          onChange={(e) => setNewItem({...newItem, isPublic: e.target.checked})}
                        />
                        Make Public
                      </label>
                    </div>
                    <div className="item-actions">
                      <button onClick={() => addItem(key)}>Add {singular}</button>
                      <button onClick={() => setAddingSection(null)}>Cancel</button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        ))
      ))}

      {/* ADD NEW ITEM FORM */}
      {isAdmin && (
        <div className="add-section">
          <h3>Add New Items</h3>
          {sections.map(({ key, label, singular }) => (
            <button 
              key={key}
              onClick={() => {
                setAddingSection(key);
                setNewItem({ isPublic: true });
              }}
              className="add-section-btn"
            >
              + Add {singular}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default Research;

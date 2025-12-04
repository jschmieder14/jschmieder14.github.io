import React, { useState, useEffect } from 'react';
import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import { TeachingEntry } from "./teachingEntry";
// import { teachingData } from "./teachingData";
import { useAuth } from '../contexts/authContext.jsx';
import "../styles/teaching.css";

function Teaching() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPublicOnly, setShowPublicOnly] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [addingCourseId, setAddingCourseId] = useState(null);
  const [newCourse, setNewCourse] = useState({title: '', role: '', dateRange: '', responsibilities: [], isPublic: true });
  const { user, token } = useAuth();
  const isAdmin = !!user;

  console.log('Teaching component - Token:', !!token ? '✅' : '❌');
  console.log('Teaching component - User:', user);

  const fetchEntries = async () => {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      
      const res = await fetch('/api/teaching');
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
      await fetch(`/api/teaching/${id}`, {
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
    if (!confirm('Delete this teaching experience?')) return;
    try {
      await fetch(`/api/teaching/${id}`, {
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
      institution: entry.institution,
      dateRange: entry.dateRange,
      courses: entry.courses || []
    });
  };

  // Save edits
  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`/api/teaching/${editingId}`, {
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
      institution: formData.get('institution'),
      dateRange: formData.get('dateRange'),
      courses: formData.get('courses') ? JSON.parse(formData.get('courses')) : []
    };

    try {
      await fetch('/api/teaching', {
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

    // Add course to existing institution
  const addCourse = async () => {
    try {
      const updatedEntry = await fetch(`/api/teaching/${addingCourseId}/courses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newCourse)
      }).then(res => res.json());
      
      setEntries(entries.map(entry => 
        entry._id === addingCourseId ? updatedEntry : entry
      ));
      setAddingCourseId(null);
      setNewCourse({ title: '', role: '', dateRange: '', responsibilities: [] });
    } catch (err) {
      console.error('Add course failed:', err);
    }
  };

  // Delete specific course
  const deleteCourse = async (teachingId, courseId) => {
    if (!confirm('Delete this course?')) return;
    try {
      await fetch(`/api/teaching/${teachingId}/courses/${courseId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchEntries();
    } catch (err) {
      console.error('Delete course failed:', err);
    }
  };

    // Toggle individual course visibility
  const toggleCourseVisibility = async (teachingId, courseId, currentIsPublic) => {
    try {
      await fetch(`/api/teaching/${teachingId}/courses/${courseId}/visibility`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ isPublic: !currentIsPublic })
      });
      fetchEntries(); // Refresh data
    } catch (err) {
      console.error('Course toggle failed:', err);
    }
  };

  // Update course field in edit form
  const updateCourseField = (courseIndex, field, value) => {
    setEditForm(prev => {
      const courses = [...(prev.courses || [])];
      courses[courseIndex] = { ...(courses[courseIndex] || {}), [field]: value };
      return { ...prev, courses };
    });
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
      <h2>Teaching Experience {isAdmin && '(Admin Mode)'}</h2>
      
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
                <h4>Institution Details</h4>
                <input
                  value={editForm.institution || entry.institution}
                  onChange={(e) => setEditForm({...editForm, institution: e.target.value})}
                  placeholder="Institution"
                />
                <input
                  value={editForm.dateRange || entry.dateRange}
                  onChange={(e) => setEditForm({...editForm, dateRange: e.target.value})}
                  placeholder="Date Range"
                />
              </div>

              <div className="courses-section">
                <h4>Courses ({entry.courses?.length || 0})</h4>
                {entry.courses?.map((course, index) => (
                  <div key={course._id || index} className="course-edit">
                    <input
                      value={editForm[`course_${course._id || index}_title`] || course.title}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        [`course_${course._id || index}_title`]: e.target.value
                      })}
                      placeholder="Course Title"
                    />
                    <input
                      value={editForm[`course_${course._id || index}_role`] || course.role}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        [`course_${course._id || index}_role`]: e.target.value
                      })}
                      placeholder="Role"
                    />
                    <textarea
                      value={editForm[`course_${course._id || index}_responsibilities`] || course.responsibilities?.join('\n')}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        [`course_${course._id || index}_responsibilities`]: e.target.value
                      })}
                      placeholder="Responsibilities (one per line)"
                    />
                  </div>
                ))}
              </div>

              <div className="edit-actions">
                <button type="submit">Save All Changes</button>
                <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
              </div>
            </form>
          ) : (
            /* DISPLAY + INDIVIDUAL COURSE CONTROLS */
            <>
              <TeachingEntry {...entry} />
              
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
                    institution: entry.institution,
                    dateRange: entry.dateRange,
                    courses: entry.courses
                  });
                }} className="edit-btn">
                  Edit All
                </button>
                
                <button 
                  onClick={() => {
                    setAddingCourseId(entry._id);
                    setNewCourse({ title: '', role: '', dateRange: '', responsibilities: [] });
                  }}
                  className="add-course-btn"
                >
                  + Add Course
                </button>
                
                <button onClick={() => deleteEntry(entry._id)} className="delete-btn">
                  Delete Institution
                </button>
              </div>

              {/* ADD COURSE FORM */}
              {addingCourseId === entry._id && (
                <div className="add-course-form">
                  <h4>Add Course to {entry.institution}</h4>
                  <div className="course-form">
                    <input
                      value={newCourse.title}
                      onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                      placeholder="Course Title"
                    />
                    <input
                      value={newCourse.role}
                      onChange={(e) => setNewCourse({...newCourse, role: e.target.value})}
                      placeholder="Role (TA, Instructor, etc.)"
                    />
                    <input
                      value={newCourse.dateRange}
                      onChange={(e) => setNewCourse({...newCourse, dateRange: e.target.value})}
                      placeholder="Course Date Range"
                    />
                    <textarea
                      value={newCourse.responsibilities.join('\n')}
                      onChange={(e) => setNewCourse({
                        ...newCourse,
                        responsibilities: e.target.value.split('\n').filter(Boolean)
                      })}
                      placeholder="Responsibilities (one per line)"
                    />
                    {/* ADD COURSE VISIBILITY CHECKBOX */}
                    <label className="visibility-checkbox">
                      <input
                        type="checkbox"
                        checked={newCourse.isPublic !== false}
                        onChange={(e) => setNewCourse({...newCourse, isPublic: e.target.checked})}
                      />
                      Make Public
                    </label>
                  </div>
                  <div className="course-actions">
                    <button onClick={addCourse}>Add Course</button>
                    <button onClick={() => setAddingCourseId(null)}>Cancel</button>
                  </div>
                </div>
              )}

              {/* INDIVIDUAL COURSE DELETE BUTTONS */}
              {entry.courses?.map(course => (
                <div key={course._id} className="course-item">
                  <div className="course-display">
                    <span>{course.title} ({course.role})</span>
                  </div>
                  
                  {isAdmin && (
                    <div className="course-admin-controls">
                      <label className="course-visibility-toggle">
                        <input
                          type="checkbox"
                          checked={course.isPublic !== false}
                          onChange={() => toggleCourseVisibility(entry._id, course._id, course.isPublic)}
                        />
                        Public
                      </label>
                      <button 
                        onClick={() => deleteCourse(entry._id, course._id)}
                        className="delete-course-btn"
                        title="Delete this course only"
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

      {/* ADD NEW INSTITUTION FORM */}
      {isAdmin && (
        <div className="add-section">
          <h3>Add New Teaching Institution</h3>
          <form onSubmit={addEntry}>
            <input name="institution" placeholder="Institution Name" required />
            <input name="dateRange" placeholder="Date Range" required />
            <button type="submit">Add Institution</button>
          </form>
        </div>
      )}
    </section>
  );
}

export default Teaching;
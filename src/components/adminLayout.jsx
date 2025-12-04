import { useAuth } from '../contexts/authContext.jsx';

export function AdminLayout({ children, onToggleVisibility, entries }) {
  const { user, logout } = useAuth();

  if (!user) return children;

  return (
    <div className="admin-mode">
      <div className="admin-header">
        <span>Admin Logged In - {user.name}</span>
        <button onClick={logout} className="logout-btn">Logout</button>
      </div>
      <div className="admin-actions">
        <button className="add-btn">+ Add New</button>
      </div>
      <div className="entries-grid">
        {children}
        {user && (
          <div className="admin-controls">
            <label>
              <input type="checkbox" checked={entries.length > 0} onChange={onToggleVisibility} />
              Show to Public
            </label>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import './UserManagement.css';
import { getUsers } from '../../services/api';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  // Add/Edit states
  const [nameInput, setNameInput] = useState('');
  const [roleInput, setRoleInput] = useState('customer');
  const [editingUserId, setEditingUserId] = useState(null);
  const [editRoleInput, setEditRoleInput] = useState('customer');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const data = await getUsers();
        // Create local copy to mutate for demo
        setUsers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    const newUser = {
      id: Date.now(),
      name: nameInput.trim(),
      role: roleInput,
    };
    setUsers([...users, newUser]);
    setNameInput('');
    setRoleInput('customer');
  };

  const handleUpdateRole = (id, newRole) => {
    setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u));
    setEditingUserId(null);
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  // Filtered list
  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase());
    const matchesRole = filterRole === 'all' || u.role === filterRole;
    return matchesSearch && matchesRole;
  });

  // Calculate statistics
  const totalUsers = users.length;
  const adminCount = users.filter(u => ['superadmin', 'admin'].includes(u.role)).length;
  const agentCount = users.filter(u => u.role === 'agent').length;
  const customerCount = users.filter(u => u.role === 'customer').length;

  return (
    <section className="admin-page user-management">
      <div className="admin-header">
        <div>
          <h1 className="admin-title">User Management</h1>
          <p className="admin-subtitle">Administrate roles, security access levels, and credentials.</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="users-stats">
        <div className="stat-box">
          <span className="stat-box__num">{totalUsers}</span>
          <span className="stat-box__label">Total Users</span>
        </div>
        <div className="stat-box">
          <span className="stat-box__num">{adminCount}</span>
          <span className="stat-box__label">Administrators</span>
        </div>
        <div className="stat-box">
          <span className="stat-box__num">{agentCount}</span>
          <span className="stat-box__label">Support Agents</span>
        </div>
        <div className="stat-box">
          <span className="stat-box__num">{customerCount}</span>
          <span className="stat-box__label">Customers</span>
        </div>
      </div>

      <div className="user-management__content">
        {/* Left pane: User grid/table */}
        <div className="user-management__main">
          {/* Controls */}
          <div className="list-controls">
            <input
              type="text"
              placeholder="Search users..."
              className="control-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="control-filter"
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
            >
              <option value="all">All Roles</option>
              <option value="superadmin">Super Admin</option>
              <option value="admin">Admin</option>
              <option value="agent">Agent</option>
              <option value="customer">Customer</option>
            </select>
          </div>

          {loading ? (
            <div className="loading">Loading users database...</div>
          ) : (
            <div className="users-table-wrapper">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Full Name</th>
                    <th>Access Level</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id}>
                      <td data-label="User ID">#{u.id}</td>
                      <td data-label="Full Name" className="user-name-cell">{u.name}</td>
                      <td data-label="Access Level">
                        {editingUserId === u.id ? (
                          <select
                            className="role-edit-select"
                            value={editRoleInput}
                            onChange={(e) => setEditRoleInput(e.target.value)}
                          >
                            <option value="superadmin">Super Admin</option>
                            <option value="admin">Admin</option>
                            <option value="agent">Agent</option>
                            <option value="customer">Customer</option>
                          </select>
                        ) : (
                          <span className={`user-role-tag role--${u.role}`}>
                            {u.role.toUpperCase()}
                          </span>
                        )}
                      </td>
                      <td data-label="Actions">
                        <div className="action-buttons">
                          {editingUserId === u.id ? (
                            <>
                              <button
                                className="action-btn save-btn"
                                onClick={() => handleUpdateRole(u.id, editRoleInput)}
                              >
                                ✔ Save
                              </button>
                              <button
                                className="action-btn cancel-btn"
                                onClick={() => setEditingUserId(null)}
                              >
                                ✖ Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                className="action-btn edit-btn"
                                onClick={() => {
                                  setEditingUserId(u.id);
                                  setEditRoleInput(u.role);
                                }}
                              >
                                ✏ Edit
                              </button>
                              <button
                                className="action-btn delete-btn"
                                onClick={() => handleDeleteUser(u.id)}
                              >
                                🗑 Delete
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan="4" className="no-data">No matching users found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right pane: Add new user */}
        <div className="user-management__sidebar">
          <div className="add-user-card">
            <h2>Add New User</h2>
            <form onSubmit={handleAddUser}>
              <div className="form-group">
                <label htmlFor="user-name">Full Name</label>
                <input
                  id="user-name"
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="user-role">Access Role</label>
                <select
                  id="user-role"
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value)}
                >
                  <option value="superadmin">Super Admin</option>
                  <option value="admin">Admin Manager</option>
                  <option value="agent">Support Agent</option>
                  <option value="customer">Customer</option>
                </select>
              </div>
              <button type="submit" className="submit-user-btn">
                Create Account
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserManagement;


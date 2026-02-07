import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { authAPI } from '../services/api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [allUsers, setAllUsers] = useState([]);
  const [showUsersModal, setShowUsersModal] = useState(false);
  const [showAdminsModal, setShowAdminsModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'users' or 'admins'
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeSessions, setActiveSessions] = useState(1); // Current logged in admin

  const regularUsers = allUsers.filter(u => u.role === 'user');
  const adminUsers = allUsers.filter(u => u.role === 'admin');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await authAPI.getAllUsers();
      setAllUsers(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleShowUsers = () => {
    setModalType('users');
    setShowUsersModal(true);
  };

  const handleShowAdmins = () => {
    setModalType('admins');
    setShowAdminsModal(true);
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      await authAPI.deleteUser(userId);
      setAllUsers(allUsers.filter(u => u._id !== userId));
      setSelectedUser(null);
      alert('User deleted successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete user');
    }
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const closeModal = () => {
    setShowUsersModal(false);
    setShowAdminsModal(false);
    setSelectedUser(null);
    setModalType('');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Admin Dashboard</h1>
        
        <div style={styles.adminBadge}>
          🔐 ADMIN ACCESS
        </div>
        
        <div style={styles.userInfo}>
          <h2>Welcome, Admin {user?.name}!</h2>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Role:</strong> {user?.role}</p>
          <p><strong>Account Created:</strong> {new Date(user?.createdAt).toLocaleDateString()}</p>
        </div>
        
        <div style={styles.features}>
          <h3>Admin Privileges</h3>
          <ul>
            <li>Manage all users</li>
            <li>View system analytics</li>
            <li>Access administrative tools</li>
            <li>Configure system settings</li>
            <li>Monitor user activity</li>
            <li>Generate reports</li>
          </ul>
        </div>
        
        <div style={styles.stats}>
          <div 
            style={styles.statCard} 
            onClick={handleShowUsers}
            role="button"
            tabIndex={0}
          >
            <h4>Total Users</h4>
            <p style={styles.statNumber}>{regularUsers.length}</p>
            <p style={styles.clickHint}>Click to manage users</p>
          </div>
          
          <div 
            style={styles.statCard}
            onClick={handleShowAdmins}
            role="button"
            tabIndex={0}
          >
            <h4>Total Admins</h4>
            <p style={styles.statNumber}>{adminUsers.length}</p>
            <p style={styles.clickHint}>Click to view admins</p>
          </div>
          
          <div style={{...styles.statCard, cursor: 'default'}}>
            <h4>Active Sessions</h4>
            <p style={styles.statNumber}>{activeSessions}</p>
            <p style={styles.clickHint}>Currently logged in</p>
          </div>
        </div>

        {error && <div style={styles.error}>{error}</div>}
        
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </div>

      {/* Users Modal */}
      {showUsersModal && (
        <div style={styles.modalOverlay} onClick={closeModal}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2>All Users ({regularUsers.length})</h2>
              <button 
                style={styles.closeButton}
                onClick={closeModal}
              >
                ✕
              </button>
            </div>
            
            <div style={styles.modalBody}>
              {selectedUser ? (
                <div style={styles.detailView}>
                  <button 
                    style={styles.backButton}
                    onClick={() => setSelectedUser(null)}
                  >
                    ← Back to List
                  </button>
                  
                  <div style={styles.detailCard}>
                    <h2 style={styles.detailTitle}>{selectedUser.name}</h2>
                    <div style={styles.detailContent}>
                      <p><strong>Email:</strong> {selectedUser.email}</p>
                      <p><strong>Role:</strong> <span style={styles.roleBadge}>{selectedUser.role.toUpperCase()}</span></p>
                      <p><strong>User ID:</strong> {selectedUser._id}</p>
                      <p><strong>Created:</strong> {new Date(selectedUser.createdAt).toLocaleString()}</p>
                      <p><strong>Last Updated:</strong> {new Date(selectedUser.updatedAt).toLocaleString()}</p>
                    </div>
                    
                    <div style={styles.actionButtons}>
                      <button 
                        style={styles.deleteButton}
                        onClick={() => handleDeleteUser(selectedUser._id)}
                      >
                        🗑️ Delete User
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={styles.usersContainer}>
                  {loading ? (
                    <p style={styles.loadingText}>Loading users...</p>
                  ) : regularUsers.length === 0 ? (
                    <p style={styles.emptyText}>No users found</p>
                  ) : (
                    regularUsers.map((u) => (
                      <div key={u._id} style={styles.userCard}>
                        <div style={styles.userHeader}>
                          <h3 style={styles.userName}>{u.name}</h3>
                          <span style={{...styles.roleBadge, backgroundColor: '#17a2b8'}}>
                            {u.role.toUpperCase()}
                          </span>
                        </div>
                        <div style={styles.userDetails}>
                          <p><strong>Email:</strong> {u.email}</p>
                          <p><strong>Created:</strong> {new Date(u.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div style={styles.userActions}>
                          <button 
                            style={styles.viewButton}
                            onClick={() => handleViewUser(u)}
                          >
                            👁️ View
                          </button>
                          <button 
                            style={styles.deleteButtonSmall}
                            onClick={() => handleDeleteUser(u._id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admins Modal */}
      {showAdminsModal && (
        <div style={styles.modalOverlay} onClick={closeModal}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2>All Admins ({adminUsers.length})</h2>
              <button 
                style={styles.closeButton}
                onClick={closeModal}
              >
                ✕
              </button>
            </div>
            
            <div style={styles.modalBody}>
              {selectedUser ? (
                <div style={styles.detailView}>
                  <button 
                    style={styles.backButton}
                    onClick={() => setSelectedUser(null)}
                  >
                    ← Back to List
                  </button>
                  
                  <div style={styles.detailCard}>
                    <h2 style={styles.detailTitle}>{selectedUser.name}</h2>
                    <div style={styles.detailContent}>
                      <p><strong>Email:</strong> {selectedUser.email}</p>
                      <p><strong>Role:</strong> <span style={{...styles.roleBadge, backgroundColor: '#ffc107'}}>{selectedUser.role.toUpperCase()}</span></p>
                      <p><strong>Admin ID:</strong> {selectedUser._id}</p>
                      <p><strong>Created:</strong> {new Date(selectedUser.createdAt).toLocaleString()}</p>
                      <p><strong>Last Updated:</strong> {new Date(selectedUser.updatedAt).toLocaleString()}</p>
                    </div>
                    
                    <div style={styles.infoBox}>
                      <p>⚠️ Admin accounts cannot be deleted from this interface for security reasons.</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={styles.usersContainer}>
                  {loading ? (
                    <p style={styles.loadingText}>Loading admins...</p>
                  ) : adminUsers.length === 0 ? (
                    <p style={styles.emptyText}>No admins found</p>
                  ) : (
                    adminUsers.map((u) => (
                      <div key={u._id} style={styles.userCard}>
                        <div style={styles.userHeader}>
                          <h3 style={styles.userName}>{u.name}</h3>
                          <span style={{...styles.roleBadge, backgroundColor: '#ffc107'}}>
                            {u.role.toUpperCase()}
                          </span>
                        </div>
                        <div style={styles.userDetails}>
                          <p><strong>Email:</strong> {u.email}</p>
                          <p><strong>Created:</strong> {new Date(u.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div style={styles.userActions}>
                          <button 
                            style={styles.viewButton}
                            onClick={() => handleViewUser(u)}
                          >
                            👁️ View Details
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: '1rem',
  },
  card: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '700px',
  },
  title: {
    textAlign: 'center',
    color: '#dc3545',
    marginBottom: '1rem',
  },
  adminBadge: {
    textAlign: 'center',
    backgroundColor: '#ffc107',
    color: '#000',
    padding: '0.5rem',
    borderRadius: '4px',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
  },
  userInfo: {
    backgroundColor: '#f8f9fa',
    padding: '1.5rem',
    borderRadius: '4px',
    marginBottom: '1.5rem',
  },
  features: {
    marginBottom: '1.5rem',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  statCard: {
    backgroundColor: '#e9ecef',
    padding: '1rem',
    borderRadius: '4px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  clickHint: {
    fontSize: '0.75rem',
    color: '#6c757d',
    marginTop: '0.5rem',
  },
  statNumber: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#007bff',
    margin: 0,
  },
  error: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '0.75rem',
    borderRadius: '4px',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  logoutButton: {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  // Modal styles
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '1rem',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: '8px',
    width: '100%',
    maxWidth: '900px',
    maxHeight: '80vh',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem',
    borderBottom: '1px solid #dee2e6',
  },
  closeButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#6c757d',
    padding: '0.25rem 0.5rem',
  },
  modalBody: {
    flex: 1,
    overflowY: 'auto',
  },
  usersContainer: {
    padding: '1.5rem',
  },
  loadingText: {
    textAlign: 'center',
    color: '#6c757d',
    padding: '2rem',
  },
  emptyText: {
    textAlign: 'center',
    color: '#6c757d',
    padding: '2rem',
  },
  userCard: {
    backgroundColor: '#f8f9fa',
    padding: '1.25rem',
    borderRadius: '6px',
    marginBottom: '1rem',
    border: '1px solid #dee2e6',
  },
  userHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.75rem',
  },
  userName: {
    margin: 0,
    color: '#212529',
    fontSize: '1.25rem',
  },
  roleBadge: {
    padding: '0.25rem 0.75rem',
    borderRadius: '12px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    color: '#000',
  },
  userDetails: {
    fontSize: '0.9rem',
    color: '#495057',
    lineHeight: '1.8',
    marginBottom: '0.75rem',
  },
  userActions: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: '1rem',
  },
  viewButton: {
    flex: 1,
    padding: '0.5rem 1rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem',
    cursor: 'pointer',
    fontWeight: '500',
  },
  deleteButtonSmall: {
    flex: 1,
    padding: '0.5rem 1rem',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem',
    cursor: 'pointer',
    fontWeight: '500',
  },
  // Detail view styles
  detailView: {
    padding: '1.5rem',
  },
  backButton: {
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '1rem',
    fontSize: '0.9rem',
  },
  detailCard: {
    backgroundColor: '#f8f9fa',
    padding: '2rem',
    borderRadius: '8px',
    border: '1px solid #dee2e6',
  },
  detailTitle: {
    color: '#212529',
    marginBottom: '1.5rem',
    paddingBottom: '1rem',
    borderBottom: '2px solid #007bff',
  },
  detailContent: {
    fontSize: '1rem',
    color: '#495057',
    lineHeight: '2',
    marginBottom: '1.5rem',
  },
  actionButtons: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1.5rem',
  },
  deleteButton: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: '#fff3cd',
    border: '1px solid #ffc107',
    padding: '1rem',
    borderRadius: '4px',
    marginTop: '1.5rem',
    color: '#856404',
  },
};

export default AdminDashboard;
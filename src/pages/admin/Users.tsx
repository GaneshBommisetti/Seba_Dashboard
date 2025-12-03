import { useMemo, useState } from 'react';
import { DataTable } from '../../components/DataTable';
import { Drawer } from '../../components/Drawer';
import { Search, X, PlusSquare, Edit2, Save, Trash2 } from 'lucide-react';
import { mockUsers } from '../../data/mockData';
import { User, UserRole } from '../../types';

export function Users() {
  const [selected, setSelected] = useState<User | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [users, setUsers] = useState<User[]>(mockUsers);

  const [createOpen, setCreateOpen] = useState(false);
  const [newUser, setNewUser] = useState<{ name: string; email: string; role: UserRole | ''; permissions: string[] }>({ name: '', email: '', role: '', permissions: [] });

  const filtered = useMemo(() => {
    const t = searchTerm.trim().toLowerCase();
    if (!t) return users;
    return users.filter(u => (
      u.name?.toLowerCase().includes(t) ||
      u.email?.toLowerCase().includes(t) ||
      u.role?.toLowerCase().includes(t)
    ));
  }, [searchTerm, users]);

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    {
      key: 'role',
      header: 'Role',
      render: (val: string) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 uppercase">
          {val}
        </span>
      )
    },
    {
      key: 'permissions',
      header: 'Permissions',
      render: (val: string[]) => val?.join(', ') || 'None'
    },
  ];

  const handleEdit = () => {
    setEditMode(true);
    setEditData({ ...selected } as User);
  };

  const handleSaveEdit = () => {
    if (editData) {
      setUsers(prev => prev.map(u => u.id === editData.id ? editData : u));
      setSelected(editData);
      setEditMode(false);
      setEditData(null);
    }
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditData(null);
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== userId));
      setSelected(null);
    }
  };

  return (
    <div className="p-0 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Platform Users</h1>
        <p className="text-slate-600">Manage admin users and permissions</p>
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <div className="flex items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name, email, or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="ml-3 flex items-center gap-2">
              <button
                onClick={() => setCreateOpen(true)}
                className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <PlusSquare className="w-4 h-4" />
                <span className="text-sm font-medium">Add User</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-full overflow-x-auto data-table-scroll" style={{ WebkitOverflowScrolling: 'touch', marginBottom: 0, paddingBottom: 0 }}>
        <DataTable columns={columns} data={filtered} onRowClick={(r) => setSelected(r)} />
      </div>

      {/* Create User Right-Side Panel */}
      {createOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setCreateOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg z-50 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">Add New User</h2>
              <button onClick={() => setCreateOpen(false)} className="p-1 rounded hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Body - Scrollable */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-600">Name</label>
                  <input className="w-full px-3 py-2 border rounded mt-2" value={newUser.name || ''} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} placeholder="Enter name" />
                </div>

                <div>
                  <label className="block text-sm text-slate-600">Email</label>
                  <input className="w-full px-3 py-2 border rounded mt-2" type="email" value={newUser.email || ''} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} placeholder="Enter email" />
                </div>

                <div>
                  <label className="block text-sm text-slate-600">Role</label>
                  <select className="w-full px-3 py-2 border rounded mt-2" value={newUser.role || ''} onChange={(e) => setNewUser({ ...newUser, role: (e.target.value as UserRole | '') })}>
                    <option value="">Select Role</option>
                    <option>Admin</option>
                    <option>Vendor</option>
                    <option>Customer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600">Permissions</label>
                  <div className="space-y-2 mt-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" onChange={(e) => {
                        const perms = newUser.permissions || [];
                        if (e.target.checked) {
                          setNewUser({ ...newUser, permissions: [...perms, 'View Reports'] });
                        } else {
                          setNewUser({ ...newUser, permissions: perms.filter(p => p !== 'View Reports') });
                        }
                      }} />
                      <span className="text-sm text-slate-600">View Reports</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" onChange={(e) => {
                        const perms = newUser.permissions || [];
                        if (e.target.checked) {
                          setNewUser({ ...newUser, permissions: [...perms, 'Manage Users'] });
                        } else {
                          setNewUser({ ...newUser, permissions: perms.filter(p => p !== 'Manage Users') });
                        }
                      }} />
                      <span className="text-sm text-slate-600">Manage Users</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" onChange={(e) => {
                        const perms = newUser.permissions || [];
                        if (e.target.checked) {
                          setNewUser({ ...newUser, permissions: [...perms, 'Manage Subscriptions'] });
                        } else {
                          setNewUser({ ...newUser, permissions: perms.filter(p => p !== 'Manage Subscriptions') });
                        }
                      }} />
                      <span className="text-sm text-slate-600">Manage Subscriptions</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 p-6 flex justify-end gap-3">
              <button className="px-4 py-2 border rounded hover:bg-slate-50" onClick={() => setCreateOpen(false)}>Cancel</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={() => {
                const id = `user_${Date.now()}`;
                const entry: User = {
                  id,
                  name: (newUser.name || 'New User') as string,
                  email: (newUser.email || '') as string,
                  role: (newUser.role || 'admin') as UserRole,
                  permissions: (newUser.permissions || []) as string[],
                };
                setUsers(prev => [entry, ...prev]);
                setCreateOpen(false);
                setNewUser({ name: '', email: '', role: '', permissions: [] });
                setSelected(entry);
              }}>Create</button>
            </div>
          </div>
        </>
      )}

      <Drawer isOpen={selected !== null} onClose={() => { setSelected(null); setEditMode(false); setEditData(null); }} title={editMode ? "Edit User" : "User Details"}>
        {selected && (
          <div className="space-y-6">
            {/* Header with Edit/Save Buttons */}
            <div className="flex items-center justify-between">
              <div className={editMode ? "hidden" : "block"}>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">{selected.name}</h3>
                <div className="text-sm text-slate-600">{selected.email}</div>
              </div>
              <div className="flex gap-2">
                {!editMode ? (
                  <>
                    <button onClick={handleEdit} className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button onClick={() => handleDeleteUser(selected.id)} className="flex items-center gap-2 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={handleSaveEdit} className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                      <Save className="w-4 h-4" />
                      Save
                    </button>
                    <button onClick={handleCancelEdit} className="px-3 py-2 bg-slate-200 text-slate-700 rounded hover:bg-slate-300">
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Edit Form or View */}
            {editMode && editData ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-2">Name</label>
                  <input className="w-full px-3 py-2 border rounded" value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} />
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">Email</label>
                  <input className="w-full px-3 py-2 border rounded" type="email" value={editData.email} onChange={(e) => setEditData({ ...editData, email: e.target.value })} />
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">Role</label>
                  <select className="w-full px-3 py-2 border rounded" value={editData.role} onChange={(e) => setEditData({ ...editData, role: e.target.value as UserRole })}>
                    <option value="">Select Role</option>
                    <option>Admin</option>
                    <option>Vendor</option>
                    <option>Customer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">Permissions</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={(editData.permissions || []).includes('View Reports')} onChange={(e) => {
                        const perms = editData.permissions || [];
                        if (e.target.checked) {
                          setEditData({ ...editData, permissions: [...perms, 'View Reports'] });
                        } else {
                          setEditData({ ...editData, permissions: perms.filter(p => p !== 'View Reports') });
                        }
                      }} />
                      <span className="text-sm text-slate-600">View Reports</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={(editData.permissions || []).includes('Manage Users')} onChange={(e) => {
                        const perms = editData.permissions || [];
                        if (e.target.checked) {
                          setEditData({ ...editData, permissions: [...perms, 'Manage Users'] });
                        } else {
                          setEditData({ ...editData, permissions: perms.filter(p => p !== 'Manage Users') });
                        }
                      }} />
                      <span className="text-sm text-slate-600">Manage Users</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={(editData.permissions || []).includes('Manage Subscriptions')} onChange={(e) => {
                        const perms = editData.permissions || [];
                        if (e.target.checked) {
                          setEditData({ ...editData, permissions: [...perms, 'Manage Subscriptions'] });
                        } else {
                          setEditData({ ...editData, permissions: perms.filter(p => p !== 'Manage Subscriptions') });
                        }
                      }} />
                      <span className="text-sm text-slate-600">Manage Subscriptions</span>
                    </label>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                <div className="flex justify-between">
                  <div className="text-sm text-slate-600">Role</div>
                  <div className="font-medium text-slate-900">{selected.role || '-'}</div>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm text-slate-600">Permissions</div>
                  <div className="font-medium text-slate-900">{selected.permissions?.join(', ') || 'None'}</div>
                </div>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}

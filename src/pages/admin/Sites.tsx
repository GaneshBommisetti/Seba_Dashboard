import { useMemo, useState } from 'react';
import { DataTable } from '../../components/DataTable';
import { Drawer } from '../../components/Drawer';
import { Search, X, PlusSquare, Edit2, Save } from 'lucide-react';

export function Sites() {
  // Sites management page with create and edit functionality.
  const [selected, setSelected] = useState<any | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [sites, setSites] = useState<any[]>([
    // example starter row
    { id: 's_1001', name: 'Main Site', application: 'Application 1', province: 'Province A', city: 'City X', lastLogin: new Date().toISOString() },
  ]);

  const [createOpen, setCreateOpen] = useState(false);
  const [newSite, setNewSite] = useState<any>({ name: '', application: '', province: '', district: '', city: '', siteType: '', parentSite: false, enrollMandatory: false });

  const filtered = useMemo(() => {
    const t = searchTerm.trim().toLowerCase();
    if (!t) return sites;
    return sites.filter(s => (
      s.name?.toLowerCase().includes(t) ||
      s.application?.toLowerCase().includes(t) ||
      s.province?.toLowerCase().includes(t) ||
      s.city?.toLowerCase().includes(t)
    ));
  }, [searchTerm, sites]);

  const columns = [
    { key: 'name', header: 'Site Name' },
    { key: 'application', header: 'Application' },
    { key: 'province', header: 'Province' },
    { key: 'city', header: 'City' },
    { key: 'lastLogin', header: 'Last Login Time', render: (v: string) => v ? new Date(v).toLocaleString() : '-' },
  ];

  const handleEdit = () => {
    setEditMode(true);
    setEditData({ ...selected });
  };

  const handleSaveEdit = () => {
    setSites(prev => prev.map(s => s.id === editData.id ? editData : s));
    setSelected(editData);
    setEditMode(false);
    setEditData(null);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditData(null);
  };

  return (
    <div className="p-0 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Sites</h1>
        {/* <p className="text-slate-600">Recent notification events</p> */}
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <div className="flex items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search site name, application, province or city..."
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
                <span className="text-sm font-medium">Create Site</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-full overflow-x-auto data-table-scroll" style={{ WebkitOverflowScrolling: 'touch', marginBottom: 0, paddingBottom: 0 }}>
        <DataTable columns={columns} data={filtered} onRowClick={(r) => setSelected(r)} />
      </div>

      {/* Create Site Right-Side Panel */}
      {createOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setCreateOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg z-50 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">Create Site</h2>
              <button onClick={() => setCreateOpen(false)} className="p-1 rounded hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Body - Scrollable */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-600">Name</label>
                  <input className="w-full px-3 py-2 border rounded mt-2" value={newSite.name} onChange={(e) => setNewSite({ ...newSite, name: e.target.value })} placeholder="Enter Name" />
                </div>

                <div>
                  <label className="block text-sm text-slate-600">Application</label>
                  <select className="w-full px-3 py-2 border rounded mt-2" value={newSite.application} onChange={(e) => setNewSite({ ...newSite, application: e.target.value })}>
                    <option value="">Select Application</option>
                    <option>Application 1</option>
                    <option>Application 2</option>
                    <option>Application 3</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600">Province</label>
                  <select className="w-full px-3 py-2 border rounded mt-2" value={newSite.province} onChange={(e) => setNewSite({ ...newSite, province: e.target.value })}>
                    <option value="">Select Province</option>
                    <option>Province A</option>
                    <option>Province B</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600">District</label>
                  <select className="w-full px-3 py-2 border rounded mt-2" value={newSite.district} onChange={(e) => setNewSite({ ...newSite, district: e.target.value })}>
                    <option value="">Select District</option>
                    <option>District 1</option>
                    <option>District 2</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600">City</label>
                  <select className="w-full px-3 py-2 border rounded mt-2" value={newSite.city} onChange={(e) => setNewSite({ ...newSite, city: e.target.value })}>
                    <option value="">Select City</option>
                    <option>City X</option>
                    <option>City Y</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600">Site Type</label>
                  <select className="w-full px-3 py-2 border rounded mt-2" value={newSite.siteType} onChange={(e) => setNewSite({ ...newSite, siteType: e.target.value })}>
                    <option value="">Select Site type</option>
                    <option>Type A</option>
                    <option>Type B</option>
                  </select>
                </div>

                <div className="flex flex-col gap-3 mt-4">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={newSite.parentSite} onChange={(e) => setNewSite({ ...newSite, parentSite: e.target.checked })} />
                    <span className="text-sm text-slate-600">Parent Site</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={newSite.enrollMandatory} onChange={(e) => setNewSite({ ...newSite, enrollMandatory: e.target.checked })} />
                    <span className="text-sm text-slate-600">Enroll Mandatory</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 p-6 flex justify-end gap-3">
              <button className="px-4 py-2 border rounded hover:bg-slate-50" onClick={() => setCreateOpen(false)}>Cancel</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={() => {
                const id = `site_${Date.now()}`;
                const entry = {
                  id,
                  name: newSite.name || 'New Site',
                  application: newSite.application,
                  province: newSite.province,
                  district: newSite.district,
                  city: newSite.city,
                  siteType: newSite.siteType,
                  parentSite: newSite.parentSite,
                  enrollMandatory: newSite.enrollMandatory,
                  lastLogin: new Date().toISOString(),
                };
                setSites(prev => [entry, ...prev]);
                setCreateOpen(false);
                setNewSite({ name: '', application: '', province: '', district: '', city: '', siteType: '', parentSite: false, enrollMandatory: false });
                setSelected(entry);
              }}>Submit</button>
            </div>
          </div>
        </>
      )}

      <Drawer isOpen={selected !== null} onClose={() => { setSelected(null); setEditMode(false); setEditData(null); }} title={editMode ? "Edit Site" : "Site Details"}>
        {selected && (
          <div className="space-y-6">
            {/* Header with Edit/Save Buttons */}
            <div className="flex items-center justify-between">
              <div className={editMode ? "hidden" : "block"}>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">{selected.name}</h3>
                <div className="text-sm text-slate-600">{selected.application}</div>
              </div>
              <div className="flex gap-2">
                {!editMode ? (
                  <button onClick={handleEdit} className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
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
                  <label className="block text-sm text-slate-600 mb-2">Application</label>
                  <select className="w-full px-3 py-2 border rounded" value={editData.application} onChange={(e) => setEditData({ ...editData, application: e.target.value })}>
                    <option value="">Select Application</option>
                    <option>Application 1</option>
                    <option>Application 2</option>
                    <option>Application 3</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">Province</label>
                  <select className="w-full px-3 py-2 border rounded" value={editData.province} onChange={(e) => setEditData({ ...editData, province: e.target.value })}>
                    <option value="">Select Province</option>
                    <option>Province A</option>
                    <option>Province B</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">District</label>
                  <select className="w-full px-3 py-2 border rounded" value={editData.district} onChange={(e) => setEditData({ ...editData, district: e.target.value })}>
                    <option value="">Select District</option>
                    <option>District 1</option>
                    <option>District 2</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">City</label>
                  <select className="w-full px-3 py-2 border rounded" value={editData.city} onChange={(e) => setEditData({ ...editData, city: e.target.value })}>
                    <option value="">Select City</option>
                    <option>City X</option>
                    <option>City Y</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">Site Type</label>
                  <select className="w-full px-3 py-2 border rounded" value={editData.siteType} onChange={(e) => setEditData({ ...editData, siteType: e.target.value })}>
                    <option value="">Select Site type</option>
                    <option>Type A</option>
                    <option>Type B</option>
                  </select>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={editData.parentSite} onChange={(e) => setEditData({ ...editData, parentSite: e.target.checked })} />
                    <span className="text-sm text-slate-600">Parent Site</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={editData.enrollMandatory} onChange={(e) => setEditData({ ...editData, enrollMandatory: e.target.checked })} />
                    <span className="text-sm text-slate-600">Enroll Mandatory</span>
                  </label>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                <div className="flex justify-between">
                  <div className="text-sm text-slate-600">Province</div>
                  <div className="font-medium text-slate-900">{selected.province || '-'}</div>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm text-slate-600">District</div>
                  <div className="font-medium text-slate-900">{selected.district || '-'}</div>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm text-slate-600">City</div>
                  <div className="font-medium text-slate-900">{selected.city || '-'}</div>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm text-slate-600">Site Type</div>
                  <div className="font-medium text-slate-900">{selected.siteType || '-'}</div>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm text-slate-600">Parent Site</div>
                  <div className="font-medium text-slate-900">{selected.parentSite ? 'Yes' : 'No'}</div>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm text-slate-600">Enroll Mandatory</div>
                  <div className="font-medium text-slate-900">{selected.enrollMandatory ? 'Yes' : 'No'}</div>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm text-slate-600">Last Login</div>
                  <div className="font-medium text-slate-900">{selected.lastLogin ? new Date(selected.lastLogin).toLocaleString() : '-'}</div>
                </div>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}

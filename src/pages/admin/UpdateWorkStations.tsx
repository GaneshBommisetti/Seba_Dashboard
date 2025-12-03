import { useState } from 'react';
import { DataTable } from '../../components/DataTable';
import { Filter, X, Search } from 'lucide-react';

// Mock data for workstations
const workstationsList = [
  { id: '446608', name: 'Workstation', siteId: '96630', version: '9.5.110', environment: 'Prod' },
  { id: '446609', name: 'Workstation 2', siteId: '96631', version: '9.5.100', environment: 'UAT' },
  { id: '446610', name: 'Workstation 3', siteId: '96632', version: '9.5.110', environment: 'Prod Check' },
  { id: '446611', name: 'Workstation 4', siteId: '96633', version: '9.4.200', environment: 'Prod' },
  { id: '446612', name: 'Workstation 5', siteId: '96634', version: '9.5.110', environment: 'UAT' },
  { id: '446613', name: 'Workstation 6', siteId: '96635', version: '9.5.120', environment: 'Prod POFF' },
];

const environments = ['Prod', 'UAT', 'Prod Check', 'Prod POFF', 'Prod New STC', 'UAT Cob', 'Prod Cob', 'AWS Prod'];
const applications = ['Application 1', 'Application 2', 'Application 3'];
const versions = ['9.5.110', '9.5.100', '9.4.200', '9.5.120'];

export function UpdateWorkstations() {
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [selectedEnvironment, setSelectedEnvironment] = useState('');
  const [selectedApplication, setSelectedApplication] = useState('');
  const [selectedVersion, setSelectedVersion] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [data, setData] = useState(workstationsList);
  const [filteredData, setFilteredData] = useState(workstationsList);
  const [selectedRow, setSelectedRow] = useState<any | null>(null);
  const [isEditingRow, setIsEditingRow] = useState(false);

  const handleSearch = () => {
    let filtered = data;

    if (selectedEnvironment) {
      filtered = filtered.filter(ws => ws.environment === selectedEnvironment);
    }
    if (selectedApplication) {
      // placeholder: if your data had application, filter here
    }
    if (selectedVersion) {
      filtered = filtered.filter(ws => ws.version === selectedVersion);
    }
    if (searchTerm) {
      const t = searchTerm.toLowerCase();
      filtered = filtered.filter(ws =>
        ws.id.toLowerCase().includes(t) ||
        ws.name.toLowerCase().includes(t) ||
        ws.siteId.toLowerCase().includes(t) ||
        ws.version.toLowerCase().includes(t)
      );
    }

    setFilteredData(filtered);
    setFilterPanelOpen(false);
  };

  const applyFiltersInstant = (term = searchTerm) => {
    let filtered = data;
    if (selectedEnvironment) filtered = filtered.filter(ws => ws.environment === selectedEnvironment);
    if (selectedVersion) filtered = filtered.filter(ws => ws.version === selectedVersion);
    if (term) {
      const t = term.toLowerCase();
      filtered = filtered.filter(ws =>
        ws.id.toLowerCase().includes(t) ||
        ws.name.toLowerCase().includes(t) ||
        ws.siteId.toLowerCase().includes(t) ||
        ws.version.toLowerCase().includes(t)
      );
    }
    setFilteredData(filtered);
  };

  const columns = [
    { key: 'id', header: 'WorkStationId' },
    { key: 'name', header: 'Name' },
    { key: 'siteId', header: 'Site Id' },
    { key: 'version', header: 'Version' },
    { key: 'environment', header: 'Environment' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Workstations</h1>
            <p className="text-slate-600">Manage and view all workstations</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search id, name, site id or version..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); applyFiltersInstant(e.target.value); }}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            aria-label="Open filters"
            onClick={() => setFilterPanelOpen(true)}
            className="p-2 rounded bg-white border border-slate-200 shadow-sm hover:bg-slate-50"
          >
            <Filter className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={filteredData} onRowClick={(r: any) => { setSelectedRow(r); setIsEditingRow(false); }} />
      </div>

      {/* Right-side Filter Panel */}
      {filterPanelOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={() => setFilterPanelOpen(false)}
          />
          {/* Filter Panel */}
          <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg z-50 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">Filters</h2>
              <button
                onClick={() => setFilterPanelOpen(false)}
                className="p-1 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Environment Dropdown */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Environment</label>
                <select
                  value={selectedEnvironment}
                  onChange={(e) => setSelectedEnvironment(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-slate-900"
                >
                  <option value="">Select Environment</option>
                  {environments.map((env) => (
                    <option key={env} value={env}>{env}</option>
                  ))}
                </select>
              </div>

              {/* Application Dropdown */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Application</label>
                <select
                  value={selectedApplication}
                  onChange={(e) => setSelectedApplication(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-slate-900"
                >
                  <option value="">Select Application</option>
                  {applications.map((app) => (
                    <option key={app} value={app}>{app}</option>
                  ))}
                </select>
              </div>

              {/* Version Dropdown */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Version</label>
                <select
                  value={selectedVersion}
                  onChange={(e) => setSelectedVersion(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-slate-900"
                >
                  <option value="">Select Application</option>
                  {versions.map((ver) => (
                    <option key={ver} value={ver}>{ver}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Footer - Search Button */}
            <div className="p-6 border-t border-slate-200">
              <button
                onClick={handleSearch}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Search
              </button>
            </div>
          </div>
        </>
      )}

      {/* Right-side Row Details Panel */}
      {selectedRow && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => { setSelectedRow(null); setIsEditingRow(false); }} />
          <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg z-50 flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">Workstation Details</h2>
              <button onClick={() => { setSelectedRow(null); setIsEditingRow(false); }} className="p-1 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-600" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-sm text-slate-600">WorkStationId</label>
                <div className="font-mono text-slate-900">{selectedRow.id}</div>
              </div>

              <div>
                <label className="block text-sm text-slate-600">Name</label>
                {isEditingRow ? (
                  <input value={selectedRow.name} onChange={(e) => setSelectedRow({ ...selectedRow, name: e.target.value })} className="w-full px-3 py-2 border rounded" />
                ) : (
                  <div className="text-slate-900">{selectedRow.name}</div>
                )}
              </div>

              <div>
                <label className="block text-sm text-slate-600">Site Id</label>
                {isEditingRow ? (
                  <input value={selectedRow.siteId} onChange={(e) => setSelectedRow({ ...selectedRow, siteId: e.target.value })} className="w-full px-3 py-2 border rounded" />
                ) : (
                  <div className="text-slate-900">{selectedRow.siteId}</div>
                )}
              </div>

              <div>
                <label className="block text-sm text-slate-600">Version</label>
                {isEditingRow ? (
                  <input value={selectedRow.version} onChange={(e) => setSelectedRow({ ...selectedRow, version: e.target.value })} className="w-full px-3 py-2 border rounded" />
                ) : (
                  <div className="text-slate-900">{selectedRow.version}</div>
                )}
              </div>

              <div>
                <label className="block text-sm text-slate-600">Environment</label>
                {isEditingRow ? (
                  <select value={selectedRow.environment} onChange={(e) => setSelectedRow({ ...selectedRow, environment: e.target.value })} className="w-full px-3 py-2 border rounded">
                    {environments.map((env) => (<option key={env} value={env}>{env}</option>))}
                  </select>
                ) : (
                  <div className="text-slate-900">{selectedRow.environment}</div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 flex gap-3">
              {!isEditingRow ? (
                <button onClick={() => setIsEditingRow(true)} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded">Edit</button>
              ) : (
                <>
                  <button onClick={() => { setIsEditingRow(false); /* reset if needed */ }} className="flex-1 px-4 py-2 border border-slate-300 rounded">Cancel</button>
                  <button onClick={() => {
                    setData((prev) => prev.map((row) => row.id === selectedRow.id ? selectedRow : row));
                    applyFiltersInstant(searchTerm);
                    setIsEditingRow(false);
                  }} className="flex-1 px-4 py-2 bg-green-600 text-white rounded">Save</button>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

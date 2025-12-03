import { useState } from 'react';
import { environmentConfigs } from '../../data/mockData';
import { X, Search, Filter } from 'lucide-react';

export function Vendors() {
  const environments = Object.keys(environmentConfigs);
  const [selectedEnv, setSelectedEnv] = useState<string>(environments[0]);
  const [editingRow, setEditingRow] = useState<{ key: string; value: string } | null>(null);
  const [tempValue, setTempValue] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [panelEnv, setPanelEnv] = useState<string>(selectedEnv);

  const configs = environmentConfigs[selectedEnv] || [];
  const filteredConfigs = configs.filter((c) => {
    if (!searchTerm) return true;
    const t = searchTerm.toLowerCase();
    return c.key.toLowerCase().includes(t) || c.value.toLowerCase().includes(t);
  });

  const handleEditClick = (config: { key: string; value: string }) => {
    setEditingRow({ ...config });
    setTempValue(config.value);
  };

  const handleSubmit = () => {
    if (editingRow) {
      // Update logic here - for now just show success
      setEditingRow(null);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Auto Updates Management</h1>
        <p className="text-slate-600">Manage environment configurations and deployment settings</p>
      </div>

      {/* Search row: search input, compact env status, filter button */}
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search keys or values..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 h-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

       

        <div className="flex items-center">
          <button
            aria-label="Open filters"
            onClick={() => { setFilterOpen(true); setPanelEnv(selectedEnv); }}
            className="ml-3 h-10 px-3 flex items-center justify-center rounded bg-white border border-slate-200 shadow-sm hover:bg-slate-50"
          >
            <Filter className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        
      </div>
      
<div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-3 text-sm text-slate-700">
            <span className="inline-block w-2 h-2 rounded-full bg-green-600" />
            <span className="font-medium text-slate-900">{selectedEnv}</span>
          </div>
        </div>

      {/* Configuration Table */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 sticky top-0 z-10 border-b border-slate-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Key</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredConfigs.map((config, idx) => (
              <tr key={idx} onClick={() => handleEditClick(config)} className="hover:bg-slate-50 cursor-pointer transition-colors">
                <td className="px-6 py-4 text-sm text-slate-900 font-medium">{config.key}</td>
                <td className="px-6 py-4 text-sm text-slate-700 font-mono break-all">{config.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Right-side Edit Modal Drawer */}
      {editingRow && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setEditingRow(null)} />
          <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg z-50 flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">Update URLs</h2>
              <button onClick={() => setEditingRow(null)} className="p-1 hover:bg-slate-100 rounded-lg" aria-label="Close">
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Key</label>
                <input
                  type="text"
                  value={editingRow.key}
                  readOnly
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-900 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Value</label>
                <textarea
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={6}
                />
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 flex gap-3">
              <button onClick={() => setEditingRow(null)} className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium">Cancel</button>
              <button onClick={handleSubmit} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"> 
                <span></span> Submit
              </button>
            </div>
          </div>
        </>
      )}

      {/* Right-side Filter Panel (for Select Environment) */}
      {filterOpen && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setFilterOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg z-50 flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">Filters</h2>
              <button onClick={() => setFilterOpen(false)} className="p-1 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-600" /></button>
            </div>

            <div className="flex-1 p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Select Environment:</label>
                <select value={panelEnv} onChange={(e) => setPanelEnv(e.target.value)} className="w-full px-4 py-2.5 h-10 border rounded">
                  {environments.map((env) => (<option key={env} value={env}>{env}</option>))}
                </select>
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 flex gap-3">
              <button onClick={() => setFilterOpen(false)} className="flex-1 px-4 py-2.5 h-10 border border-slate-300 text-slate-700 rounded-lg">Cancel</button>
              <button onClick={() => { setSelectedEnv(panelEnv); setFilterOpen(false); }} className="flex-1 px-4 py-2.5 h-10 bg-blue-600 text-white rounded-lg">Apply</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

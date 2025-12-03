import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { KPICard } from '../../components/KPICard';
import qiLogo from '../../images/qilogo.svg';
import mastercard from '../../images/mastercard.jpeg';
import EMV from '../../images/EMV.jpeg';
import Cobadge from '../../images/cobadge.png';


export function AdminDashboard() {
  // Live Station Summary mock data
  const stationSummary = {
    activeStations: 24,
    qiCards: 580,
    masterCards: 320,
    coBadgeCards: 145,
    emvQiCards: 98,
  };

  // Today's Card Distribution data
  const cardDistribution = [
    { name: 'Qi Cards', value: stationSummary.qiCards, color: '#06b6d4', logo: qiLogo },
    { name: 'Master Cards', value: stationSummary.masterCards, color: '#3b82f6', logo: mastercard },
    { name: 'CoBadge', value: stationSummary.coBadgeCards, color: '#10b981', logo: Cobadge },
    { name: 'EMV Qi', value: stationSummary.emvQiCards, color: '#f97316', logo: EMV },
  ];

  // Last 7 Days activity data
  const last7DaysData = [
    { day: 'Mon', activity: 240 },
    { day: 'Tue', activity: 320 },
    { day: 'Wed', activity: 280 },
    { day: 'Thu', activity: 410 },
    { day: 'Fri', activity: 380 },
    { day: 'Sat', activity: 290 },
    { day: 'Sun', activity: 350 },
  ];

  // Top 5 Operators
  const topOperators = [
    { rank: 1, name: 'Operator A', enrollments: 2450 },
    { rank: 2, name: 'Operator B', enrollments: 1980 },
    { rank: 3, name: 'Operator C', enrollments: 1620 },
    { rank: 4, name: 'Operator D', enrollments: 1245 },
    { rank: 5, name: 'Operator E', enrollments: 980 },
  ];

  const totalCards = cardDistribution.reduce((sum, card) => sum + card.value, 0);

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Dashboard</h1>
        <p className="text-slate-600">Live operational overview and real-time statistics</p>
      </div>

      {/* Live Station Summary - KPI Cards */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Live Station Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Active Stations - with live indicator */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-slate-600">Active Stations</p>
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-green-100 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-blink" aria-hidden="true"></div>
                    <span className="text-xs font-semibold text-green-700">LIVE</span>
                  </div>
                </div>
                <p className="text-3xl font-bold text-slate-900">{stationSummary.activeStations}</p>
                <p className="text-xs text-slate-500 mt-1">Currently logged in</p>
              </div>
                {/* <div className="bg-blue-500 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div> */}
            </div>
          </div>
          <KPICard
            title="Qi Cards"
            value={stationSummary.qiCards}
            icon={() => null as any}
            color="blue"
            logo={qiLogo}
          />
          <KPICard
            title="Master Cards"
            value={stationSummary.masterCards}
            icon={() => null as any}
            color="slate"
            logo={mastercard}
          />
          <KPICard
            title="CoBadge Cards"
            value={stationSummary.coBadgeCards}
            icon={() => null as any}
            color="green"
            logo={Cobadge}
          />
          <KPICard
            title="EMV Qi Cards"
            value={stationSummary.emvQiCards}
            icon={() => null as any}
            color="orange"
            logo={EMV}
          />
        </div>
      </div>

      {/* Charts Section - Pie Chart (Left) + Line Chart (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Card Statistics - Pie Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Today's Card Distribution</h3>
          <div className="flex flex-col items-center">
            <div style={{ height: 300, width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={cardDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {cardDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} cards`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 w-full">
              {cardDistribution.map((card) => (
                <div key={card.name} className="flex items-center gap-2">
                  {card.logo ? (
                    <img src={card.logo} alt={card.name} className="w-5 h-5 object-contain" />
                  ) : (
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: card.color }}></div>
                  )}
                  <span className="text-sm text-slate-700">{card.name}</span>
                  <span className="text-sm font-semibold text-slate-900">{card.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center text-sm text-slate-600">
              Total: <span className="font-semibold text-slate-900">{totalCards}</span> cards
            </div>
          </div>
        </div>

        {/* Last 7 Days Report - Line Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Last 7 Days Activity</h3>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={last7DaysData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '6px' }} />
              <Legend />
              <Line
                type="monotone"
                dataKey="activity"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ fill: '#3b82f6', r: 5 }}
                activeDot={{ r: 7 }}
                name="Operations"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top 5 Operators Section */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Top 5 Operators</h3>
        <div className="space-y-3">
          {topOperators.map((op) => (
            <div key={op.rank} className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-white font-semibold text-sm">
                {op.rank}
              </div>
              <div className="flex-1">
                <div className="font-medium text-slate-900">{op.name}</div>
                <div className="text-sm text-slate-500">{op.enrollments.toLocaleString()} enrollments</div>
              </div>
              <div className="text-right">
                <div className="w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-blue-600"
                    style={{ width: `${(op.enrollments / topOperators[0].enrollments) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

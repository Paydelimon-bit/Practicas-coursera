export default function Dashboard() {
  const stats = [
    { label: "Total Users", value: "1,234", icon: "👥" },
    { label: "Revenue", value: "$45,678", icon: "💰" },
    { label: "Active Projects", value: "8", icon: "📊" },
    { label: "Completion Rate", value: "92%", icon: "✅" },
  ];

  const recentActivities = [
    { id: 1, title: "Project Updated", time: "2 hours ago" },
    { id: 2, title: "New user registered", time: "4 hours ago" },
    { id: 3, title: "Report generated", time: "1 day ago" },
  ];

  return (
    <div className="min-h-screen bg-[#0F0F0F] p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#E8FF47] mb-2">Dashboard</h1>
        <p className="text-[#888888]">Welcome back! Here's your project overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-[#1E1E20] rounded-lg p-6 border border-[#2A2A2D] hover:border-[#E8FF47] transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl">{stat.icon}</span>
              <p className="text-[#888888] text-sm">{stat.label}</p>
            </div>
            <p className="text-2xl font-bold text-[#E8FF47]">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-[#1E1E20] rounded-lg p-6 border border-[#2A2A2D]">
          <h2 className="text-lg font-semibold text-[#E8FF47] mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between py-3 border-b border-[#2A2A2D]">
                <span className="text-[#D0D0CC]">{activity.title}</span>
                <span className="text-sm text-[#888888]">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-[#1E1E20] rounded-lg p-6 border border-[#2A2A2D]">
          <h2 className="text-lg font-semibold text-[#E8FF47] mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <button className="w-full bg-[#E8FF47] text-[#0F0F0F] font-semibold py-2 rounded-lg hover:bg-[#D4E63B] transition-colors">
              Create Project
            </button>
            <button className="w-full bg-[#2A2A2D] text-[#E8FF47] font-semibold py-2 rounded-lg border border-[#E8FF47] hover:bg-[#E8FF47] hover:text-[#0F0F0F] transition-colors">
              View Reports
            </button>
            <button className="w-full bg-[#2A2A2D] text-[#D0D0CC] font-semibold py-2 rounded-lg border border-[#2A2A2D] hover:border-[#E8FF47] hover:text-[#E8FF47] transition-colors">
              Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

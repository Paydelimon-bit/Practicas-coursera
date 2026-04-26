export default function Inicio() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] p-6">
      <div className="max-w-3xl mx-auto">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-[#E8FF47] mb-4">Welcome to Dashboard</h1>
          <p className="text-xl text-[#888888]">A modern React application with TypeScript, Vite, and Tailwind CSS</p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#1E1E20] rounded-lg p-6 border border-[#2A2A2D] text-center">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="text-lg font-semibold text-[#E8FF47] mb-2">Lightning Fast</h3>
            <p className="text-[#888888]">Built with Vite for ultra-fast development and production builds</p>
          </div>
          <div className="bg-[#1E1E20] rounded-lg p-6 border border-[#2A2A2D] text-center">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-lg font-semibold text-[#E8FF47] mb-2">Type Safe</h3>
            <p className="text-[#888888]">Full TypeScript support with strict type checking enabled</p>
          </div>
          <div className="bg-[#1E1E20] rounded-lg p-6 border border-[#2A2A2D] text-center">
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="text-lg font-semibold text-[#E8FF47] mb-2">Styled</h3>
            <p className="text-[#888888]">Beautiful UI with Tailwind CSS utility-first approach</p>
          </div>
        </div>

        {/* Getting Started */}
        <div className="bg-[#1E1E20] rounded-lg p-8 border border-[#2A2A2D]">
          <h2 className="text-2xl font-bold text-[#E8FF47] mb-4">Getting Started</h2>
          <ul className="space-y-3 text-[#D0D0CC]">
            <li className="flex items-start gap-3">
              <span className="text-[#E8FF47] font-bold">→</span>
              <span>Navigate using the sidebar menu to explore different sections</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#E8FF47] font-bold">→</span>
              <span>Visit the Dashboard to see an overview with key metrics</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#E8FF47] font-bold">→</span>
              <span>Manage your preferences in the Settings page</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
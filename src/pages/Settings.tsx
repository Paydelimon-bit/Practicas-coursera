import { useState } from "react";

export default function Settings() {
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    notifications: true,
    theme: "dark",
    language: "en",
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : null;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#E8FF47] mb-2">Settings</h1>
        <p className="text-[#888888]">Manage your preferences and account settings.</p>
      </div>

      {/* Notification */}
      {saved && (
        <div className="mb-6 p-4 bg-green-900 border border-green-700 rounded-lg text-green-200">
          ✓ Settings saved successfully!
        </div>
      )}

      {/* Settings Sections */}
      <div className="grid gap-6 max-w-2xl">
        {/* Profile Section */}
        <div className="bg-[#1E1E20] rounded-lg p-6 border border-[#2A2A2D]">
          <h2 className="text-xl font-semibold text-[#E8FF47] mb-4">Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-[#D0D0CC] font-medium mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-[#0F0F0F] text-[#E8E8E6] border border-[#2A2A2D] rounded-lg focus:border-[#E8FF47] focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-[#D0D0CC] font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-[#0F0F0F] text-[#E8E8E6] border border-[#2A2A2D] rounded-lg focus:border-[#E8FF47] focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="bg-[#1E1E20] rounded-lg p-6 border border-[#2A2A2D]">
          <h2 className="text-xl font-semibold text-[#E8FF47] mb-4">Preferences</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-[#D0D0CC] font-medium mb-2">Theme</label>
              <select
                name="theme"
                value={formData.theme}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-[#0F0F0F] text-[#E8E8E6] border border-[#2A2A2D] rounded-lg focus:border-[#E8FF47] focus:outline-none transition-colors"
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="auto">Auto</option>
              </select>
            </div>
            <div>
              <label className="block text-[#D0D0CC] font-medium mb-2">Language</label>
              <select
                name="language"
                value={formData.language}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-[#0F0F0F] text-[#E8E8E6] border border-[#2A2A2D] rounded-lg focus:border-[#E8FF47] focus:outline-none transition-colors"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="notifications"
                checked={formData.notifications}
                onChange={handleChange}
                className="w-4 h-4 accent-[#E8FF47] cursor-pointer"
              />
              <label className="text-[#D0D0CC] font-medium cursor-pointer">Enable Notifications</label>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-[#1E1E20] rounded-lg p-6 border border-red-900">
          <h2 className="text-xl font-semibold text-red-500 mb-4">Danger Zone</h2>
          <p className="text-[#888888] mb-4">These actions cannot be undone.</p>
          <button className="bg-red-900 text-red-200 font-semibold py-2 px-4 rounded-lg border border-red-700 hover:bg-red-800 transition-colors">
            Delete Account
          </button>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full bg-[#E8FF47] text-[#0F0F0F] font-semibold py-3 rounded-lg hover:bg-[#D4E63B] transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}

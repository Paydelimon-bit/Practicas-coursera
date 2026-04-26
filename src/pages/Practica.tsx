export default function Practica() {
  const exercises = [
    { id: 1, title: "React Hooks", difficulty: "Beginner", description: "Learn useState, useEffect, and custom hooks" },
    { id: 2, title: "React Router", difficulty: "Intermediate", description: "Master client-side routing and navigation" },
    { id: 3, title: "TypeScript Basics", difficulty: "Beginner", description: "Type safety and interfaces in modern JavaScript" },
    { id: 4, title: "Tailwind CSS", difficulty: "Intermediate", description: "Utility-first CSS framework for rapid UI development" },
    { id: 5, title: "State Management", difficulty: "Advanced", description: "Explore patterns for managing complex application state" },
    { id: 6, title: "Performance Optimization", difficulty: "Advanced", description: "Code splitting, lazy loading, and memoization techniques" },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-900 text-green-200";
      case "Intermediate":
        return "bg-yellow-900 text-yellow-200";
      case "Advanced":
        return "bg-red-900 text-red-200";
      default:
        return "bg-[#2A2A2D] text-[#888888]";
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#E8FF47] mb-2">Practice Exercises</h1>
        <p className="text-[#888888]">Improve your React and web development skills with these practical exercises.</p>
      </div>

      {/* Exercises Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exercises.map((exercise) => (
          <div
            key={exercise.id}
            className="bg-[#1E1E20] rounded-lg p-6 border border-[#2A2A2D] hover:border-[#E8FF47] transition-colors cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold text-[#E8FF47] group-hover:text-white transition-colors">
                {exercise.title}
              </h3>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(exercise.difficulty)}`}>
                {exercise.difficulty}
              </span>
            </div>
            <p className="text-[#888888] mb-4">{exercise.description}</p>
            <button className="w-full bg-[#2A2A2D] text-[#E8FF47] font-semibold py-2 rounded-lg border border-[#E8FF47] hover:bg-[#E8FF47] hover:text-[#0F0F0F] transition-colors">
              Start Exercise
            </button>
          </div>
        ))}
      </div>

      {/* Info Section */}
      <div className="mt-12 bg-[#1E1E20] rounded-lg p-6 border border-[#2A2A2D]">
        <h2 className="text-xl font-semibold text-[#E8FF47] mb-3">💡 Tips for Success</h2>
        <ul className="space-y-2 text-[#D0D0CC]">
          <li>• Start with Beginner exercises to build a solid foundation</li>
          <li>• Practice consistently to reinforce your learning</li>
          <li>• Review the concepts before tackling Intermediate and Advanced exercises</li>
          <li>• Don't hesitate to reference documentation and examples</li>
        </ul>
      </div>
    </div>
  );
}